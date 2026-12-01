import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";
import { RiNextjsFill, RiReactjsFill } from "react-icons/ri";
import {
  SiAngular,
  SiCss3,
  SiFigma,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiPhp,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { TbCube } from "react-icons/tb";

const BASE_PATH = "/assets/projects-screenshots";

const ProjectsLinks = ({ live, repo }: { live?: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      {live && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            Visit Website
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
      {repo && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            Github
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const PROJECT_SKILLS = {
  html: {
    title: "HTML5",
    bg: "black",
    fg: "white",
    icon: <SiHtml5 />,
  },
  css: {
    title: "CSS3",
    bg: "black",
    fg: "white",
    icon: <SiCss3 />,
  },
  js: {
    title: "JavaScript",
    bg: "black",
    fg: "white",
    icon: <SiJavascript />,
  },
  php: {
    title: "PHP",
    bg: "black",
    fg: "white",
    icon: <SiPhp />,
  },
  mysql: {
    title: "MySQL",
    bg: "black",
    fg: "white",
    icon: <SiMysql />,
  },
  react: {
    title: "React",
    bg: "black",
    fg: "white",
    icon: <RiReactjsFill />,
  },
  next: {
    title: "Next.js",
    bg: "black",
    fg: "white",
    icon: <RiNextjsFill />,
  },
  angular: {
    title: "Angular",
    bg: "black",
    fg: "white",
    icon: <SiAngular />,
  },
  tailwind: {
    title: "Tailwind CSS",
    bg: "black",
    fg: "white",
    icon: <SiTailwindcss />,
  },
  ts: {
    title: "TypeScript",
    bg: "black",
    fg: "white",
    icon: <SiTypescript />,
  },
  figma: {
    title: "Figma",
    bg: "black",
    fg: "white",
    icon: <SiFigma />,
  },
  spline: {
    title: "Spline 3D",
    bg: "black",
    fg: "white",
    icon: <TbCube />,
  },
};

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live?: string;
};

const projects: Project[] = [
  {
    id: "kallakari",
    category: "Freelance · Tailoring Platform",
    title: "Kallakari Online Tailoring",
    src: `${BASE_PATH}/kallakari/preview.svg`,
    screenshots: ["preview.svg"],
    skills: {
      frontend: [PROJECT_SKILLS.html, PROJECT_SKILLS.css, PROJECT_SKILLS.js],
      backend: [PROJECT_SKILLS.php, PROJECT_SKILLS.mysql],
    },
    live: "https://kallakari.in",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Custom Online Tailoring Platform
          </TypographyP>
          <TypographyP className="font-mono">
            A responsive digital platform built for an online tailoring business
            startup in Bhilwara, aligning product presentation, layout, and user
            experience with brand goals.
          </TypographyP>
          <ProjectsLinks live={this.live} />
          <TypographyH3 className="my-4 mt-8">
            Customer Experience &amp; Admin Workflows
          </TypographyH3>
          <p className="font-mono mb-2">
            Implemented customer authentication, order management, pricing, and
            body measurement tracking features across desktop and mobile
            devices.
          </p>
          <SlideShow images={[`${BASE_PATH}/kallakari/preview.svg`]} />
          <TypographyH3 className="my-4 mt-8">
            CSV Bulk Product Upload
          </TypographyH3>
          <p className="font-mono mb-2">
            Built a dedicated admin panel with a CSV bulk upload workflow so
            administrators can import large product datasets with varying prices
            and product details directly into MySQL using PHP.
          </p>
        </div>
      );
    },
  },
  {
    id: "linenry",
    category: "Freelance · E-Commerce",
    title: "Linenry Fashion Storefront",
    src: `${BASE_PATH}/linenry/preview.svg`,
    screenshots: ["preview.svg"],
    skills: {
      frontend: [PROJECT_SKILLS.html, PROJECT_SKILLS.css, PROJECT_SKILLS.js],
      backend: [PROJECT_SKILLS.php, PROJECT_SKILLS.mysql],
    },
    live: "https://linenry.netlify.app/",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Responsive Linen Clothing E-Commerce
          </TypographyP>
          <TypographyP className="font-mono">
            Designed and developed a responsive fashion e-commerce website for a
            linen clothing brand in Bhilwara, highlighting product aesthetics and
            brand identity.
          </TypographyP>
          <ProjectsLinks live={this.live} />
          <TypographyH3 className="my-4 mt-8">
            Storefront &amp; Marketplace Listings
          </TypographyH3>
          <p className="font-mono mb-2">
            Crafted an engaging landing page to elevate user engagement and
            brand visibility, alongside managing e-commerce product listings on
            Amazon, Flipkart, Myntra, and Ajio.
          </p>
          <SlideShow images={[`${BASE_PATH}/linenry/preview.svg`]} />
        </div>
      );
    },
  },
  {
    id: "portfolio-3d",
    category: "Interactive 3D & AI-Assisted",
    title: "3D Interactive Portfolio Website",
    src: `${BASE_PATH}/portfolio-3d/preview.svg`,
    screenshots: ["preview.svg"],
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.spline,
      ],
      backend: [],
    },
    live: "https://sriyansh-web-developer.netlify.app/",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Interactive 3D Personal Branding
          </TypographyP>
          <TypographyP className="font-mono">
            Developed an interactive 3D portfolio experience with scroll-based
            animations, immersive visual effects, and a fully responsive design.
          </TypographyP>
          <ProjectsLinks live={this.live} />
          <TypographyH3 className="my-4 mt-8">
            Antigravity AI-Assisted Development
          </TypographyH3>
          <p className="font-mono mb-2">
            Leveraged Google Antigravity for AI-assisted creative workflows,
            customizing generated UI components, 3D scene interactions, and
            responsive typography to present a modern personal brand.
          </p>
          <SlideShow images={[`${BASE_PATH}/portfolio-3d/preview.svg`]} />
        </div>
      );
    },
  },
  {
    id: "aarvi-jewellery",
    category: "Brand & Product Showcase",
    title: "Aarvi Diamonds Jewellery",
    src: `${BASE_PATH}/aarvi-jewellery/preview.svg`,
    screenshots: ["preview.svg"],
    skills: {
      frontend: [
        PROJECT_SKILLS.html,
        PROJECT_SKILLS.css,
        PROJECT_SKILLS.js,
        PROJECT_SKILLS.figma,
      ],
      backend: [],
    },
    live: "https://aarvidiamondsjewellery.netlify.app/",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Luxury Jewellery Presentation
          </TypographyP>
          <TypographyP className="font-mono">
            Created a responsive, product-focused website for jewellery
            presentation and digital brand presence with refined visual
            hierarchy.
          </TypographyP>
          <ProjectsLinks live={this.live} />
          <SlideShow images={[`${BASE_PATH}/aarvi-jewellery/preview.svg`]} />
        </div>
      );
    },
  },
  {
    id: "medicoz-hospital",
    category: "Internship · Healthcare Web",
    title: "Medicoz-Hospital (HealthPlus)",
    src: `${BASE_PATH}/medicoz-hospital/preview.svg`,
    screenshots: ["preview.svg"],
    skills: {
      frontend: [
        PROJECT_SKILLS.html,
        PROJECT_SKILLS.css,
        PROJECT_SKILLS.js,
        PROJECT_SKILLS.figma,
      ],
      backend: [PROJECT_SKILLS.php, PROJECT_SKILLS.mysql],
    },
    live: "https://medicoz-hospital.netlify.app/",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Hospital Website &amp; Database Portal
          </TypographyP>
          <TypographyP className="font-mono">
            Developed during my Web Designer / Developer internship at Craft
            Silicon (Ahmedabad). Built responsive UI components, dynamic pages,
            and interactive hospital workflows.
          </TypographyP>
          <ProjectsLinks live={this.live} />
          <TypographyH3 className="my-4 mt-8">
            UI Design &amp; Database CRUD
          </TypographyH3>
          <p className="font-mono mb-2">
            Implemented database-driven CRUD operations with PHP and SQL,
            integrated form validation, and supported visual planning using
            Figma and Adobe creative tools.
          </p>
          <SlideShow images={[`${BASE_PATH}/medicoz-hospital/preview.svg`]} />
        </div>
      );
    },
  },
  {
    id: "nike-clone",
    category: "Visual UI & Frontend",
    title: "Nike Jordene Storefront",
    src: `${BASE_PATH}/nike-clone/preview.svg`,
    screenshots: ["preview.svg"],
    skills: {
      frontend: [PROJECT_SKILLS.html, PROJECT_SKILLS.css, PROJECT_SKILLS.js],
      backend: [],
    },
    live: "https://nikejordene.netlify.app/",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Sportswear Visual Product Interface
          </TypographyP>
          <TypographyP className="font-mono">
            Developed a responsive fashion and sports-inspired storefront UI
            focused on bold visual product presentation, typography, and
            responsive grid layouts.
          </TypographyP>
          <ProjectsLinks live={this.live} />
          <SlideShow images={[`${BASE_PATH}/nike-clone/preview.svg`]} />
        </div>
      );
    },
  },
];

export default projects;
