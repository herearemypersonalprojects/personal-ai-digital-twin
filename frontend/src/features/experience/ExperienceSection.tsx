import { useState } from 'react';

import ExperienceCard
    from '../../components/ExperienceCard';

import { experiences }
    from '../../data/experiences';

import {
    filterExperiences
} from '../../utils/experienceUtils';

import type {
    ExperienceFilter
} from '../../utils/experienceUtils';

const categories: ExperienceFilter[] = [
    'All',
    'Backend',
    'Frontend',
    'AI',
    'DevOps'
];

export default function ExperienceSection() {

    const [category, setCategory] =
        useState<ExperienceFilter>('All');

    const [search, setSearch] = useState('');

    const filteredExperiences = filterExperiences(
        experiences,
        category,
        search
    );

    function resetFilters() {
        setCategory('All');
        setSearch('');
    }

    return (
        <section id="experience">

            <h2>Professional Experience</h2>

            <label htmlFor="experience-search">
                Search experience
            </label>

            <input
                id="experience-search"
                className="search-input"
                value={search}
                placeholder="Company, technology..."
                onChange={event =>
                    setSearch(event.target.value)
                }
            />

            <div className="filters">

                {categories.map(item => (
                    <button
                        key={item}
                        aria-pressed={category === item}
                        className={
                            category === item ? 'active' : ''
                        }
                        onClick={() => setCategory(item)}
                    >
                        {item}
                    </button>
                ))}

                <button onClick={resetFilters}>
                    Reset
                </button>

            </div>

            <p aria-live="polite">
                {filteredExperiences.length} results
            </p>

            <div className="experience-grid">

                {filteredExperiences.map(experience => (
                    <ExperienceCard
                        key={experience.id}
                        experience={experience}
                    />
                ))}

            </div>

            {filteredExperiences.length === 0 && (
                <p>No experience found.</p>
            )}

        </section>
    );
}