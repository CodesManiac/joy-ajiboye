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
    period: string;
    accomplishments: string[];
    note?: string;
    stack: string[]
}
export interface SkillCategoryType {
    id: number;
    title: string;
    skills: string[];
}
export type ProjectCategory = 'Professional' | 'Personal';

export interface ProjectLink {
    label: string;
    url: string;
}

export interface ProjectType {
    id: number;
    category: ProjectCategory;
    title: string;
    meta?: string;
    image: string;
    imageAlt: string;
    width: number;
    height: number;
    description: string;
    details?: string[];
    note?: string;
    stack: string[];
    primaryLink: ProjectLink;
    secondaryLink?: ProjectLink;
}
export interface ContactType {
    id: number;
    title: string;
    url: string;
    icon: IconType;

}
