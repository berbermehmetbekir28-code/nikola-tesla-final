import {useState} from 'react';
import {ImageOff} from 'lucide-react';
import type {ArchivalAsset} from '../data/teslaContent';

interface ArchivalImageProps {
  asset: ArchivalAsset;
  className?: string;
  imgClassName?: string;
  onSelect?: (asset: ArchivalAsset) => void;
}

export function ArchivalImage({
  asset,
  className = '',
  imgClassName = '',
  onSelect,
}: ArchivalImageProps) {
  const [hasError, setHasError] = useState(false);

  const content = hasError ? (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[var(--tint-blue)] p-6 text-center text-[var(--muted)]">
      <ImageOff className="h-6 w-6 opacity-70" aria-hidden="true" />
      <span className="text-sm">{asset.caption}</span>
    </div>
  ) : (
    <img
      src={asset.src}
      alt={asset.alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      style={{objectPosition: asset.objectPosition ?? 'center center'}}
      className={`h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02] ${imgClassName}`}
    />
  );

  if (onSelect) {
    return (
      <button
        type="button"
        onClick={() => onSelect(asset)}
        aria-label={`${asset.caption} görselini büyüt`}
        className={`group block w-full cursor-zoom-in overflow-hidden border-0 bg-[var(--tint-blue)] p-0 text-left ${className}`}
      >
        {content}
      </button>
    );
  }

  return (
    <div className={`overflow-hidden bg-[var(--tint-blue)] ${className}`}>
      {content}
    </div>
  );
}
