"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
// @ts-ignore
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css/core";
import "@splidejs/react-splide/css";

const PROJECTS = [
  {
    id: 1,
    name: "Kallakari Online Tailoring",
    description: `Responsive tailoring platform built for a startup in Bhilwara with customer auth, order & body measurement tracking, admin panel, and CSV bulk product upload. (HTML, CSS, JS, PHP, MySQL)`,
    link: "https://kallakari.in",
    images: ["/assets/projects-screenshots/kallakari/preview.svg"],
  },
  {
    id: 2,
    name: "Linenry Fashion Storefront",
    description: `Responsive fashion e-commerce storefront for a linen clothing brand, paired with marketplace product listing management across Amazon, Flipkart, Myntra, and Ajio.`,
    link: "https://linenry.netlify.app/",
    images: ["/assets/projects-screenshots/linenry/preview.svg"],
  },
  {
    id: 3,
    name: "3D Interactive Portfolio Website",
    description: `Interactive 3D portfolio built with React, Next.js, Spline 3D, and Google Antigravity AI-assisted development featuring scroll-based animations and custom UI.`,
    link: "https://sriyansh-web-developer.netlify.app/",
    images: ["/assets/projects-screenshots/portfolio-3d/preview.svg"],
  },
  {
    id: 4,
    name: "Aarvi Diamonds Jewellery",
    description: `Responsive product-focused website crafted for luxury jewellery presentation, visual brand storytelling, and modern digital presence.`,
    link: "https://aarvidiamondsjewellery.netlify.app/",
    images: ["/assets/projects-screenshots/aarvi-jewellery/preview.svg"],
  },
  {
    id: 5,
    name: "Medicoz-Hospital (HealthPlus)",
    description: `Hospital web portal developed during Craft Silicon internship with responsive UI components, dynamic pages, form validation, and PHP/SQL CRUD operations.`,
    link: "https://medicoz-hospital.netlify.app/",
    images: ["/assets/projects-screenshots/medicoz-hospital/preview.svg"],
  },
  {
    id: 6,
    name: "Nike Jordene Storefront",
    description: `Responsive sportswear storefront interface focused on bold product presentation, clean typography, and mobile-ready responsive grids.`,
    link: "https://nikejordene.netlify.app/",
    images: ["/assets/projects-screenshots/nike-clone/preview.svg"],
  },
];

function Page() {
  return (
    <>
      <div className="container px-3 px-md-4 text-zinc-300" style={{ paddingTop: "6rem", paddingBottom: "5rem" }}>
        <h1 className="section-heading font-bold mb-4 mb-md-5">All Projects</h1>
        <div className="row g-4">
          {PROJECTS.map((project) => (
            <div className="col-12 col-sm-6 col-lg-4 d-flex" key={project.id}>
              <div className="w-100 border-[.5px] rounded-md border-zinc-700 bg-black/40 overflow-hidden hover:border-zinc-500 transition-colors d-flex flex-column">
                <div className="bg-zinc-900/50" style={{ aspectRatio: "3/2" }}>
                  {project.images.length > 0 ? (
                    <Splide
                      options={{
                        type: "loop",
                        interval: 3000,
                        autoplay: true,
                        speed: 2000,
                        perMove: 1,
                        rewind: true,
                        easing: "cubic-bezier(0.25, 1, 0.5, 1)",
                        arrows: false,
                      }}
                      aria-label={`${project.name} Screenshots`}
                    >
                      {project.images.map((image) => (
                        <SplideSlide key={image}>
                          <Image
                            src={image}
                            alt={project.name}
                            className="w-100 h-100 object-cover"
                            style={{ aspectRatio: "3/2" }}
                            width={600}
                            height={400}
                          />
                        </SplideSlide>
                      ))}
                    </Splide>
                  ) : (
                    <div className="w-100 h-100 d-flex justify-content-center align-items-center text-zinc-600 text-sm">
                      No Preview
                    </div>
                  )}
                </div>
                <div className="p-4 d-flex flex-column justify-content-between flex-grow-1 gap-3">
                  <div>
                    <h2 className="text-base sm:text-lg font-semibold text-white mb-2 line-clamp-1">
                      {project.name}
                    </h2>
                    <p className="text-xs sm:text-sm text-zinc-400 line-clamp-4 leading-relaxed mb-0">
                      {project.description}
                    </p>
                  </div>
                  <Link
                    href={project.link}
                    target="_blank"
                    className="text-xs text-blue-400 hover:text-blue-300 d-inline-block font-mono bg-blue-500/10 px-3 py-1.5 rounded-md w-fit border border-blue-500/20"
                  >
                    Visit Project →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Page;
