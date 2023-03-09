import { FaLinkedinIn, FaGithub, FaTwitter } from 'react-icons/fa'
import { IconType } from 'react-icons/lib';
interface HeaderType {
    id: number;
    title: string;
    url: string;
    target: string;
}
interface ExperienceType {
    id: number;
    title: string;
    company: string;
    accomplishments: string[];
    stack: string[]
}
interface ProjectType {
    id: number;
    title: string;
    image: string;
    url: string;
    description: string;
    stack: string[]
}
interface ContactType {
    id: number;
    title: string;
    url: string;
    icon: IconType;
}



export const headerData: HeaderType[] = [
    {
        id: 1,
        title: 'About',
        url: '#about',
        target: '_parent',

    },
    {
        id: 2,
        title: 'Experience',
        url: '#experience',
        target: '_parent',

    },
    {
        id: 3,
        title: 'Work',
        url: '#work',
        target: '_parent',

    },
    {
        id: 4,
        title: 'Contact',
        url: '#contact',
        target: '_parent',

    },
    {
        id: 5,
        title: 'View my resume',
        url: 'https://rb.gy/hvkflz',
        target: '_blank',
    },
];

export const frontendTechnologies: string[] = ['JavaScript', 'React.js', 'Redux/Redux toolkit', 'Chakra UI', 'Next.js', 'TypeScript', 'HTML5', 'CSS3', 'SASS', 'Tailwind CSS', 'Jest', 'React testing Library'];
export const otherTechnologies: string[] = ['NodeJs', 'ExpressJs', 'PostgreSQL', 'AWS', 'Visual Studio Code', 'Git(Github)', 'Microsoft Teams', 'Azure Devops', 'Hostinger', 'Heroku', 'Vercel'];

