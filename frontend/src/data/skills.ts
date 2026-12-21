import type { Skill } from '../types/Skill';

export const skills: Skill[] = [
    {
        id: 'java',
        name: 'Java',
        category: 'Backend',
        description: 'Enterprise software development'
    },
    {
        id: 'spring',
        name: 'Spring Boot',
        category: 'Backend',
        description: 'REST APIs and microservices'
    },
    {
        id: 'react',
        name: 'React',
        category: 'Frontend',
        description: 'Component-based user interfaces'
    },
    {
        id: 'typescript',
        name: 'TypeScript',
        category: 'Frontend',
        description: 'Type-safe frontend development'
    },
    {
        id: 'elasticsearch',
        name: 'Elasticsearch',
        category: 'Backend',
        description: 'Search and information retrieval'
    },
    {
        id: 'rag',
        name: 'RAG & LLM',
        category: 'AI',
        description: 'AI-powered knowledge retrieval'
    },
    {
        id: 'kubernetes',
        name: 'Kubernetes',
        category: 'DevOps',
        description: 'Container orchestration'
    }
];