import { FaLinkedinIn, FaGithub, FaTwitter } from "react-icons/fa";
import { GrMail } from "react-icons/gr";
import { HeaderType, ExperienceType, ProjectType, ContactType } from "../types";

export const headerData: HeaderType[] = [
  {
    id: 1,
    title: "About",
    url: "#about",
    target: "_parent",
  },
  {
    id: 2,
    title: "Experience",
    url: "#experience",
    target: "_parent",
  },
  {
    id: 3,
    title: "Work",
    url: "#work",
    target: "_parent",
  },
  {
    id: 4,
    title: "Contact",
    url: "#contact",
    target: "_parent",
  },
  {
    id: 5,
    title: "View my resume",
    // url: "https://rb.gy/b2mcok",
    url: "https://rb.gy/8d5nfi",
    target: "_blank",
  },
];

export const frontendTechnologies: string[] = [
  "JavaScript",
  "ReactJs",
  "React Query",
  "Redux/Redux toolkit",
  "Chakra UI",
  "NextJS",
  "TypeScript",
  "HTML5",
  "CSS3",
  "SASS",
  "Material UI",
  "Tailwind CSS",
  "Styled Components",
  "Jest",
  "React Testing Library",
];
export const otherTechnologies: string[] = [
  "NodeJs",
  "ExpressJs",
  "PostgreSQL",
  "AWS",
  "Visual Studio Code",
  "Git(Github)",
  "Microsoft Teams",
  "Azure Devops",
  "Hostinger",
  "Heroku",
  "Vercel",
];

