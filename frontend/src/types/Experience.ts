export type ExperienceCategory =
    | 'Backend'
    | 'Frontend'
    | 'AI'
    | 'DevOps';

export interface Experience {
    id: string;
    company: string;
    title: string;
    description: string;
    category: ExperienceCategory;
    technologies: string[];
}
