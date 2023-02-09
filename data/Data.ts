interface HeaderType {
    id: number;
    title: string;
    url: string;
    target: string;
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