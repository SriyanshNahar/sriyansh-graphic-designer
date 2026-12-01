"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import DesignsGallery from "../designs-gallery";
import { Button } from "../ui/button";

const DesignsSection = () => {
  return (
    <SectionWrapper id="designs" className="relative z-10 portfolio-section">
      <div className="container px-3 px-md-4">
        <SectionHeader
          id="designs"
          title="Creative & Corel Designs"
          desc="CorelDRAW packaging layouts, custom branding, AI visuals, and social media creatives."
          className="mt-0 mb-10 md:mb-12"
        />

        <DesignsGallery compact={true} />

        <div className="mt-5 d-flex justify-content-center">
          <Link href="/designs">
            <Button variant="outline" className="gap-2 bg-background/70 backdrop-blur-sm">
              Open Full Design Gallery
              <ArrowUpRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default DesignsSection;
