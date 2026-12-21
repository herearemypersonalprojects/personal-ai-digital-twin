import type { Skill } from '../types/Skill';

interface SkillCardProps {
    skill: Skill;
}

export default function SkillCard({
                                      skill
                                  }: SkillCardProps) {

    return (
        <article className="skill-card">
            <span>{skill.category}</span>

            <h3>{skill.name}</h3>

            <p>{skill.description}</p>
        </article>
    );
}