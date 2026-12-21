export type SkillCategory =
    | 'Backend'
    | 'Frontend'
    | 'AI'
    | 'DevOps';

export interface Skill {
    id: string;
    name: string;
    category: SkillCategory;
    description: string;
}