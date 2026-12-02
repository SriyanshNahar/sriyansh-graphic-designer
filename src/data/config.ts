const config = {
  title: "Sriyansh Nahar | Graphic Designer & Web Developer",
  description: {
    long: "Creative BCA graduate working across graphic design, packaging artwork, print production, social media creatives, and responsive web development. Experienced with CorelDRAW, Photoshop, Illustrator, Figma, Angular, React, HTML, CSS, JavaScript, PHP, and MySQL.",
    short:
      "Sriyansh Nahar — Graphic Designer, Packaging & Print Production Specialist, and Web Developer.",
  },
  keywords: [
    "Sriyansh Nahar",
    "portfolio",
    "graphic designer",
    "packaging design",
    "print production",
    "CorelDRAW",
    "social media management",
    "digital content",
    "UI/UX design",
    "web developer",
    "Angular",
    "React",
    "Photoshop",
    "Illustrator",
    "Figma",
    "Ahmedabad",
  ],
  author: "Sriyansh Nahar",
  role: "Graphic Designer & Web Developer",
  email: "sriyanshnahar@gmail.com",
  phone: "+91 8302181553",
  location: "Ahmedabad, Gujarat / Bhilwara, Rajasthan",
  site: "https://sriyansh-web-developer.netlify.app",
  resumeUrl: "/assets/Sriyansh-Nahar-Resume.pdf",
  portfolioPdfUrl: "/assets/Sriyansh-Nahar-Portfolio.pdf",

  // for github stars button
  githubUsername: "SriyanshNahar",
  githubRepo: "sriyansh-graphic-designer",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    twitter: "",
    linkedin: "https://www.linkedin.com/in/sriyansh-nahar",
    instagram: "https://www.instagram.com/Sriyanshjain_04/",
    facebook: "",
    github: "https://github.com/SriyanshNahar",
  },
  instagramHandle: "@Sriyanshjain_04",
};
export { config };
