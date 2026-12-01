"use client";
import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ContactForm from "../ContactForm";
import { config } from "@/data/config";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";

const ContactSection = () => {
  return (
    <SectionWrapper id="contact" className="portfolio-section min-h-dvh">
      <div className="container px-3 px-md-4">
        <SectionHeader
          id="contact"
          className="position-relative mb-8 md:mb-12"
          title={
            <>
              LET&apos;S WORK <br />
              TOGETHER
            </>
          }
        />
        <div className="row z-[9999]">
          <div className="col-12 col-md-9 col-lg-7 col-xl-6">
            <Card className="w-100 bg-white/80 dark:bg-black/75 backdrop-blur-sm rounded-xl mt-2 mt-md-4">
              <CardHeader className="p-4 p-sm-4">
                <CardTitle className="text-2xl sm:text-3xl md:text-4xl">
                  Contact Form
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm break-words">
                  Please contact me directly at{" "}
                  <a
                    target="_blank"
                    href={`mailto:${config.email}`}
                    className="text-foreground underline cursor-can-hover rounded-lg break-all"
                  >
                    {config.email.replace(/@/g, "(at)")}
                  </a>{" "}
                  or drop your info here.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <ContactForm />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};
export default ContactSection;