export const experienceData: ExperienceType[] = [
    {
        id: 1,
        title: 'Software Engineer',
        company: 'ParallelScore',
        accomplishments:
            [
                'Develops scalable, reusable, secure, and innovative solutions for AI-powered football analytic web applications.',
                'Worked on converting beautiful and appealing designs to code.',
                'Write automated unit and E2E tests to ensure the product is of the highest quality.',
                'Created services using Express and PostgreSQL.',
                'Deployed applications using Docker.',
                'Collaborated with other team members.',
                'Managed tasks using Azure DevOps.'
            ],
        stack: ['JavaScript', 'TypeScript', 'ReactJs', 'NextJs', 'Redux', 'SASS', 'ChakraUI', 'React Testing Library', 'Jest', 'NodeJs', 'ExpressJS', 'PostgreSQL', 'Docker', 'AWS'],
    },
    {
        id: 2,
        title: 'Full Stack Developer',
        company: 'DUG Enterprise Solutions',
        accomplishments:
            [
                'Conducted research on the best UI/UX design templates for mobile app solutions.',
                'Developed new user-facing features.',
                'Wrote Ajax call and manipulated DOM using JQuery.',
                'Integrated various data storage solutions.',
                'Optimized application for maximum speed and scalability.',
                'Collaborated with other team members.',

            ],
        stack: ['JavaScript', 'TypeScript', 'ReactJs', 'JQuery', 'Redux', 'SASS', 'Tailwind CSS', 'React Testing Library', 'Jest', 'NodeJs', 'ExpressJS', 'PostgrSQL'],
    },
    {
        id: 3,
        title: 'Frontend Developer (Intern)',
        company: 'Coast Information Technology',
        accomplishments:
            [
                'Developed an excellent understanding of browser-based technology and specifications.',
                'Implemented clean, modern, smooth animations and transitions that provide an excellent user experience.',
                'Developed a strong drive to solve problems of all types.',
                'Diagnosed and fix bugs and performance bottlenecks for performance that feels native.',


            ],
        stack: ['JavaScript', 'ReactJs', 'Redux', 'Bootstrap', 'Tailwind CSS'],
    }
]
export const projectsData: ProjectType[] = [
    {
        id: 1,
        title: 'Safhir Development Portal',
        description: 'A health directory application based on fhir.',
        url: 'https://dev.safhir.io/',
        image: 'assets/images/safhir.webp',
        stack: ['ReactJs', 'Google OAUTH', 'SASS', 'Rest API', 'AWS']
    },
    {
        id: 2,
        title: 'Ruby Bot',
        description: 'Ruby is a mental health chatbot that performs mental health assessments and connects with with support.',
        url: 'https://ruby-bot.mhapy.com/',
        image: '/assets/images/ruby.webp',
        stack: ['TypeScript', 'NextJs', 'Tailwind', 'Google Dialogflow']
    }, {
        id: 3,
        title: 'Ruby Payment Gateway',
        description: 'The payment gateway for developers and professionals looking to use ruby bot.',
        url: 'https://ruby-payment.vercel.app/',
        image: 'assets/images/ruby-payment.webp',
        stack: ['TypeScript', 'NextJs', 'Tailwind', 'Stripe', 'SASS']
    },
    {
        id: 4,
        title: 'Fira.ng',
        description: 'An application that connects companies and professionals, while accessing and matching high sector skills to companies.',
        url: 'https://fira.ng/',
        image: 'assets/images/fira.webp',
        stack: ['ReactJs', 'Tailwind', 'SASS', 'Axios', 'sheet.best']
    },
    {
        id: 5,
        title: 'Mavies',
        description: 'A movie trailer streaming application.',
        url: 'https://mavies.vercel.app/',
        image: 'assets/images/mavies.webp',
        stack: ['TypeScript', 'NextJs', 'Tailwind', 'Recoil', 'themoviedb', 'Firebase']
    },
    {
        id: 6,
        title: 'Blue Diamond Services',
        description: 'A digital service platform that aims to empower users to pay bills, exchange airtime and more more.',
        url: 'https://bluedservices.netlify.app/',
        image: 'assets/images/blue-d.webp',
        stack: ['ReactJs', 'SASS', 'Redux', 'Firebase', 'Google AUth']
    },


    {
        id: 7,
        title: 'Load Connect',
        description: 'Load connect is a logistics platform you can use to find truck owners who would help you deliver whatever you want to deliver to where every in the country at prices that are negotiable.',
        url: 'https://loading-conect.netlify.app/',
        image: 'assets/images/load-connect.webp',
        stack: ['ReactJS', 'SASS', 'Tailwind']
    }, {
        id: 8,
        title: 'Primo',
        description: 'A quick, reliable and affordable with real-time tracking delivery web application.',
        url: 'https://bluedservices.netlify.app/',
        image: 'assets/images/primo.webp',
        stack: ['ReactJs', 'SASS', 'Tailwind CSS', 'Redux', 'AOS', 'Paystack']
    },
    {
        id: 9,
        title: 'QuizIt',
        description: 'A application that provides random categories of questions to test its user.',
        url: 'https://quizitt.netlify.app/',
        image: 'assets/images/quizit.webp',
        stack: ['ReactJs', 'CSS', 'Rest API ', 'Firebase']
    }, {
        id: 10,
        title: 'SDG',
        description: 'The landing page of an app that to encourage people to adopt and sustain health promoting life style and practices.',
        url: 'https://sdg-ajah.netlify.app/',
        image: 'assets/images/sdg.webp',
        stack: ['TypeScript', 'ReactJs', 'SASS', 'Bootstrap']
    },


]

export const contact: ContactType[] = [
    {
        id: 1,
        title: 'LinkedIn',
        url: 'https://www.linkedin.com/in/joy-ajiboye-b8b46113b/',
        icon: FaLinkedinIn
    },
    {
        id: 2,
        title: 'Github',
        url: 'https://github.com/CodesManiac',
        icon: FaGithub
    },
    {
        id: 3,
        title: 'Twitter',
        url: 'https://twitter.com/_CodesManiac?t=nNUzeA3u5sfAfv3816522A&s=08',
        icon: FaTwitter
    },
]