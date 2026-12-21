import {useEffect} from 'react';
import {X} from 'lucide-react';
import type {ArchivalAsset} from '../data/teslaContent';

interface ImageModalProps {
  asset: ArchivalAsset | null;
  onClose: () => void;
}

export function ImageModal({asset, onClose}: ImageModalProps) {
  useEffect(() => {
    if (!asset) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [asset, onClose]);

  if (!asset) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={asset.caption}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-[960px] overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--surface)] p-3 sm:p-4"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Görseli kapat"
          className="absolute right-5 top-5 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:bg-[var(--bg)]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
        <div className="overflow-hidden rounded-[12px] bg-[#141717]">
          <img
            src={asset.src}
            alt={asset.alt}
            referrerPolicy="no-referrer"
            className="max-h-[76vh] w-full object-contain"
          />
        </div>
        <p className="mt-3 px-1 text-center text-[15px] text-[var(--muted)]">
          {asset.caption}
        </p>
      </div>
    </div>
  );
}
