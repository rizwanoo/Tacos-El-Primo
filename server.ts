import crypto from 'crypto';
import dotenv from 'dotenv';
import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isProduction = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT || 3000);
const CSRF_SECRET = process.env.CSRF_SECRET || crypto.randomBytes(32).toString('hex');

const ALLOWED_ENQUIRY_TYPES = new Set([
  'General Question',
  'Event / Catering Enquiry',
  'Location & Hours',
  'Feedback',
  'Collaboration',
]);

// Simple in-memory rate limit (per IP, max 8 enquiries per 15 minutes)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 8;

interface StoredEnquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  enquiryType: string;
  message: string;
  receivedAt: string;
}

const enquiriesLog: StoredEnquiry[] = [];

function createCsrfToken(): string {
  const issuedAt = Date.now().toString();
  const nonce = crypto.randomBytes(16).toString('hex');
  const payload = `${issuedAt}.${nonce}`;
  const sig = crypto.createHmac('sha256', CSRF_SECRET).update(payload).digest('hex');
  return `${payload}.${sig}`;
}

function verifyCsrfToken(token: unknown): boolean {
  if (typeof token !== 'string') return false;
  const parts = token.split('.');
  if (parts.length !== 3) return false;
  const [issuedAt, nonce, providedSig] = parts;
  const timestamp = Number(issuedAt);
  if (!Number.isFinite(timestamp) || !nonce || !providedSig) return false;
  // Valid for 2 hours
  if (Date.now() - timestamp > 2 * 60 * 60 * 1000 || Date.now() < timestamp - 60_000) {
    return false;
  }
  const payload = `${issuedAt}.${nonce}`;
  const expectedSig = crypto.createHmac('sha256', CSRF_SECRET).update(payload).digest('hex');
  const providedBuf = Buffer.from(providedSig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (providedBuf.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(providedBuf, expectedBuf);
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const existing = rateLimitMap.get(ip);
  if (!existing || now > existing.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  if (existing.count >= RATE_MAX_REQUESTS) {
    return true;
  }
  existing.count += 1;
  return false;
}

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.get('/api/csrf-token', (_req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({ csrfToken: createCsrfToken() });
  });

  app.post('/api/enquiry', (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many messages sent recently. Please wait a few minutes or message @tacoselprimo_01 on Instagram.',
      });
      return;
    }

    const body = req.body ?? {};

    // Honeypot spam protection
    if (typeof body.companyWebsite === 'string' && body.companyWebsite.trim().length > 0) {
      res.status(200).json({ ok: true, id: 'accepted' });
      return;
    }

    const csrfHeader = req.get('x-csrf-token') || body.csrfToken;
    if (!verifyCsrfToken(csrfHeader)) {
      res.status(403).json({
        ok: false,
        error: 'Your session token expired. Please refresh and try sending again.',
      });
      return;
    }

    const fullName = cleanText(body.fullName, 120);
    const email = cleanText(body.email, 160);
    const phone = cleanText(body.phone, 40);
    const enquiryType = cleanText(body.enquiryType, 60) || 'General Question';
    const message = typeof body.message === 'string' ? body.message.trim().slice(0, 2000) : '';

    const fieldErrors: Record<string, string> = {};

    if (fullName.length < 2) {
      fieldErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      fieldErrors.email = 'Please enter a valid email address or leave this field blank.';
    }
    if (phone && !/^[+\d()\s.-]{7,25}$/.test(phone)) {
      fieldErrors.phone = 'Please enter a valid phone number or leave this field blank.';
    }
    if (!ALLOWED_ENQUIRY_TYPES.has(enquiryType)) {
      fieldErrors.enquiryType = 'Please choose a valid enquiry type.';
    }
    if (message.length < 10) {
      fieldErrors.message = 'Please share a bit more detail (at least 10 characters).';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        ok: false,
        error: 'Please review the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    const record: StoredEnquiry = {
      id: `TEP-${Date.now().toString(36).toUpperCase()}`,
      fullName,
      email,
      phone,
      enquiryType,
      message,
      receivedAt: new Date().toISOString(),
    };

    enquiriesLog.push(record);
    if (enquiriesLog.length > 200) {
      enquiriesLog.shift();
    }

    res.status(201).json({
      ok: true,
      referenceId: record.id,
      message: 'Thanks for reaching out to Tacos El Primo. For urgent weekend location questions, please check Instagram Stories at @tacoselprimo_01.',
    });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Application build not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Tacos El Primo server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
