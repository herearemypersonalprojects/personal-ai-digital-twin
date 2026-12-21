import type {
    Experience,
    ExperienceCategory
} from '../types/Experience';

export type ExperienceFilter =
    ExperienceCategory | 'All';

export function filterExperiences(
    experiences: readonly Experience[],
    category: ExperienceFilter,
    search: string
): Experience[] {

    const query = search.trim().toLowerCase();

    return experiences.filter(experience => {

        const matchesCategory =
            category === 'All' ||
            experience.category === category;

        const matchesSearch = [
            experience.company,
            experience.title,
            experience.description,
            ...experience.technologies
        ].some(value =>
            value.toLowerCase().includes(query)
        );

        return matchesCategory && matchesSearch;
    });
}