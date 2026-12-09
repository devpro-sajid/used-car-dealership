import React, { useState, useEffect, useRef } from 'react';
import { Car } from 'lucide-react';

interface MediaContainerProps {
  src: string;
  alt: string;
  aspectRatio?: '16:9' | '4:3' | '1:1' | 'auto';
  className?: string;
  imgClassName?: string;
  plateMaskPosition?: 'dodge-front' | 'aveo-front';
  caption?: string;
}

export const MediaContainer: React.FC<MediaContainerProps> = ({
  src,
  alt,
  aspectRatio = '4:3',
  className = '',
  imgClassName = '',
  plateMaskPosition,
  caption,
}) => {
  const [hasError, setHasError] = useState(false);
  const [maskedDataUrl, setMaskedDataUrl] = useState<string | null>(null);
  const isMounted = useRef(true);

  useEffect(() => {
    isMounted.current = true;
    return () => {
      isMounted.current = false;
    };
  }, []);

  // Pixel-level bitmap license plate blur for raw photos with visible number plates
  useEffect(() => {
    if (!plateMaskPosition) {
      setMaskedDataUrl(null);
      return;
    }

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const w = img.naturalWidth || img.width;
        const h = img.naturalHeight || img.height;
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.drawImage(img, 0, 0, w, h);

        // Exact bitmap coordinates for the plate area on raw images
        const region =
          plateMaskPosition === 'dodge-front'
            ? {
                x: Math.floor(w * 0.26),
                y: Math.floor(h * 0.8),
                rw: Math.floor(w * 0.46),
                rh: Math.floor(h * 0.14),
              }
            : {
                x: Math.floor(w * 0.8),
                y: Math.floor(h * 0.62),
                rw: Math.floor(w * 0.19),
                rh: Math.floor(h * 0.16),
              };

        // Draw solid blurred privacy block over the exact plate bitmap coordinates
        ctx.save();
        ctx.filter = 'blur(12px)';
        ctx.drawImage(
          img,
          region.x,
          region.y,
          region.rw,
          region.rh,
          region.x,
          region.y,
          region.rw,
          region.rh
        );
        ctx.filter = 'none';
        ctx.fillStyle = 'rgba(30, 41, 59, 0.88)';
        ctx.fillRect(region.x, region.y, region.rw, region.rh);
        ctx.restore();

        if (isMounted.current) {
          setMaskedDataUrl(canvas.toDataURL('image/jpeg', 0.92));
        }
      } catch {
        // Fallback CSS overlay handles any canvas restriction
      }
    };
    img.onerror = () => {
      if (isMounted.current) setHasError(true);
    };
    img.src = src;
  }, [src, plateMaskPosition]);

  const aspectClass =
    aspectRatio === '16:9'
      ? 'aspect-video'
      : aspectRatio === '4:3'
        ? 'aspect-[4/3]'
        : aspectRatio === '1:1'
          ? 'aspect-square'
          : '';

  const objectPositionClass =
    plateMaskPosition === 'dodge-front' || plateMaskPosition === 'aveo-front'
      ? 'object-bottom'
      : 'object-center';

  return (
    <figure className={`relative overflow-hidden bg-slate-900 ${aspectClass} ${className}`}>
      {!hasError ? (
        <>
          <img
            src={maskedDataUrl || src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={`w-full h-full object-cover ${objectPositionClass} transition-transform duration-200 ${imgClassName}`}
          />
          {/* CSS fallback plate mask while canvas processes */}
          {!maskedDataUrl && plateMaskPosition === 'dodge-front' && (
            <div
              aria-label="Vehicle number plate masked for owner privacy"
              className="pointer-events-none absolute left-[25%] bottom-[6%] w-[48%] h-[16%] bg-slate-800/95 backdrop-blur-md rounded border border-slate-600/60"
            />
          )}
          {!maskedDataUrl && plateMaskPosition === 'aveo-front' && (
            <div
              aria-label="Vehicle number plate masked for owner privacy"
              className="pointer-events-none absolute right-[1%] bottom-[20%] w-[22%] h-[18%] -rotate-12 bg-slate-800/95 backdrop-blur-md rounded border border-slate-600/60"
            />
          )}
        </>
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-slate-900 text-slate-300 text-center">
          <Car className="w-8 h-8 text-[#F59E0B] mb-2" />
          <span className="text-xs font-medium text-slate-200">{alt}</span>
          <span className="text-[11px] text-slate-400 mt-1">
            SellMyCarScrap • Sharjah Industrial Area 10 Yard
          </span>
        </div>
      )}

      {caption && (
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/60 to-transparent px-4 pt-6 pb-3 text-xs text-slate-200">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
