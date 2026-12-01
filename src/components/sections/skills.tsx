"use client";

import React, { useState } from "react";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { SKILLS, SkillNames } from "@/data/constants";
import { cn } from "@/lib/utils";

const FEATURED_TOOL_KEYS: SkillNames[] = [
  SkillNames.PHOTOSHOP,
  SkillNames.ILLUSTRATOR,
  SkillNames.CORELDRAW,
  SkillNames.PREMIERE,
  SkillNames.CANVA,
  SkillNames.FIGMA,
  SkillNames.FIREFLY,
  SkillNames.PACKAGING,
  SkillNames.SOCIAL_MEDIA,
  SkillNames.HTML,
  SkillNames.CSS,
  SkillNames.JS,
  SkillNames.ANGULAR,
  SkillNames.REACT,
  SkillNames.PHP,
  SkillNames.MYSQL,
];

const SkillsSection = () => {
  const [activeKey, setActiveKey] = useState<SkillNames>(SkillNames.PHOTOSHOP);
  const activeSkill = SKILLS[activeKey];

  return (
    <SectionWrapper
      id="skills"
      className="relative w-full min-h-dvh md:min-h-[135dvh] pointer-events-none flex flex-col justify-between pb-10 pt-4"
    >
      <SectionHeader
        id="skills"
        title="Skills & Tools"
        desc="(hint: press a key on the 3D keyboard or pick a tool below)"
      />

      <div className="container px-3 px-md-4 mt-auto position-relative z-10 pointer-events-auto">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-10 col-xl-9">
            <div className="rounded-2xl border border-border/70 bg-background/80 backdrop-blur-md p-3 p-sm-4 shadow-lg">
              <div className="d-flex flex-wrap align-items-center justify-content-center gap-2 mb-3">
                {FEATURED_TOOL_KEYS.map((key) => {
                  const skill = SKILLS[key];
                  const isActive = key === activeKey;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveKey(key)}
                      onMouseEnter={() => setActiveKey(key)}
                      className={cn(
                        "inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition-all duration-200",
                        isActive
                          ? "bg-foreground text-background border-foreground shadow-sm scale-[1.03]"
                          : "bg-secondary/50 text-foreground border-border/60 hover:bg-secondary"
                      )}
                    >
                      <img
                        src={skill.icon}
                        alt={skill.label}
                        className="w-4 h-4 object-contain shrink-0"
                      />
                      <span>{skill.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="text-center border-t border-border/60 pt-3">
                <p className="text-sm font-semibold text-foreground mb-1">
                  {activeSkill.label}
                </p>
                <p className="text-xs sm:text-sm text-muted-foreground mb-0">
                  {activeSkill.shortDescription}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default SkillsSection;
