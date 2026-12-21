import { useState } from 'react';

import Hero from '../components/Hero';
import SkillCard from '../components/SkillCard';
import ExperienceSection
    from '../features/experience/ExperienceSection';
import { skills } from '../data/skills';

import type { SkillCategory } from '../types/Skill';

type CategoryFilter = SkillCategory | 'All';

const categories: CategoryFilter[] = [
    'All',
    'Backend',
    'Frontend',
    'AI',
    'DevOps'
];

export default function HomePage() {

    const [category, setCategory] =
        useState<CategoryFilter>('All');

    const [query, setQuery] =
        useState('');

    const filteredSkills = skills.filter(skill => {

        const matchesCategory =
            category === 'All' ||
            skill.category === category;

        const matchesQuery =
            skill.name.toLowerCase()
                .includes(query.trim().toLowerCase());

        return matchesCategory && matchesQuery;
    });

    return (
        <main>
            <Hero />

            <ExperienceSection />

            <section id="skills">
                <h2>Technical Expertise</h2>

                <label htmlFor="skill-search">
                    Search skills
                </label>

                <input
                    id="skill-search"
                    className="search-input"
                    placeholder="Search a technology..."
                    value={query}
                    onChange={event =>
                        setQuery(event.target.value)
                    }
                />

                <div className="filters">
                    {categories.map(item => (
                        <button
                            key={item}
                            aria-pressed={category === item}
                            className={
                                category === item
                                    ? 'active'
                                    : ''
                            }
                            onClick={() => setCategory(item)}
                        >
                            {item}
                        </button>
                    ))}
                </div>

                <p aria-live="polite">
                    {filteredSkills.length} results
                </p>

                <div className="skill-grid">
                    {filteredSkills.map(skill => (
                        <SkillCard
                            key={skill.id}
                            skill={skill}
                        />
                    ))}
                </div>

                {filteredSkills.length === 0 && (
                    <p>No skills found.</p>
                )}

            </section>
        </main>
    );
}