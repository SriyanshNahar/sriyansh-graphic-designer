"use client";
import Image from "next/image";
import React from "react";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalTrigger,
} from "../ui/animated-modal";
import { FloatingDock } from "../ui/floating-dock";
import Link from "next/link";

import SmoothScroll from "../smooth-scroll";
import projects, { Project } from "@/data/projects";
import { SectionHeader } from "./section-header";

import SectionWrapper from "../ui/section-wrapper";

const ProjectsSection = () => {
  return (
    <SectionWrapper id="projects" className="portfolio-section">
      <div className="container px-3 px-md-4">
        <SectionHeader id="projects" title="Web Projects" className="mb-10 md:mb-14" />
        <div className="row g-4 justify-content-center">
          {projects.map((project) => (
            <div key={project.id} className="col-12 col-sm-6 col-lg-4 d-flex">
              <Modall project={project} />
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

const Modall = ({ project }: { project: Project }) => {
  return (
    <div className="w-100 d-flex align-items-center justify-content-center">
      <Modal>
        <ModalTrigger className="bg-transparent d-flex justify-content-center w-100 p-0 group/modal-btn">
          <div
            className="relative w-100 rounded-lg overflow-hidden border border-border/40 shadow-sm"
            style={{ aspectRatio: "3/2" }}
          >
            <Image
              className="position-absolute w-100 h-100 top-0 start-0 object-cover hover:scale-[1.05] transition-all duration-300"
              src={project.src}
              alt={project.title}
              width={900}
              height={600}
              quality={100}
              unoptimized={project.src.endsWith(".svg")}
            />
            <div className="position-absolute w-100 h-50 bottom-0 start-0 bg-gradient-to-t from-black via-black/85 to-transparent pointer-events-none">
              <div className="d-flex flex-column h-100 align-items-start justify-content-end p-3 p-sm-4">
                <div className="text-base sm:text-lg text-white text-start font-semibold line-clamp-1">
                  {project.title}
                </div>
                <div className="text-[11px] sm:text-xs bg-white text-black rounded-lg w-fit px-2 py-0.5 mt-1">
                  {project.category}
                </div>
              </div>
            </div>
          </div>
        </ModalTrigger>
        <ModalBody className="md:max-w-4xl">
          <SmoothScroll isInsideModal={true}>
            <ModalContent>
              <ProjectContents project={project} />
            </ModalContent>
          </SmoothScroll>
          <ModalFooter className="gap-3 flex-wrap">
            <button className="px-3 py-1.5 bg-gray-200 text-black dark:bg-black dark:border-black dark:text-white border border-gray-300 rounded-md text-sm min-w-[6.5rem]">
              Cancel
            </button>
            {project.live && (
              <Link href={project.live} target="_blank">
                <button className="bg-black text-white dark:bg-white dark:text-black text-sm px-3 py-1.5 rounded-md border border-black min-w-[6.5rem]">
                  Visit
                </button>
              </Link>
            )}
            {project.github && (
              <Link href={project.github} target="_blank">
                <button className="bg-black text-white dark:bg-white dark:text-black text-sm px-3 py-1.5 rounded-md border border-black min-w-[6.5rem]">
                  GitHub
                </button>
              </Link>
            )}
          </ModalFooter>
        </ModalBody>
      </Modal>
    </div>
  );
};
export default ProjectsSection;

const ProjectContents = ({ project }: { project: Project }) => {
  return (
    <>
      <h4 className="text-lg md:text-2xl text-neutral-600 dark:text-neutral-100 font-bold text-center mb-6">
        {project.title}
      </h4>
      <div className="d-flex flex-column flex-md-row justify-content-md-evenly align-items-center gap-4 mb-6">
        <div className="d-flex flex-column-reverse justify-content-center align-items-center gap-2 text-2xl sm:text-3xl">
          <p className="text-xs sm:text-sm mt-1 text-neutral-600 dark:text-neutral-500">
            Frontend
          </p>
          {project.skills.frontend?.length > 0 && (
            <FloatingDock items={project.skills.frontend} />
          )}
        </div>
        {project.skills.backend?.length > 0 && (
          <div className="d-flex flex-column-reverse justify-content-center align-items-center gap-2 text-2xl sm:text-3xl">
            <p className="text-xs sm:text-sm mt-1 text-neutral-600 dark:text-neutral-500">
              Backend
            </p>
            <FloatingDock items={project.skills.backend} />
          </div>
        )}
      </div>
      {project.content}
    </>
  );
};
