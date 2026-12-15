"use client";

import { useState } from "react";
import { ProjectPreviewImage } from "@/models/PortfolioData";
import { Maximize2, X } from "lucide-react";

interface ProjectScreenshotGalleryProps {
  images: ProjectPreviewImage[];
  accentColor?: string;
}

/**
 * Interactive screenshot previewer with thumbnail selector and lightbox modal.
 */
export function ProjectScreenshotGallery({
  images,
  accentColor = "#111110",
}: ProjectScreenshotGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  if (images.length === 0) return null;

  const activeImage = images[selectedIndex] ?? images[0];

  return (
    <div className="space-y-3">
      <div
        className="group relative overflow-hidden rounded-lg border border-[#e4e3de] bg-[#f4f3ef]"
        style={{ aspectRatio: "16 / 9" }}
      >
        <img
          src={activeImage.src}
          alt={activeImage.alt}
          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.01]"
        />
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={`Expand ${activeImage.caption}`}
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-md bg-black/75 px-2.5 py-1.5 text-[11px] font-medium text-white backdrop-blur-sm transition-colors hover:bg-black cursor-pointer"
        >
          <Maximize2 className="h-3 w-3" />
          Preview
        </button>
      </div>

      {images.length > 1 && (
        <div className="flex flex-wrap items-center gap-2">
          {images.map((img, idx) => {
            const isActive = idx === selectedIndex;
            return (
              <button
                key={img.src}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className="rounded-md px-2.5 py-1 text-[11px] font-medium transition-all cursor-pointer border"
                style={{
                  borderColor: isActive ? accentColor : "#e4e3de",
                  backgroundColor: isActive ? accentColor : "#ffffff",
                  color: isActive ? "#ffffff" : "#6b6b68",
                }}
              >
                {img.caption}
              </button>
            );
          })}
        </div>
      )}

      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.alt}
          className="fixed inset-0 z-100 flex items-center justify-center bg-black/85 p-4 md:p-8"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-w-5xl w-full rounded-lg overflow-hidden bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#e4e3de] bg-[#f9f8f6]">
              <span className="text-xs font-medium text-[#111110]">
                {activeImage.caption}
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close preview"
                className="p-1 text-[#6b6b68] hover:text-[#111110] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              className="w-full max-h-[80vh] object-contain bg-[#111110]"
            />
          </div>
        </div>
      )}
    </div>
  );
}
