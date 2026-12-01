"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Code2, Film, Layers, MonitorSmartphone } from "lucide-react";
import { SiInstagram } from "react-icons/si";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { config } from "@/data/config";

const HIGHLIGHTS = [
  {
    id: "web-designer",
    value: "2+ Years",
    label: "Web Designer",
    detail: "Responsive websites, e-commerce storefronts, Figma wireframes & UI/UX layouts.",
    icon: MonitorSmartphone,
    accent: "text-sky-500",
    bgAccent: "bg-sky-500/10 border-sky-500/20",
  },
  {
    id: "graphic-designer",
    value: "2+ Years",
    label: "Graphic Designer",
    detail: "Packaging artwork, CorelDRAW print dielines, brand identity & visual creatives.",
    icon: Layers,
    accent: "text-emerald-500",
    bgAccent: "bg-emerald-500/10 border-emerald-500/20",
  },
  {
    id: "angular-developer",
    value: "10 Months",
    label: "Angular Developer",
    detail: "Modular TypeScript components, services, routing, reactive forms & REST APIs.",
    icon: Code2,
    accent: "text-rose-500",
    bgAccent: "bg-rose-500/10 border-rose-500/20",
  },
  {
    id: "creative-output",
    value: "1,000+",
    label: "Designs, Posts & Videos",
    detail: "Social media creatives, reels, festive campaigns, print mockups & AI visuals.",
    icon: Film,
    accent: "text-amber-500",
    bgAccent: "bg-amber-500/10 border-amber-500/20",
  },
];

const HighlightsSection = () => {
  return (
    <SectionWrapper id="highlights" className="portfolio-section z-10">
      <div className="container px-3 px-md-4">
        <SectionHeader
          id="highlights"
          title="Creative Milestones"
          desc="Experience across web design, graphic & packaging design, Angular development, and high-volume visual content."
          className="mt-0 mb-10 md:mb-14"
        />

        <div className="row g-3 g-md-4 justify-content-center">
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={item.id} className="col-12 col-sm-6 col-lg-3 d-flex">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                  className="w-100"
                >
                  <Card className="h-100 bg-card/85 backdrop-blur-md border-border hover:border-primary/30 transition-all duration-300 shadow-sm hover:shadow-lg">
                    <CardContent className="p-4 d-flex flex-column h-100 gap-3">
                      <div
                        className={`w-11 h-11 rounded-xl border d-flex align-items-center justify-content-center ${item.bgAccent}`}
                      >
                        <Icon className={`w-5 h-5 ${item.accent}`} />
                      </div>

                      <div>
                        <p className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-1 font-display">
                          {item.value}
                        </p>
                        <h3 className="text-base sm:text-lg font-semibold text-foreground mb-1.5">
                          {item.label}
                        </h3>
                        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-0">
                          {item.detail}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            );
          })}

          {/* Instagram Showcase Banner */}
          <div className="col-12 mt-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: 0.25 }}
            >
              <Card className="bg-card/85 backdrop-blur-md border-border hover:border-pink-500/40 transition-colors shadow-sm overflow-hidden">
                <CardContent className="p-4 p-sm-5 d-flex flex-column flex-md-row align-items-stretch align-items-md-center justify-content-between gap-4">
                  <div className="d-flex align-items-center gap-3 gap-sm-4 min-w-0 flex-grow-1">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 d-flex align-items-center justify-content-center text-white shrink-0 shadow-md">
                      <SiInstagram size={24} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1">
                        1,000+ Designs, Posts &amp; Reels Showcase
                      </p>
                      <h3 className="text-lg sm:text-xl font-bold text-foreground mb-1">
                        Explore More Work on Instagram{" "}
                        <span className="text-pink-500">{config.instagramHandle}</span>
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground mb-0">
                        Check out my daily graphic design posts, packaging creatives, video edits, and AI visuals.
                      </p>
                    </div>
                  </div>

                  <Link
                    href={config.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full md:w-auto shrink-0"
                  >
                    <Button className="w-full md:w-auto px-4 gap-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white hover:opacity-90 border-0 whitespace-nowrap">
                      <SiInstagram size={16} />
                      <span>Visit {config.instagramHandle}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default HighlightsSection;
