import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import { File, Mail } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { usePreloader } from "../preloader";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { SiGithub, SiInstagram, SiLinkedin, SiX } from "react-icons/si";
import { config } from "@/data/config";

import SectionWrapper from "../ui/section-wrapper";

const HeroSection = () => {
  const { isLoading } = usePreloader();

  return (
    <SectionWrapper id="hero" className={cn("relative w-full min-h-dvh")}>
      <div className="container-fluid px-3 px-sm-4 px-md-5">
        <div className="row min-h-dvh align-items-center">
          <div
            className={cn(
              "col-12 col-md-7 col-lg-6 z-[2]",
              "d-flex flex-column justify-content-start justify-content-md-center align-items-center align-items-md-start",
              "pt-24 pb-16 py-md-5 px-2 px-md-4 px-xl-5 text-center text-md-start"
            )}
          >
            {!isLoading && (
              <div className="d-flex flex-column align-items-center align-items-md-start w-100">
                <div className="w-100">
                  <BlurIn delay={0.7}>
                    <p
                      className={cn(
                        "mt-2 font-thin text-slate-500 dark:text-zinc-400",
                        "cursor-default font-display hero-subtitle bg-clip-text"
                      )}
                    >
                      Hi, I am
                    </p>
                  </BlurIn>

                  <BlurIn delay={1}>
                    <Tooltip delayDuration={300}>
                      <TooltipTrigger asChild>
                        <h1
                          className={cn(
                            "hero-title font-thin text-transparent text-slate-800",
                            "cursor-default text-edge-outline font-display text-center text-md-start"
                          )}
                        >
                          {config.author.split(" ")[0]}
                          <br />
                          {config.author.split(" ")[1]}
                        </h1>
                      </TooltipTrigger>
                      <TooltipContent
                        side="top"
                        className="dark:bg-white dark:text-black"
                      >
                        theres something waiting for you in devtools
                      </TooltipContent>
                    </Tooltip>
                  </BlurIn>

                  <BlurIn delay={1.2}>
                    <p
                      className={cn(
                        "mt-3 font-thin text-slate-500 dark:text-zinc-400",
                        "cursor-default font-display hero-subtitle bg-clip-text"
                      )}
                    >
                      {config.role}
                    </p>
                  </BlurIn>
                </div>

                <div className="mt-4 d-flex flex-column gap-3 w-fit">
                  <div className="d-flex flex-wrap gap-2 w-100">
                    <Link
                      href={config.resumeUrl}
                      target="_blank"
                      className="flex-grow-1"
                    >
                      <BoxReveal delay={2} width="100%">
                        <Button className="d-flex align-items-center justify-content-center gap-2 w-100 px-4 py-2">
                          <File size={18} />
                          <span>Resume</span>
                        </Button>
                      </BoxReveal>
                    </Link>
                    <Link
                      href={config.portfolioPdfUrl}
                      target="_blank"
                      className="flex-grow-1"
                    >
                      <BoxReveal delay={2.1} width="100%">
                        <Button
                          variant="secondary"
                          className="d-flex align-items-center justify-content-center gap-2 w-100 px-4 py-2"
                        >
                          <File size={18} />
                          <span>Portfolio PDF</span>
                        </Button>
                      </BoxReveal>
                    </Link>
                  </div>
                  <div className="d-flex flex-wrap justify-content-center justify-content-md-start align-items-center gap-2">
                    <Tooltip delayDuration={300}>
                      <TooltipTrigger asChild>
                        <Link href={"#contact"}>
                          <Button
                            variant={"outline"}
                            className="overflow-hidden"
                          >
                            Hire Me
                          </Button>
                        </Link>
                      </TooltipTrigger>
                      <TooltipContent side="bottom">
                        <p>Let&apos;s create something great!</p>
                      </TooltipContent>
                    </Tooltip>
                    <div className="d-flex align-items-center gap-2">
                      {config.social.twitter && (
                        <Link href={config.social.twitter} target="_blank">
                          <Button variant={"outline"} size="icon">
                            <SiX size={20} />
                          </Button>
                        </Link>
                      )}
                      {config.social.github && (
                        <Link
                          href={config.social.github}
                          target="_blank"
                          className="cursor-can-hover"
                        >
                          <Button variant={"outline"} size="icon">
                            <SiGithub size={20} />
                          </Button>
                        </Link>
                      )}
                      {config.social.linkedin && (
                        <Link
                          href={config.social.linkedin}
                          target="_blank"
                          className="cursor-can-hover"
                        >
                          <Button variant={"outline"} size="icon" aria-label="LinkedIn">
                            <SiLinkedin size={20} />
                          </Button>
                        </Link>
                      )}
                      {config.social.instagram && (
                        <Link
                          href={config.social.instagram}
                          target="_blank"
                          className="cursor-can-hover"
                        >
                          <Button variant={"outline"} size="icon" aria-label="Instagram">
                            <SiInstagram size={20} />
                          </Button>
                        </Link>
                      )}
                      <Link
                        href={`mailto:${config.email}`}
                        className="cursor-can-hover"
                      >
                        <Button variant={"outline"} size="icon" aria-label="Email">
                          <Mail size={20} />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
          <div className="d-none d-md-block col-md-5 col-lg-6"></div>
        </div>
      </div>
      <div className="position-absolute bottom-6 start-50 translate-middle-x z-[2]">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;
