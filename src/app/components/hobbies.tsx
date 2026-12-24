import { Section } from "@/components/ui/section";
import { TagList } from "@/components/ui/tag-list";
import { SECTION_TITLES } from "@/data/resume-data";

interface HobbiesProps {
  hobbies: readonly string[];
}

export function Hobbies({ hobbies }: HobbiesProps) {
  return (
    <Section title={SECTION_TITLES.hobbies} titleId="hobbies-section">
      <TagList tags={hobbies} label="List of hobbies" variant="skills" />
    </Section>
  );
}