export const experienceData: ExperienceType[] = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "Torilo",
    accomplishments: [
      "Contributed to frontend development for BizEdge V2, an enterprise HR & business management SaaS platform used for People Management, Payroll, Shift & Rota, Time & Attendance, Recruitment, and Performance Management.",
      "Managed the in-house app for data and access requests in BizEdge, improving efficiency by 30%",
      "Refactored legacy code, improving performance, maintainability, and developer experience.",
      "Maintained and enhanced the company website for marketing needs, resulting in a 20% increase in web traffic.",
      "Collaborate with designers and backend developers to deliver seamless user experiences.",
      "Engaged directly with CTO and MD to ensure feature delivery and architectural alignment.",
    ],
    stack: [
      "JavaScript",
      "TypeScript",
      "ReactJs",
      "NextJs",
      "React Query",
      "Redux Toolkit",
      "Material UI",
      "Tailwind CSS",
      "Styled Components",
    ],
  },
  {
    id: 2,
    title: "Software Engineer",
    company: "ParallelScore",
    accomplishments: [
      "Develops scalable, reusable, secure, and innovative solutions for AI-powered football analytic web applications.",
      "Worked on converting beautiful and appealing designs to code.",
      "Write automated unit and E2E tests to ensure the product is of the highest quality.",
      "Created services using Express and PostgreSQL.",
      "Deployed applications using Docker.",
      "Collaborated with other team members.",
      "Managed tasks using Azure DevOps, boosting team productivity by 20%",
    ],
    stack: [
      "JavaScript",
      "TypeScript",
      "ReactJs",
      "NextJs",
      "Redux",
      "SASS",
      "ChakraUI",
      "React Testing Library",
      "Jest",
      "NodeJs",
      "ExpressJS",
      "PostgreSQL",
      "Docker",
      "AWS",
    ],
  },
  {
    id: 3,
    title: "Full Stack Developer",
    company: "DUG Enterprise Solutions",
    accomplishments: [
      "Conducted research on the best UI/UX design templates for mobile app solutions.",
      "Developed new user-facing features.",
      "Wrote Ajax call and manipulated DOM using JQuery.",
      "Integrated various data storage solutions.",
      "Optimized application for maximum speed and scalability.",
      "Collaborated with other team members.",
    ],
    stack: [
      "JavaScript",
      "TypeScript",
      "ReactJs",
      "JQuery",
      "Redux",
      "SASS",
      "Tailwind CSS",
      "React Testing Library",
      "Jest",
      "NodeJs",
      "ExpressJS",
      "PostgrSQL",
    ],
  },
  {
    id: 4,
    title: "Frontend Developer (Intern)",
    company: "Coast Information Technology",
    accomplishments: [
      "Developed an excellent understanding of browser-based technology and specifications.",
      "Implemented clean, modern, smooth animations and transitions that provide an excellent user experience.",
      "Developed a strong drive to solve problems of all types.",
      "Diagnosed and fix bugs and performance bottlenecks for performance that feels native.",
    ],
    stack: ["JavaScript", "ReactJs", "Redux", "Bootstrap", "Tailwind CSS"],
  },
];
export const projectsData: ProjectType[] = [
  {
    id: 1,
    title: "BizEdge V2",
    description: "BizEdge V2 is an enhanced version of the BizEdge platform — a comprehensive HR and business management SaaS solution that enables enterprises to manage their entire workforce and operations efficiently.",
    url: "https://apps.bizedgeapp.com/onboarding",
    image: "assets/images/bizedge-v2.webp",
    stack: ["TypeScript", "React 18", "Redux Toolkit", "RTK Query", "Tailwind CSS", "Radix UI", "Formik", "Yup", "Storybook"]
  },
  {
    id: 2,
    title: "BizEdge App",
    description: "BizEdge App is a suite of business management tools, including HR, payroll, recruitment, time & attendance, and task management, designed to simplify and automate business processes for organizations and teams.",
    url: "https://web.bizedgeapp.com/",
    image: "assets/images/web-bizedge.webp",
    stack: ["TypeScript", "React", "Material UI", "React Query", "Styled Components"],
  },

  {
    id: 3,
    title: "MyEdge Task App",
    description: "MyEdge Task App is a comprehensive task management module that allows employees and teams to efficiently create, assign, track, and complete tasks. It provides a seamless, self-service experience with real-time updates, notifications, and performance tracking, helping organizations improve productivity and workflow visibility.",
    url: "https://my.bizedgeapp.com/tasks",
    image: "assets/images/task-app.webp",
    stack: ["ReactJs", "Material UI", "React Query"],
  },
  {
    id: 4,
    title: "BizEdge Website",
    description: "The website of BizEdge, a suite of business management tools, ranging from HR, payroll, recruitment, time & attendance to task management, and many more, that simplifies and automates business processes for businesses and teams",
    url: "https://bizedgeapp.com/",
    image: "assets/images/bizEdge-website.webp",
    stack: ["TypeScript","NextJs", "ReactJs", "Material UI","Tailwind CSS"],
  },
  {
    id: 5,
    title: "MyEdge App",
    description: "MyEdge App is the employee-facing platform of BizEdge, providing a seamless self-service experience. Employees can access tasks, view schedules, manage attendance, track performance, and interact with company updates in real-time. The app ensures that all workflows set up and monitored on BizEdge are efficiently available to employees, enhancing engagement, transparency, and productivity.",
    url: "https://my.bizedgeapp.com/",
    image: "assets/images/myedge.webp",
    stack: ["ReactJs", "Material UI", "React-Query", "Socket-io","FreshChat"],
  },
  {
    id: 6,
    title: "Safhir Development Portal",
    description: "A health directory application based on fhir.",
    url: "https://dev.safhir.io/",
    image: "assets/images/safhir.webp",
    stack: ["ReactJs", "Google OAUTH", "SASS", "Rest API", "AWS"],
  },
  // {
  //   id: 2,
  //   title: "Ruby Bot",
  //   description:
  //     "Ruby is a mental health chatbot that performs mental health assessments and connects with with support.",
  //   url: "https://ruby-bot.mhapy.com/",
  //   image: "/assets/images/ruby.webp",
  //   stack: ["TypeScript", "NextJs", "Tailwind", "Google Dialogflow"],
  // },
  // {
  //   id: 3,
  //   title: "Ruby Payment Gateway",
  //   description:
  //     "The payment gateway for developers and professionals looking to use ruby bot.",
  //   url: "https://ruby-payment.vercel.app/",
  //   image: "assets/images/ruby-payment.webp",
  //   stack: ["TypeScript", "NextJs", "Tailwind", "Stripe", "SASS"],
  // },
  {
    id: 7,
    title: "Fira.ng",
    description:
      "An application that connects companies and professionals, while accessing and matching high sector skills to companies.",
    url: "https://fira.ng/",
    image: "assets/images/fira.webp",
    stack: ["ReactJs", "Tailwind", "SASS", "Axios", "sheet.best"],
  },
  {
    id: 8,
    title: "Mavies",
    description: "A movie trailer streaming application.",
    url: "https://mavies.vercel.app/",
    image: "assets/images/mavies.webp",
    stack: [
      "TypeScript",
      "NextJs",
      "Tailwind",
      "Recoil",
      "themoviedb",
      "Firebase",
    ],
  },
  // {
  //   id: 6,
  //   title: "Blue Diamond Services",
  //   description:
  //     "A digital service platform that aims to empower users to pay bills, exchange airtime and more more.",
  //   url: "https://bluedservices.netlify.app/",
  //   image: "assets/images/blue-d.webp",
  //   stack: ["ReactJs", "SASS", "Redux", "Firebase", "Google AUth"],
  // },

  // {
  //   id: 7,
  //   title: "Load Connect",
  //   description:
  //     "Load connect is a logistics platform to find truck owners who would help you deliver your products.",
  //   url: "https://loading-conect.netlify.app/",
  //   image: "assets/images/load-connect.webp",
  //   stack: ["ReactJS", "SASS", "Tailwind"],
  // },
  // {
  //   id: 8,
  //   title: "Primo",
  //   description:
  //     "A quick, reliable and affordable with real-time tracking delivery web application.",
  //   url: "https://dev-primo.netlify.app/",
  //   image: "assets/images/primo.webp",
  //   stack: ["ReactJs", "SASS", "Tailwind CSS", "Redux", "AOS", "Paystack"],
  // },
  // {
  //     id: 9,
  //     title: 'QuizIt',
  //     description: 'An application that provides random categories of questions to test its user.',
  //     url: 'https://quizitt.netlify.app/',
  //     image: 'assets/images/quizit.webp',
  //     stack: ['ReactJs', 'CSS', 'Rest API ', 'Firebase']
  // },
  // {
  //   id: 9,
  //   title: "SDG",
  //   description:
  //     "The landing page of an app that to encourage people to adopt and sustain health promoting life style and practices.",
  //   url: "https://sdg-ajah.netlify.app/",
  //   image: "assets/images/sdg.webp",
  //   stack: ["TypeScript", "ReactJs", "SASS", "Bootstrap"],
  // },
];

export const contact: ContactType[] = [
  {
    id: 1,
    title: "LinkedIn",
    url: "https://www.linkedin.com/in/joy-ajiboye/",
    icon: FaLinkedinIn,
  },
  {
    id: 2,
    title: "Github",
    url: "https://github.com/CodesManiac",
    icon: FaGithub,
  },
  {
    id: 3,
    title: "Twitter",
    url: "https://twitter.com/_CodesManiac?t=nNUzeA3u5sfAfv3816522A&s=08",
    icon: FaTwitter,
  },
  {
    id: 4,
    title: "E-Mail",
    url: "mailto:joyajiboye2022@gmail.com",
    icon: GrMail,
  },
];
