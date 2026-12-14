"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  FileText,
  Palette,
  Ruler,
  X,
} from "lucide-react";
import {
  CREATIVE_DESIGNS,
  CreativeDesign,
  DesignCategory,
} from "@/data/designs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type FilterOption = "All" | DesignCategory;

const FILTERS: FilterOption[] = [
  "All",
  "CorelDRAW & Packaging",
  "Product Creatives",
  "Campaign & Festive",
  "Infographics & Events",
  "AI Portraits & Visuals",
];

interface DesignsGalleryProps {
  compact?: boolean;
}

export default function DesignsGallery({ compact = false }: DesignsGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredDesigns = useMemo(() => {
    if (activeFilter === "All") return CREATIVE_DESIGNS;
    return CREATIVE_DESIGNS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const selectedDesign: CreativeDesign | null =
    selectedIndex !== null ? filteredDesigns[selectedIndex] ?? null : null;

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredDesigns.length === 0) return null;
      return (prev - 1 + filteredDesigns.length) % filteredDesigns.length;
    });
  }, [filteredDesigns.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredDesigns.length === 0) return null;
      return (prev + 1) % filteredDesigns.length;
    });
  }, [filteredDesigns.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  return (
    <div className="w-100">
      {/* Category Filter Pills */}
      <div className="d-flex flex-wrap align-items-center justify-content-center gap-2 mb-4 mb-md-5">
        {FILTERS.map((filter) => {
          const count =
            filter === "All"
              ? CREATIVE_DESIGNS.length
              : CREATIVE_DESIGNS.filter((d) => d.category === filter).length;
          const isActive = activeFilter === filter;

          return (
            <Button
              key={filter}
              type="button"
              variant={isActive ? "default" : "outline"}
              size="sm"
              onClick={() => {
                setActiveFilter(filter);
                setSelectedIndex(null);
              }}
              className={cn(
                "rounded-full text-xs sm:text-sm transition-all px-3 py-1.5 h-auto",
                !isActive && "bg-background/60 backdrop-blur-sm"
              )}
            >
              <span>{filter}</span>
              <span className="ms-1.5 opacity-70 font-mono text-[11px]">
                ({count})
              </span>
            </Button>
          );
        })}
      </div>

      {/* Bootstrap 5 Responsive Grid */}
      <div className="row g-3 g-md-4">
        {filteredDesigns.map((design, idx) => {
          const isContain = design.fit === "contain";
          return (
            <div
              key={design.id}
              className={cn(
                compact
                  ? "col-12 col-sm-6 col-lg-4"
                  : "col-12 col-sm-6 col-lg-4 col-xl-3"
              )}
            >
              <motion.button
                type="button"
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.25) }}
                onClick={() => setSelectedIndex(idx)}
                className="group w-100 position-relative text-start rounded-xl overflow-hidden border border-border bg-card/80 backdrop-blur-sm shadow-sm hover:shadow-xl hover:border-primary/40 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary p-0"
              >
                <div
                  className={cn(
                    "relative w-100 aspect-[4/5] overflow-hidden",
                    isContain ? "bg-white" : "bg-zinc-900"
                  )}
                >
                  <Image
                    src={design.image}
                    alt={design.title}
                    fill
                    quality={95}
                    sizes="(max-width: 576px) 100vw, (max-width: 992px) 50vw, 40vw"
                    className={cn(
                      "transition-transform duration-500 group-hover:scale-105",
                      isContain ? "object-contain p-3 pb-24" : "object-cover"
                    )}
                  />
                  <div className="position-absolute inset-0 bg-gradient-to-t from-black/95 via-black/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                  <div className="position-absolute top-3 end-3 d-flex align-items-center gap-1.5">
                    {design.pdfUrl && (
                      <span className="px-2 py-1 rounded-full bg-black/75 text-white text-[10px] font-mono backdrop-blur-sm">
                        PDF
                      </span>
                    )}
                    <span className="p-2 rounded-full bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="position-absolute bottom-0 start-0 end-0 p-3 p-sm-4 d-flex flex-column gap-1.5">
                    <span className="text-[11px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/95 text-black w-fit">
                      {design.category}
                    </span>
                    <h3 className="text-sm sm:text-base font-semibold text-white line-clamp-2 mb-0">
                      {design.title}
                    </h3>
                    <p className="text-xs text-zinc-300 line-clamp-1 mb-0">
                      {design.specs ?? `${design.client} · ${design.tools.slice(0, 2).join(", ")}`}
                    </p>
                  </div>
                </div>
              </motion.button>
            </div>
          );
        })}
      </div>

      {/* Responsive Lightbox Modal */}
      <AnimatePresence>
        {selectedDesign && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[10000] pointer-events-auto bg-black/85 backdrop-blur-md d-flex align-items-center justify-content-center p-2 p-sm-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="position-relative w-100 max-w-5xl max-h-[92dvh] bg-zinc-950 border border-zinc-800 rounded-2xl overflow-y-auto overflow-x-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close preview"
                className="position-absolute top-3 end-3 z-20 p-2 rounded-full bg-black/75 text-white hover:bg-zinc-800 transition-colors border border-zinc-700"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="row g-0">
                {/* Image Column */}
                <div
                  className={cn(
                    "col-12 col-md-7 position-relative d-flex align-items-center justify-content-center min-h-[280px] sm:min-h-[380px] md:min-h-[520px]",
                    selectedDesign.fit === "contain" ? "bg-white p-3 p-sm-4" : "bg-black"
                  )}
                >
                  <Image
                    src={selectedDesign.image}
                    alt={selectedDesign.title}
                    width={1750}
                    height={2250}
                    quality={100}
                    unoptimized
                    className="w-100 h-auto max-h-[52dvh] md:max-h-[82dvh] object-contain"
                  />

                  {filteredDesigns.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={showPrev}
                        aria-label="Previous design"
                        className="position-absolute start-3 top-50 translate-middle-y p-2 rounded-full bg-black/75 text-white hover:bg-zinc-800 border border-zinc-700 transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={showNext}
                        aria-label="Next design"
                        className="position-absolute end-3 top-50 translate-middle-y p-2 rounded-full bg-black/75 text-white hover:bg-zinc-800 border border-zinc-700 transition-colors"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}
                </div>

                {/* Details Column */}
                <div className="col-12 col-md-5 p-4 p-sm-5 d-flex flex-column justify-content-between gap-4 text-zinc-200">
                  <div className="d-flex flex-column gap-3">
                    <div className="d-flex flex-wrap align-items-center gap-2 text-xs font-mono text-zinc-400">
                      <Palette className="w-4 h-4 text-emerald-400" />
                      <span>{selectedDesign.category}</span>
                      <span>•</span>
                      <span>
                        {(selectedIndex ?? 0) + 1} / {filteredDesigns.length}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white leading-snug mb-0">
                      {selectedDesign.title}
                    </h3>

                    {selectedDesign.specs && (
                      <div className="d-flex align-items-center gap-2 text-xs font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 rounded-lg px-3 py-2">
                        <Ruler className="w-4 h-4 shrink-0" />
                        <span>{selectedDesign.specs}</span>
                      </div>
                    )}

                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-0">
                      {selectedDesign.description}
                    </p>

                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-zinc-500 mb-1">
                        Client / Brand
                      </p>
                      <p className="text-sm font-medium text-zinc-100 mb-0">
                        {selectedDesign.client}
                      </p>
                    </div>

                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-zinc-500 mb-2">
                        Tools &amp; Focus
                      </p>
                      <div className="d-flex flex-wrap gap-2">
                        {selectedDesign.tools.map((tool) => (
                          <Badge
                            key={tool}
                            variant="secondary"
                            className="bg-zinc-800 text-zinc-200 border-zinc-700 text-xs"
                          >
                            {tool}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {selectedDesign.pdfUrl && (
                      <div className="pt-1">
                        <Link href={selectedDesign.pdfUrl} target="_blank">
                          <Button type="button" size="sm" className="w-100 gap-2">
                            <FileText className="w-4 h-4" />
                            Open Print PDF
                          </Button>
                        </Link>
                      </div>
                    )}
                  </div>

                  <div className="d-flex align-items-center justify-content-between pt-3 border-top border-zinc-800">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={showPrev}
                      className="border-zinc-700 text-zinc-200"
                    >
                      <ChevronLeft className="w-4 h-4 mr-1" /> Prev
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={showNext}
                      className="border-zinc-700 text-zinc-200"
                    >
                      Next <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
