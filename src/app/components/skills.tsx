import { Section } from "@/components/ui/section";
import { TagList } from "@/components/ui/tag-list";
import { SECTION_TITLES } from "@/data/resume-data";
import type { SkillGroup } from "@/lib/types";

interface SkillsProps {
  skills: readonly SkillGroup[];
}

export function Skills({ skills }: SkillsProps) {
  return (
    <Section title={SECTION_TITLES.skills} titleId="skills-section">
      <div className="space-y-4 print:columns-2 print:space-y-0 print:gap-x-6">
        {skills.map((group) => (
          <article
            key={group.label}
            className="print:mb-1.5 print:break-inside-avoid"
          >
            <h3 className="text-sm font-medium leading-snug print:leading-none">
              {group.label}
            </h3>
            <TagList
              className="mt-1 print:mt-0.5"
              tags={group.skills}
              label={`${group.label} skills`}
              variant="skills"
            />
          </article>
        ))}
      </div>
    </Section>
  );
}
