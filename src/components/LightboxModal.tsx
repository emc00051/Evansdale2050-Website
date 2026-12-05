import { useEffect } from 'react';
import { X } from 'lucide-react';

export interface LightboxImage {
  src: string;
  alt: string;
  caption: string;
}

interface LightboxModalProps {
  image: LightboxImage | null;
  onClose: () => void;
}

export default function LightboxModal({ image, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!image) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.caption}
      className="fixed inset-0 z-50 bg-[#0B111C]/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full bg-white rounded-lg overflow-hidden border border-[#DCE1E8] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#DCE1E8] bg-[#FAF9F6]">
          <p className="text-sm font-medium text-[#141B29] truncate">{image.caption}</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md text-[#3B4659] hover:text-[#002855] hover:bg-[#EBEEF3] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="bg-[#141B29] flex items-center justify-center max-h-[75vh] overflow-hidden">
          <img
            src={image.src}
            alt={image.alt}
            className="max-h-[75vh] w-auto object-contain"
          />
        </div>
      </div>
    </div>
  );
}
