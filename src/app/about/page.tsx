"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import {
  FaCss3,
  FaEnvelope,
  FaGit,
  FaGithub,
  FaGlobe,
  FaHtml5,
  FaInstagram,
  FaLinkedin,
  FaNodeJs,
  FaPhone,
  FaReact,
} from "react-icons/fa6";
import {
  RiJavascriptFill,
  RiNextjsFill,
  RiTailwindCssFill,
} from "react-icons/ri";
import {
  SiAdobeillustrator,
  SiAdobephotoshop,
  SiAdobepremierepro,
  SiAngular,
  SiCanva,
  SiFigma,
  SiMysql,
  SiPhp,
  SiTypescript,
} from "react-icons/si";
import { PenTool, Sparkles } from "lucide-react";

// @ts-ignore
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";
import { config } from "@/data/config";
import { EDUCATION } from "@/data/constants";

const CONTACT_LINKS = [
  {
    name: "Email",
    content: config.email,
    href: `mailto:${config.email}`,
    icon: <FaEnvelope height={"50px"} />,
  },
  {
    name: "Phone",
    content: config.phone,
    href: `tel:${config.phone.replace(/\s+/g, "")}`,
    icon: <FaPhone height={"50px"} />,
  },
  {
    name: "LinkedIn",
    href: config.social.linkedin,
    content: "/in/sriyansh-nahar",
    icon: <FaLinkedin height={"50px"} />,
  },
  {
    name: "Instagram",
    href: config.social.instagram,
    content: config.instagramHandle,
    icon: <FaInstagram height={"50px"} />,
  },
  {
    name: "GitHub",
    href: config.social.github,
    content: "/SriyanshNahar",
    icon: <FaGithub height={"50px"} />,
  },
  {
    name: "Portfolio",
    href: config.site,
    content: "sriyansh-web-developer.netlify.app",
    icon: <FaGlobe height={"50px"} />,
  },
];

const TOOLS = [
  {
    name: "CorelDRAW",
    content: "Packaging artwork, bag layouts & print-ready typography",
    icon: <PenTool size={"44px"} color={"#16a34a"} />,
    color: "#16a34a",
  },
  {
    name: "Photoshop",
    content: "Product creatives, visual branding & social media graphics",
    icon: <SiAdobephotoshop size={"50px"} color={"#31a8ff"} />,
    color: "#31a8ff",
  },
  {
    name: "Illustrator",
    content: "Vector illustration, logos & print production artwork",
    icon: <SiAdobeillustrator size={"50px"} color={"#ff9a00"} />,
    color: "#ff9a00",
  },
  {
    name: "Premiere Pro",
    content: "Video editing, campaign reels & brand motion cuts",
    icon: <SiAdobepremierepro size={"50px"} color={"#9999ff"} />,
    color: "#9999ff",
  },
  {
    name: "Canva",
    content: "Social media graphics, brand templates & quick creatives",
    icon: <SiCanva size={"50px"} color={"#00c4cc"} />,
    color: "#00c4cc",
  },
  {
    name: "Adobe Firefly",
    content: "Generative AI visuals, concept art & creative workflows",
    icon: <Sparkles size={"46px"} color={"#ff9500"} />,
    color: "#ff9500",
  },
  {
    name: "Figma",
    content: "UI/UX wireframes & responsive visual planning",
    icon: <SiFigma size={"50px"} color={"#f24e1e"} />,
    color: "#f24e1e",
  },
  {
    name: "HTML5",
    content: "Semantic structure for responsive websites",
    icon: <FaHtml5 size={"50px"} color="#e34c26" />,
    color: "#e34c26",
  },
  {
    name: "CSS3",
    content: "Clean layouts and brand-aligned styling",
    icon: <FaCss3 size={"50px"} color="#264de4" />,
    color: "#264de4",
  },
  {
    name: "JavaScript",
    content: "Interactive web features and dynamic UI",
    icon: <RiJavascriptFill size={"50px"} color={"#f0db4f"} />,
    color: "#f0db4f",
  },
  {
    name: "Angular",
    content: "Modular components, reactive forms & REST APIs",
    icon: <SiAngular size={"50px"} color={"#dd0031"} />,
    color: "#dd0031",
  },
  {
    name: "TypeScript",
    content: "Typed JavaScript for scalable frontends",
    icon: <SiTypescript size={"50px"} color={"#007acc"} />,
    color: "#007acc",
  },
  {
    name: "React",
    content: "Component-based UI & interactive experiences",
    icon: <FaReact size={"50px"} color="#61dafb" />,
    color: "#61dafb",
  },
  {
    name: "Next.js",
    content: "Fast, SEO-friendly modern web applications",
    icon: <RiNextjsFill size={"50px"} color="#fff" />,
    color: "#000000",
  },
  {
    name: "Tailwind CSS",
    content: "Utility-first responsive styling",
    icon: <RiTailwindCssFill size={"50px"} color="#06b6d4" />,
    color: "#06b6d4",
  },
  {
    name: "PHP",
    content: "Server-side forms, CRUD & CSV bulk workflows",
    icon: <SiPhp size={"50px"} color="#777bb4" />,
    color: "#777bb4",
  },
  {
    name: "MySQL",
    content: "Relational database for e-commerce & admin panels",
    icon: <SiMysql size={"50px"} color="#4479a1" />,
    color: "#4479a1",
  },
  {
    name: "Node.js",
    content: "JavaScript runtime & frontend tooling",
    icon: <FaNodeJs size={"50px"} color="#6cc24a" />,
    color: "#6cc24a",
  },
  {
    name: "Git",
    content: "Version control and collaborative development",
    icon: <FaGit size={"50px"} color="#f05032" />,
    color: "#f05032",
  },
];

