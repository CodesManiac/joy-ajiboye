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



export const headerData: HeaderType[] = [
    {
        id: 1,
        title: 'About',
        url: '/',
        target: '_parent',

    },
    {
        id: 2,
        title: 'Experience',
        url: '/',
        target: '_parent',

    },
    {
        id: 3,
        title: 'Work',
        url: '/',
        target: '_parent',

    },
    {
        id: 4,
        title: 'Contact',
        url: '/',
        target: '_parent',

    },
    {
        id: 5,
        title: 'View my resume',
        url: 'https://rb.gy/3kxgib',
        target: '_blank',
    },
];

export const frontendTechnologies: string[] = ['JavaScript', 'React.js', 'Redux/Redux toolkit', 'Chakra UI', 'Next.js', 'TypeScript', 'HTML5', 'CSS3', 'SASS', 'Tailwind CSS', 'Jest'];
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
        title: 'Saphir Development Portal',
        description: '',
        url: '',
        image: '',
        stack: []
    },
    {
        id: 2,
        title: 'Fira.ng',
        description: '',
        url: 'https://fira.ng/',
        image: '',
        stack: ['ReactJs', 'Tailwind', 'SASS', 'Axios', 'sheet.best']
    },
    {
        id: 3,
        title: 'Mavies',
        description: '',
        url: 'https://mavies.vercel.app/',
        image: '',
        stack: ['Typescript', 'NextJs', 'Tailwind', 'Recoil', 'Firebase']
    },

]

