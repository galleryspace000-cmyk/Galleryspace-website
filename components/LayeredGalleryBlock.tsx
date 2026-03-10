import React from "react";
import { getImageUrl } from "../services/api";

const carouselImages = [
  "https://images.unsplash.com/photo-1545235617-9465d2a55698?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1504198453319-5ce911bafcde?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1518998053901-5348d3961a04?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1511765224389-37f0e77cf0eb?q=80&w=2070&auto=format&fit=crop",
];

export default function LayeredGalleryBlock({ exhibition }: { exhibition: any }) {
  if (!exhibition) {
    return <div className="flex-1 w-full h-[600px] relative shadow-2xl overflow-hidden bg-gray-100" />;
  }

  const coverUrl = exhibition.coverImage ? getImageUrl(exhibition.coverImage) : "https://images.unsplash.com/photo-1511765224389-37f0e77cf0eb?q=80&w=2070&auto=format&fit=crop";
  const detailUrl = exhibition.detailImage ? getImageUrl(exhibition.detailImage) : coverUrl;

  return (
    <div className="flex-1 w-full h-[600px] relative shadow-2xl overflow-hidden">

      {/* LAYER 1 — BACKGROUND */}
      <div
        className="absolute inset-0 bg-cover bg-center blur-md scale-110 z-0"
        style={{
          backgroundImage: `url(${detailUrl})`,
        }}
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/30 z-10" />

      {/* LAYER 2 — HORIZONTAL SCROLLING CAROUSEL */}
      <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
        <div className="w-full md:w-5/5 h-[50%] overflow-hidden  backdrop-blur-xl">
          <div className="flex w-max animate-horizontal-scroll gap-12">
            {[...carouselImages, ...carouselImages].map((img, i) => (
              <img
                key={i}
                src={img}
                alt="Gallery scroll"
                className="h-full w-[300px] object-cover blur-sm scale-105"
              />
            ))}
          </div>
        </div>
      </div>

      {/* LAYER 3 — FOREGROUND IMAGE */}
      <div className="absolute inset-0 flex items-center justify-center z-30">
        <div className="w-4/5 md:w-3/5 h-[70%] shadow-2xl">
          <img
            src={coverUrl}
            alt="Featured artwork"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* DATE LABEL */}
      <div className="absolute bottom-0 left-0 z-40 bg-white/90 backdrop-blur-md px-6 py-4">
        <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#1A1A1A]">
          {new Date(exhibition.startDate).toLocaleDateString()} - {new Date(exhibition.endDate).toLocaleDateString()}
        </span>
      </div>

      {/* CSS ANIMATION */}
      <style>
        {`
          @keyframes horizontalScroll {
            from {
              transform: translateX(0);
            }
            to {
              transform: translateX(-50%);
            }
          }

          .animate-horizontal-scroll {
            animation: horizontalScroll 20s linear infinite;
          }
        `}
      </style>

    </div>
  );
}