function Page() {
  const [toolsLoaded, setToolsLoaded] = useState(false);
  useEffect(() => {
    setToolsLoaded(true);
  }, []);
  return (
    <div className="container px-3 px-md-4 text-zinc-300" style={{ paddingTop: "6rem", paddingBottom: "5rem" }}>
      <div className="row g-4 align-items-start">
        <aside className="col-12 col-lg-4">
          <div
            className="p-4 p-md-4 p-lg-5 rounded-2xl border-[.5px] border-zinc-600"
            style={{
              backdropFilter: "blur(2px)",
            }}
          >
            <div className="d-flex flex-column flex-sm-row flex-lg-column align-items-center gap-3 gap-sm-4 gap-lg-3">
              <div className="d-flex justify-content-center align-items-center bg-zinc-800 rounded-xl p-3 w-[110px] sm:w-[130px] lg:w-full aspect-square shrink-0">
                <Image
                  className="rounded-full w-full h-full object-contain bg-zinc-800"
                  alt={config.author}
                  src="/assets/avatar-sn.svg"
                  width={500}
                  height={500}
                  priority
                />
              </div>
              <div className="d-flex flex-column gap-2 align-items-center align-items-sm-start align-items-lg-center text-center text-sm-start text-lg-center">
                <p className="text-xl font-semibold mb-0">{config.author}</p>
                <div className="text-xs bg-zinc-700 w-fit px-3 py-1 rounded-full">
                  {config.role}
                </div>
              </div>
            </div>
            <div className="mt-4">
              <hr className="my-4 border-zinc-600" />
              <ul className="d-flex flex-column gap-3 list-none p-0 mb-0">
                {CONTACT_LINKS.map((link) => (
                  <li key={link.name}>
                    <a
                      className="d-flex align-items-center px-3 gap-3 w-100 h-12 border-zinc-700 bg-zinc-800 hover:border-zinc-600 border-[.5px] rounded-md"
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    >
                      <div className="w-6 shrink-0 d-flex justify-content-center">{link.icon}</div>
                      <div className="d-flex flex-column overflow-hidden">
                        <div className="text-sm leading-tight">{link.name}</div>
                        <div className="text-xs text-zinc-400 truncate">
                          {link.content}
                        </div>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
        <main className="col-12 col-lg-8">
          <div
            className="p-4 p-sm-5 border-[.5px] rounded-md border-zinc-600"
            style={{ backdropFilter: "blur(2px)" }}
          >
            <h1 className="text-2xl sm:text-3xl mb-4">About Me</h1>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              Hi! I&apos;m Sriyansh Nahar, a creative Bachelor of Computer
              Applications (BCA) graduate from Sangam University working across
              graphic design, packaging artwork, print production, social media
              creatives, and responsive web development.
            </p>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              Currently at BioMeta Polypack in Ahmedabad, Gujarat, I use
              CorelDRAW, Photoshop, and Illustrator to craft print-ready
              packaging artwork for garment bags, courier bags, and W-cut/D-cut
              carry bags alongside social media creatives and campaign concepts
              for Instagram, Facebook, and LinkedIn.
            </p>
            <p className="mb-5 text-sm sm:text-base leading-relaxed">
              Alongside visual and packaging design, I bring hands-on web
              development experience from OneRoof Technologies LLP (Angular),
              Craft Silicon (Web Design &amp; PHP/SQL), and freelance e-commerce
              platforms like Kallakari and Linenry—combining visual storytelling
              with practical digital execution and AI-assisted creative
              workflows.
            </p>

            <h2 className="text-xl sm:text-2xl mb-3">Education</h2>
            <div className="d-grid gap-3 mb-5">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="p-3 p-sm-4 rounded-lg border border-zinc-700 bg-zinc-900/50 d-flex flex-column flex-sm-row align-items-sm-center justify-content-sm-between gap-2"
                >
                  <div>
                    <p className="font-semibold text-zinc-100 mb-1 text-sm sm:text-base">{edu.degree}</p>
                    <p className="text-xs sm:text-sm text-zinc-400 mb-0">{edu.institution}</p>
                  </div>
                  <span className="text-xs font-mono text-zinc-400 shrink-0">
                    {edu.period}
                  </span>
                </div>
              ))}
            </div>

            <h2 className="text-2xl sm:text-3xl mb-4">Tools &amp; Technologies</h2>
            <div className="mb-3">
              {!toolsLoaded ? (
                <p className="h-[100px]"></p>
              ) : (
                <Splide
                  options={{
                    type: "loop",
                    interval: 2000,
                    autoplay: true,
                    pagination: false,
                    speed: 2000,
                    perPage: 5,
                    perMove: 1,
                    rewind: true,
                    easing: "cubic-bezier(0.25, 1, 0.5, 1)",
                    arrows: false,
                    breakpoints: {
                      768: { perPage: 4 },
                      480: { perPage: 3 },
                    },
                  }}
                  aria-label="Tools and Technologies"
                >
                  {TOOLS.map((tool) => (
                    <SplideSlide key={tool.name}>
                      <div
                        title={tool.name}
                        className="w-fit p-2 mx-auto d-flex justify-content-center align-items-center drop-shadow-lg"
                      >
                        {tool.icon}
                      </div>
                    </SplideSlide>
                  ))}
                </Splide>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Page;
