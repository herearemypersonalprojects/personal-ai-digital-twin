import type { Experience } from '../types/Experience';

interface ExperienceCardProps {
    experience: Experience;
}

export default function ExperienceCard({
                                           experience
                                       }: ExperienceCardProps) {

    const {
        company,
        title,
        description,
        technologies
    } = experience;

    return (
        <article className="experience-card">

            <span className="company">
                {company}
            </span>

            <h3>{title}</h3>

            <p>{description}</p>

            <div className="technology-list">

                {technologies.map(technology => (
                    <span
                        key={technology}
                        className="technology-tag"
                    >
                        {technology}
                    </span>
                ))}

            </div>

        </article>
    );
}