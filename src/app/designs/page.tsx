import React from "react";
import DesignsGallery from "@/components/designs-gallery";
import RevealAnimation from "@/components/reveal-animations";

export const metadata = {
  title: "Creative & Corel Designs | Sriyansh Nahar",
  description:
    "Graphic design & print production portfolio showcasing CorelDRAW bag layouts, custom logos, packaging visuals, social media posts, AI creations, and brand infographics.",
};

export default function DesignsPage() {
  return (
    <div
      className="container px-3 px-md-4 min-h-screen"
      style={{ paddingTop: "6.5rem", paddingBottom: "5rem" }}
    >
      <RevealAnimation>
        <div className="text-center max-w-2xl mx-auto mb-5">
          <h1 className="section-heading font-bold mb-3 font-display">
            Creative &amp; Corel Designs
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base mb-0">
            CorelDRAW packaging &amp; die-line print layouts, custom logos,
            social media posts, festive campaigns, AI visuals, and brand
            infographics.
          </p>
        </div>
      </RevealAnimation>

      <DesignsGallery />
    </div>
  );
}
