import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import type { Lang } from '../data/siteConfig';
import { TRANSLATIONS } from '../data/translations';

interface EnquiryFormProps {
  lang: Lang;
}

const ENQUIRY_KEYS = [
  'General Question',
  'Event / Catering Enquiry',
  'Location & Hours',
  'Feedback',
  'Collaboration',
];

export function EnquiryForm({ lang }: EnquiryFormProps) {
  const t = TRANSLATIONS[lang].location;
  const [csrfToken, setCsrfToken] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [enquiryType, setEnquiryType] = useState(ENQUIRY_KEYS[0]);
  const [message, setMessage] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState(''); // Honeypot

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [statusError, setStatusError] = useState('');
  const [successRef, setSuccessRef] = useState('');

  useEffect(() => {
    let active = true;
    fetch('/api/csrf-token')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.csrfToken) {
          setCsrfToken(data.csrfToken);
        }
      })
      .catch(() => {
        // Fallback retry occurs on submit
      });
    return () => {
      active = false;
    };
  }, []);

  const validateClient = () => {
    const errors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      errors.fullName =
        lang === 'en'
          ? 'Please enter your full name (at least 2 characters).'
          : 'Ingresa tu nombre completo (mínimo 2 caracteres).';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email =
        lang === 'en'
          ? 'Please enter a valid email address or leave blank.'
          : 'Ingresa un correo válido o déjalo vacío.';
    }
    if (phone.trim() && !/^[+\d()\s.-]{7,25}$/.test(phone.trim())) {
      errors.phone =
        lang === 'en'
          ? 'Please enter a valid phone number or leave blank.'
          : 'Ingresa un teléfono válido o déjalo vacío.';
    }
    if (message.trim().length < 10) {
      errors.message =
        lang === 'en'
          ? 'Please include at least 10 characters in your message.'
          : 'Escribe al menos 10 caracteres en tu mensaje.';
    }
    return errors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatusError('');
    setSuccessRef('');

    const errors = validateClient();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setSubmitting(true);
    try {
      let token = csrfToken;
      if (!token) {
        const tokenRes = await fetch('/api/csrf-token');
        if (tokenRes.ok) {
          const tokenJson = await tokenRes.json();
          token = tokenJson.csrfToken || '';
          setCsrfToken(token);
        }
      }

      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-csrf-token': token,
        },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          enquiryType,
          message: message.trim(),
          companyWebsite,
          csrfToken: token,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data?.ok) {
        if (data?.fieldErrors) setFieldErrors(data.fieldErrors);
        setStatusError(
          data?.error ||
            (lang === 'en'
              ? 'We could not send your message right now. Please try again.'
              : 'No pudimos enviar tu mensaje ahora. Intenta nuevamente.')
        );
        return;
      }

      setSuccessRef(data.referenceId || 'TEP-OK');
      setFullName('');
      setEmail('');
      setPhone('');
      setEnquiryType(ENQUIRY_KEYS[0]);
      setMessage('');
      setFieldErrors({});
    } catch {
      setStatusError(
        lang === 'en'
          ? 'Network error while sending your message. Please check your connection or reach out on Instagram.'
          : 'Error de red al enviar tu mensaje. Revisa tu conexión o escríbenos por Instagram.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-[#FFF9F0] border border-[#111114]/12 rounded-md p-6 sm:p-8 lg:p-10 space-y-6"
    >
      {/* Hidden honeypot field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="companyWebsite">Company Website</label>
        <input
          id="companyWebsite"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={companyWebsite}
          onChange={(e) => setCompanyWebsite(e.target.value)}
        />
      </div>

      {successRef && (
        <div
          role="status"
          className="flex items-start gap-3 p-4 rounded-sm bg-[#39834A]/10 border border-[#39834A]/35 text-[#111114]"
        >
          <CheckCircle2 className="w-5 h-5 text-[#39834A] shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-bold text-[#111114]">
              {lang === 'en'
                ? `Message received (Ref: ${successRef}).`
                : `Mensaje recibido (Ref: ${successRef}).`}
            </p>
            <p className="text-[#383536] mt-1">
              {lang === 'en'
                ? 'For tonight’s live food-truck location, always check Instagram Stories at @tacoselprimo_01.'
                : 'Para la ubicación en vivo de hoy, revisa siempre Historias de Instagram en @tacoselprimo_01.'}
            </p>
          </div>
        </div>
      )}

      {statusError && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 rounded-sm bg-[#C8322B]/10 border border-[#C8322B]/35 text-[#111114]"
        >
          <AlertCircle className="w-5 h-5 text-[#C8322B] shrink-0 mt-0.5" />
          <p className="text-sm text-[#383536]">{statusError}</p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="fullName" className="block font-nav font-semibold text-sm text-[#111114] mb-2">
            {t.fullName} <span className="text-[#C8322B]">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            aria-invalid={Boolean(fieldErrors.fullName)}
            className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#111114]/20 focus:border-[#F27824] rounded-sm text-sm text-[#111114] transition-colors outline-none"
            placeholder={lang === 'en' ? 'Your name' : 'Tu nombre'}
          />
          {fieldErrors.fullName && (
            <p className="text-xs text-[#C8322B] mt-1.5">{fieldErrors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="enquiryType" className="block font-nav font-semibold text-sm text-[#111114] mb-2">
            {t.enquiryType}
          </label>
          <select
            id="enquiryType"
            value={enquiryType}
            onChange={(e) => setEnquiryType(e.target.value)}
            className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#111114]/20 focus:border-[#F27824] rounded-sm text-sm text-[#111114] transition-colors outline-none"
          >
            {ENQUIRY_KEYS.map((key, idx) => (
              <option key={key} value={key}>
                {t.enquiryTypes[idx] || key}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="email" className="block font-nav font-semibold text-sm text-[#111114] mb-2">
            {t.emailOpt}
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#111114]/20 focus:border-[#F27824] rounded-sm text-sm text-[#111114] transition-colors outline-none"
            placeholder="name@example.com"
          />
          {fieldErrors.email && (
            <p className="text-xs text-[#C8322B] mt-1.5">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block font-nav font-semibold text-sm text-[#111114] mb-2">
            {t.phoneOpt}
          </label>
          <input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={Boolean(fieldErrors.phone)}
            className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#111114]/20 focus:border-[#F27824] rounded-sm text-sm text-[#111114] transition-colors outline-none"
            placeholder={lang === 'en' ? 'Optional phone' : 'Teléfono opcional'}
          />
          {fieldErrors.phone && (
            <p className="text-xs text-[#C8322B] mt-1.5">{fieldErrors.phone}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block font-nav font-semibold text-sm text-[#111114] mb-2">
          {t.messageLabel} <span className="text-[#C8322B]">*</span>
        </label>
        <textarea
          id="message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(fieldErrors.message)}
          placeholder={t.messagePlaceholder}
          className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#111114]/20 focus:border-[#F27824] rounded-sm text-sm text-[#111114] transition-colors outline-none resize-y"
        />
        {fieldErrors.message && (
          <p className="text-xs text-[#C8322B] mt-1.5">{fieldErrors.message}</p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <p className="text-xs text-[#383536]/80">{t.privacyNote}</p>
        <button
          type="submit"
          disabled={submitting}
          className="group inline-flex items-center justify-center gap-2 bg-[#C8322B] hover:bg-[#F27824] disabled:opacity-60 text-[#FFF9F0] hover:text-[#111114] font-nav font-extrabold text-sm tracking-[0.06em] px-7 py-4 rounded-sm transition-colors cursor-pointer whitespace-nowrap min-h-[48px]"
        >
          <span>{submitting ? t.submittingBtn : t.submitBtn}</span>
          <ArrowRight className="w-4 h-4 cta-arrow" />
        </button>
      </div>
    </form>
  );
}
