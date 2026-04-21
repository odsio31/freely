import { useEffect, useState } from 'react';

export function ImageWithFallback({ src, alt, className, fallback, watermark = false, ...imgProps }) {
  const [imgError, setImgError] = useState(false);
  const [imgLoading, setImgLoading] = useState(true);

  useEffect(() => {
    setImgError(false);
    setImgLoading(Boolean(src));
  }, [src]);

  const handleError = () => {
    setImgError(true);
    setImgLoading(false);
  };

  const handleLoad = () => {
    setImgLoading(false);
  };

  // Default fallback: generic avatar icon
  const defaultFallback = (
    <svg
      viewBox="0 0 24 24"
      className="w-12 h-12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <circle cx="12" cy="9" r="4" />
      <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
    </svg>
  );

  const watermarkOverlay = (
    <>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/18 via-transparent to-transparent" />
      <span className="pointer-events-none absolute inset-0 m-auto h-fit w-fit -rotate-[18deg] select-none text-[12px] font-medium uppercase tracking-[0.36em] text-white/28 drop-shadow-[0_1px_1px_rgba(2,6,23,0.45)] sm:text-[13px]">
        Freely Portfolio
      </span>
      <span className="pointer-events-none absolute bottom-3 right-3 select-none rounded-md border border-white/25 bg-slate-900/32 px-2 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-white/85 backdrop-blur-sm">
        Freely
      </span>
    </>
  );

  if (imgError || !src) {
    return (
      <div
        className={`relative ${className} bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white`}
        {...imgProps}
      >
        {fallback || defaultFallback}
        {watermark && watermarkOverlay}
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      {imgLoading && (
        <div className={`${className} bg-gray-200 animate-pulse absolute inset-0`} />
      )}
      <img
        src={src}
        alt={alt}
        className={className}
        onError={handleError}
        onLoad={handleLoad}
        style={{ display: imgLoading ? 'none' : 'block' }}
        {...imgProps}
      />
      {watermark && watermarkOverlay}
    </div>
  );
}
