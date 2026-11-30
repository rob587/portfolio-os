const skillGroups = [
  {
    category: "Frontend",
    emoji: "🎨",
    skills: ["React", "React Native", "TypeScript", "Vue.js", "Angular"],
  },
  {
    category: "Backend",
    emoji: "⚙️",
    skills: ["Node.js", "Express", "NestJS", "Laravel"],
  },
  {
    category: "Database",
    emoji: "🗄️",
    skills: ["PostgreSQL", "MySQL"],
  },
  {
    category: "Tools",
    emoji: "🛠️",
    skills: ["Git", "GitHub", "Vite", "REST APIs"],
  },
];

const Skills = () => {
  return (
    <div className="flex flex-col gap-4">
      {skillGroups.map((group) => (
        <div key={group.category}>
          <p className="text-white/50 text-xs uppercase tracking-wider mb-2">
            {group.emoji} {group.category}
          </p>
          <div className="flex flex-wrap gap-2">
            {group.skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 rounded-lg text-xs font-medium text-white bg-white/20 hover:bg-white/30 transition-colors cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Skills;
