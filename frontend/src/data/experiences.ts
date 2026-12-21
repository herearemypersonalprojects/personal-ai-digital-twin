import type { Experience } from '../types/Experience';

export const experiences: Experience[] = [
    {
        id: 'fnac-darty',
        company: 'Fnac Darty',
        title: 'Senior Java Software Engineer',
        description:
            'Development of a large-scale product search engine.',
        category: 'Backend',
        technologies: [
            'Java',
            'Spring Boot',
            'Elasticsearch',
            'REST API'
        ]
    },
    {
        id: 'personal-ai-twin',
        company: 'Personal Project',
        title: 'Personal AI Digital Twin',
        description:
            'AI-powered professional knowledge retrieval platform.',
        category: 'AI',
        technologies: [
            'Python',
            'React',
            'TypeScript',
            'Elasticsearch',
            'RAG',
            'LLM'
        ]
    }
];