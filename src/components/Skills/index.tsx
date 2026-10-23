type SkillsProps = {
  skills: string[];
};

export const Skills = ({ skills }: SkillsProps) => {
  return (
    <div className="flex flex-wrap gap-3">
      {skills.map((skill, i) => (
        <div className="rounded-lg border border-primary/20 bg-primary/5 px-3 py-2 text-center text-sm font-medium text-primary transition hover:-translate-y-0.5 hover:bg-primary/10" key={i}>
          {skill}
        </div>
      ))}
    </div>
  );
};
