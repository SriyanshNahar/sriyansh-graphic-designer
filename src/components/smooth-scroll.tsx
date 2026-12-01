"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ReactLenis, useLenis } from "@/lib/lenis";

gsap.registerPlugin(ScrollTrigger);

interface LenisProps {
  children: React.ReactNode;
  isInsideModal?: boolean;
}

function LenisSync() {
  const pathname = usePathname();
  const lenis = useLenis(() => {
    ScrollTrigger.update();
  });

  useEffect(() => {
    if (!lenis) return;
    lenis.resize();
    ScrollTrigger.refresh();
  }, [pathname, lenis]);

  return null;
}

function SmoothScroll({ children, isInsideModal = false }: LenisProps) {
  if (isInsideModal) {
    return (
      <div data-lenis-prevent className="w-full h-full">
        {children}
      </div>
    );
  }

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.085,
        duration: 1.2,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.4,
        autoResize: true,
        prevent: (node) => {
          return Boolean(
            node.closest(".modall") ||
              node.closest("[role='dialog']") ||
              node.closest("[data-lenis-prevent]")
          );
        },
      }}
    >
      <LenisSync />
      {children}
    </ReactLenis>
  );
}

export default SmoothScroll;
