import { IconType } from 'react-icons/lib';

export interface HeaderType {
    id: number;
    title: string;
    url: string;
    target: string;
}
export interface ExperienceType {
    id: number;
    title: string;
    company: string;
    accomplishments: string[];
    stack: string[]
}
export interface ProjectType {
    id: number;
    title: string;
    image: string;
    url: string;
    description: string;
    stack: string[]
}
export interface ContactType {
    id: number;
    title: string;
    url: string;
    icon: IconType;

}