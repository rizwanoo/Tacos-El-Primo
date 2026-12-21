import { useState } from 'react';
import { Flame } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
}

export function MediaFrame({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  loading = 'lazy',
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#111114] via-[#383536] to-[#C8322B]/70 text-[#F8EBD8] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Flame className="w-10 h-10 text-[#F27824] mb-3" />
        <p className="font-display text-lg tracking-wide text-[#F8EBD8]">TACOS EL PRIMO</p>
        <p className="text-xs text-[#F8EBD8]/75 mt-1 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#111114] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={imgClassName}
      />
    </div>
  );
}
