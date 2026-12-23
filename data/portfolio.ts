export interface Project {
  title: string;
  role: string;
  description: string;
  link: string;
  code?: string;
  tags: string[];
  image: string;
}

export const portfolioData = {
  personal: {
    name: "Satyam Gupta",
    title: "Full Stack Developer",
    email: "forsatyam2018@gmail.com",
    phone: "+91 7705879297",
    location: "Mumbai, India",
    about:
      "Satyam is a Full Stack Developer at Geecon Systems Pvt. Ltd. in Mumbai. He builds web platforms with Next.js and Node.js and mobile apps with React Native, covering the database, API, interface, payments and release.",
    resumeUrl: "/Satyam_Gupta_Resume.pdf",
  },
  skills: [
    "React",
    "Next.js",
    "TypeScript",
    "React Native",
    "Node.js",
    "Express",
    "Prisma",
    "MySQL",
    "PostgreSQL",
    "MongoDB",
    "Tailwind CSS",
    "GSAP",
  ],
  education: [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "Veer Bahadur Singh Purvanchal University, Jaunpur",
      year: "2023-2025",
      status: "Completed",
      grade: "7.4 CGPA",
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Veer Bahadur Singh Purvanchal University, Jaunpur",
      year: "2020-2023",
      status: "Completed",
      grade: "6.9 CGPA",
    },
    {
      degree: "Intermediate",
      institution: "Saraswati Inter College, Umari, Sultanpur",
      year: "2018-2020",
      status: "Completed",
    },
    {
      degree: "High School",
      institution: "Janta Intermediate College, Amari, Jaunpur",
      year: "2016-2018",
      status: "Completed",
    },
  ],
  experience: [
    {
      role: "Full Stack Developer",
      company: "Geecon Systems Pvt. Ltd., Mira Bhayandar, Mumbai",
      year: "Jan 2026 - Present",
      description:
        "I build and maintain production web apps with Next.js, React, TypeScript, Node.js and Express. My work covers admin dashboards, CMS platforms, REST APIs, Prisma and MySQL databases, and Razorpay and Paytm payments, along with deployment and monitoring on AWS.",
    },
    {
      role: "Full Stack Developer (Freelance)",
      company: "Self-Employed",
      year: "2023 - Present",
      description:
        "I design, build and launch websites and mobile apps for clients in India and the UK, from the first discussion to the live release, using React, Next.js, Node.js and React Native.",
    },
    {
      role: "Full Stack Developer Intern",
      company: "Geecon Systems Pvt. Ltd.",
      year: "May 2025 - Dec 2025",
      description:
        "I built React Native app features with NativeWind: reusable components, navigation, REST API integration and local data storage. In the same period I trained in React Native at the GVI Centre of Excellence.",
    },
  ],
  projects: [
    {
      title: "Events Screen Hire",
      role: "Lead contributor",
      description:
        "Website for a UK LED screen hire company, with a quote builder for customers and an admin dashboard for the team.",
      link: "https://eventsscreenhier.com",
      code: "https://github.com/satyamgupta77/event-screen-hire",
      tags: ["Next.js", "TypeScript", "Admin Dashboard"],
      image: "/assets/events.jpg",
    },
    {
      title: "ExpoPilot",
      role: "Team project",
      description:
        "A CMS for event websites. I worked on the page builder, website import and export, and forms.",
      link: "https://expopilot.uk",
      tags: ["Next.js", "CMS", "Page Builder"],
      image: "/assets/expopilot.jpg",
    },
    {
      title: "BannerPress",
      role: "Team project",
      description:
        "Online store for a UK print shop. I worked on the checkout, order emails, product catalogue and session security.",
      link: "https://www.bannerpress.co.uk",
      tags: ["Next.js", "E-Commerce", "Checkout"],
      image: "/assets/bannerpress.jpg",
    },
    {
      title: "GNS Spices",
      role: "Team project",
      description:
        "Online spice store. I worked on the checkout, payments, order emails and category admin.",
      link: "https://www.gnsspices.com",
      tags: ["Next.js", "E-Commerce", "Payments"],
      image: "/assets/gns.jpg",
    },
    {
      title: "Azal International",
      role: "Main developer",
      description:
        "Showroom website for premium carpets, with smooth GSAP animations that put the collection first.",
      link: "https://azal-international-ecru.vercel.app/",
      code: "https://github.com/satyamgupta77/azal-international",
      tags: ["React", "Tailwind CSS", "GSAP"],
      image: "/assets/azal-international.jpg",
    },
    {
      title: "Unity 101",
      role: "Main developer",
      description:
        "Mobile app for a UK community radio station, with live audio streaming and station updates. Available on Google Play.",
      link: "https://play.google.com/store/apps/details?id=com.unity101.org",
      tags: ["React Native", "Audio Streaming", "Google Play"],
      image: "/assets/unity.webp",
    },
    {
      title: "Benchmark",
      role: "Team project",
      description:
        "Market intelligence app for critical minerals. I worked on local storage and data loading. Available on Google Play.",
      link: "https://play.google.com/store/apps/details?id=com.benchmark.prod",
      tags: ["React Native", "TanStack Query", "MMKV"],
      image: "/assets/benchmark.webp",
    },
    {
      title: "AayuDocs",
      role: "Built by me",
      description:
        "Online workspace with 75 PDF, image and AI tools, user accounts, Razorpay subscriptions and an admin dashboard.",
      link: "https://aayu-docs.vercel.app/",
      code: "https://github.com/satyamgupta77/AayuDocs",
      tags: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Razorpay"],
      image: "/assets/aayudocs.jpg",
    },
    {
      title: "WorldAtlas",
      role: "Built by me",
      description:
        "Country explorer with search, region filter, sorting and a detail page for each of 250 countries and territories.",
      link: "https://country-population-one.vercel.app",
      code: "https://github.com/satyamgupta77/country-population",
      tags: ["React", "React Router", "Vite"],
      image: "/assets/population.jpg",
    },
    {
      title: "This Portfolio",
      role: "Built by me",
      description:
        "The site you are looking at, built with Next.js, Tailwind CSS and GSAP scroll animations.",
      link: "https://satyam-portfolio-kappa.vercel.app",
      code: "https://github.com/satyamgupta77/PortfolioS",
      tags: ["Next.js", "Tailwind CSS", "GSAP"],
      image: "/assets/portfolio.jpg",
    },
  ] as Project[],
  socials: {
    github: "https://github.com/satyamgupta77",
    linkedin: "https://www.linkedin.com/in/satyam-gupta-180720sg",
  },
};
