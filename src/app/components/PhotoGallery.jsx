"use client";
import React, { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import MasonryGrid from "./MasonryGrid";

// items: { id, src, alt, label?, meta? }

const PhotoGallery = ({ title, description, items }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const open = (index) => setActiveIndex(index);
  const close = () => setActiveIndex(null);

  const showPrev = (e) => {
    e.stopPropagation();
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length,
    );
  };

  const showNext = (e) => {
    e.stopPropagation();
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % items.length,
    );
  };

  return (
    <div className="space-y-8">
      {(title || description) && (
        <div className="text-center space-y-2">
          {title && (
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              {title}
            </h2>
          )}
          {description && (
            <p className="max-w-2xl mx-auto text-sm text-base-content/80">
              {description}
            </p>
          )}
        </div>
      )}

      <MasonryGrid
        items={items}
        renderItem={(item, index) => (
          <button
            type="button"
            onClick={() => open(index)}
            className="group relative block w-full overflow-hidden rounded-2xl border border-white/10 bg-black/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cfff04] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
          >
            <img
              src={item.src}
              alt={item.alt}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            {(item.label || item.meta) && (
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3">
                {item.label && (
                  <p className="text-xs font-semibold text-white flex items-center justify-between">
                    <span>{item.label}</span>
                    {item.meta && (
                      <span className="text-[11px] text-white/70">
                        {item.meta}
                      </span>
                    )}
                  </p>
                )}
                {!item.label && item.meta && (
                  <p className="text-[11px] text-white/75">{item.meta}</p>
                )}
              </div>
            )}
          </button>
        )}
      />

      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4"
          role="dialog"
          aria-modal="true"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close gallery"
            className="absolute top-4 right-4 rounded-full border border-white/30 bg-black/60 p-2 text-white hover:bg-black/80"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={showPrev}
            aria-label="Previous photo"
            className="absolute left-4 rounded-full border border-white/30 bg-black/60 p-2 text-white hover:bg-black/80 hidden sm:inline-flex"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={showNext}
            aria-label="Next photo"
            className="absolute right-4 rounded-full border border-white/30 bg-black/60 p-2 text-white hover:bg-black/80 hidden sm:inline-flex"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="max-w-4xl w-full">
            <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-black/60 shadow-[0_24px_90px_rgba(0,0,0,0.95)]">
              <img
                src={items[activeIndex].src}
                alt={items[activeIndex].alt}
                className="w-full h-full max-h-[70vh] object-contain"
              />
              {(items[activeIndex].label || items[activeIndex].meta) && (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-4 text-sm text-white">
                  {items[activeIndex].label && (
                    <p className="font-semibold">{items[activeIndex].label}</p>
                  )}
                  {items[activeIndex].meta && (
                    <p className="text-xs text-white/80 mt-1">
                      {items[activeIndex].meta}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PhotoGallery;
