import { Skill } from '@/types';

interface SkillsSectionProps {
  skills: Skill[];
}

function ProficiencyIndicator({ level }: { level: number }) {
  return (
    <div
      className="flex items-center gap-1"
      aria-label={`Proficiency ${level} out of 5`}
    >
      {[1, 2, 3, 4, 5].map((step) => (
        <div
          key={step}
          className={`w-2 h-2 rounded-full ${
            step <= level ? 'bg-blue-600' : 'bg-gray-200'
          }`}
        />
      ))}
    </div>
  );
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  const grouped = skills.reduce<Record<string, Skill[]>>((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {});

  return (
    <section aria-labelledby="skills-heading">
      <h2
        id="skills-heading"
        className="text-2xl font-bold text-gray-900 mb-6"
      >
        Skills
      </h2>
      <div className="space-y-8">
        {Object.entries(grouped).map(([category, categorySkills]) => (
          <div key={category}>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-500 mb-3">
              {category}
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {categorySkills.map((skill) => (
                <li
                  key={skill.name}
                  className="flex items-center justify-between p-3 rounded-lg border border-gray-200 bg-white"
                >
                  <span className="font-medium text-gray-800">
                    {skill.name}
                  </span>
                  <ProficiencyIndicator level={skill.proficiency} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
