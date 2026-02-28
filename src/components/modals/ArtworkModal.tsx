import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface Artwork {
  id: number;
  title: string;
  type: string;
  image: string;
  description?: string;
  year?: string;
  client?: string;
  medium?: string;
}

interface ArtworkModalProps {
  artwork: Artwork | null;
  isOpen: boolean;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
}

export function ArtworkModal({ artwork, isOpen, onClose, onPrev, onNext, hasPrev, hasNext }: ArtworkModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out" });
      gsap.fromTo(contentRef.current, { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "power3.out", delay: 0.1 });
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleClose = () => {
    gsap.to(contentRef.current, {
      scale: 0.9,
      opacity: 0,
      duration: 0.3,
      ease: "power2.in",
    });
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.3,
      delay: 0.1,
      ease: "power2.in",
      onComplete: onClose,
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") handleClose();
    if (e.key === "ArrowLeft" && onPrev && hasPrev) onPrev();
    if (e.key === "ArrowRight" && onNext && hasNext) onNext();
  };

  if (!isOpen || !artwork) return null;

  return (
    <div ref={overlayRef} className="fixed inset-0 z-[100] bg-void/95 backdrop-blur-sm" onClick={handleClose} onKeyDown={handleKeyDown} tabIndex={0}>
      {/* Close Button */}
      <button onClick={handleClose} className="absolute top-4 md:top-6 right-4 md:right-6 z-10 text-bone hover:text-crimson transition-colors p-2">
        <X size={28} />
      </button>

      {/* Navigation Arrows */}
      {hasPrev && onPrev && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
          className="absolute left-4 md:left-8 bottom-8 md:top-1/2 md:-translate-y-1/2 z-10 text-bone hover:text-crimson transition-colors p-3 border border-ink hover:border-crimson bg-void/80 md:bg-void/20"
        >
          <ChevronLeft size={24} />
        </button>
      )}
      {hasNext && onNext && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          className="absolute right-4 md:right-8 bottom-8 md:top-1/2 md:-translate-y-1/2 z-10 text-bone hover:text-crimson transition-colors p-3 border border-ink hover:border-crimson bg-void/80 md:bg-void/20"
        >
          <ChevronRight size={24} />
        </button>
      )}

      {/* Content */}
      <div ref={contentRef} className="h-full flex flex-col lg:flex-row items-center justify-center p-4 pt-16 pb-24 md:p-12 lg:px-24 gap-6 lg:gap-12 overflow-y-auto lg:overflow-visible" onClick={(e) => e.stopPropagation()}>
        {/* Image */}
        <div className="relative w-full lg:w-2/3 h-[40vh] md:h-[50vh] lg:h-[80vh] flex items-center justify-center shrink-0">
          <img src={artwork.image} alt={artwork.title} className="max-w-full max-h-full object-contain" />
        </div>

        {/* Info Panel */}
        <div className="w-full lg:w-1/3 lg:max-w-md text-left pb-12 lg:pb-0">
          <span className="font-mono-label text-xs text-ash tracking-[0.18em] uppercase block mb-2">{artwork.type}</span>
          <h2 className="font-gothic text-3xl md:text-4xl lg:text-5xl text-bone mb-4">{artwork.title}</h2>

          {artwork.description && <p className="text-ash text-sm md:text-base leading-relaxed mb-6">{artwork.description}</p>}

          <div className="space-y-3 mb-8">
            {artwork.year && (
              <div className="flex justify-between border-b border-ink/30 pb-2">
                <span className="font-mono-label text-xs text-ash tracking-[0.12em] uppercase">Year</span>
                <span className="text-bone text-sm">{artwork.year}</span>
              </div>
            )}
            {artwork.client && (
              <div className="flex justify-between border-b border-ink/30 pb-2">
                <span className="font-mono-label text-xs text-ash tracking-[0.12em] uppercase">Client</span>
                <span className="text-bone text-sm">{artwork.client}</span>
              </div>
            )}
            {artwork.medium && (
              <div className="flex justify-between border-b border-ink/30 pb-2">
                <span className="font-mono-label text-xs text-ash tracking-[0.12em] uppercase">Medium</span>
                <span className="text-bone text-sm">{artwork.medium}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Counter */}
      <div className="absolute bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 font-mono-label text-xs text-ash tracking-[0.12em] z-20 whitespace-nowrap">Use arrow keys to navigate · ESC to close</div>
    </div>
  );
}
