import { useEffect, useState } from 'react';
import { Coffee } from 'lucide-react';

interface ProductImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  draggable?: boolean;
}

export function ProductImage({
  src,
  fallbackSrc,
  alt,
  className = '',
  loading = 'eager',
  draggable = false,
}: ProductImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setFailed(false);
  }, [src]);

  const handleError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
    } else {
      setFailed(true);
    }
  };

  if (failed || !currentSrc) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center rounded-2xl bg-black/10 p-6 text-center ${className}`}
      >
        <Coffee className="mb-2 h-10 w-10 opacity-60" strokeWidth={1.5} />
        <span className="font-display text-sm font-semibold opacity-80">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={loading}
      draggable={draggable}
      referrerPolicy="no-referrer"
      onError={handleError}
      className={className}
    />
  );
}
