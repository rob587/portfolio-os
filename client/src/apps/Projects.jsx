const projects = [
  {
    id: 1,
    name: "Client-Flow",
    description:
      "Ticketing system with AI triage. Built with Laravel, React and MySQL.",
    tech: ["Laravel", "React", "MySQL"],
    emoji: "🎫",
    repo: "https://github.com/rob587/client-flow",
  },
  {
    id: 2,
    name: "FlowAI",
    description:
      "Workflow automation app with LLM — transforms free text into actions.",
    tech: ["Groq", "Express", "MySQL", "React"],
    emoji: "🤖",
    repo: "https://github.com/rob587/FlowAI",
  },
  {
    id: 3,
    name: "Signal",
    description:
      "AI-powered Knowledge Graph that automatically connects your ideas and visualizes them as an interactive mind map.",
    tech: ["React", "React Flow", "Express", "PostgreSQL", "Groq"],
    emoji: "📡",
    repo: "https://github.com/rob587/Signal",
  },
];

const Projects = () => {
  return (
    <div className="flex flex-col gap-4">
      {projects.map((project) => (
        <div
          key={project.id}
          className="rounded-xl p-4 bg-white/10 border border-white/20 hover:bg-white/20 transition-all duration-200"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{project.emoji}</span>
              <h3 className="text-white font-semibold">{project.name}</h3>
            </div>
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              className="text-white/60 hover:text-white text-xs underline transition-colors"
            >
              GitHub →
            </a>
          </div>
          <p className="text-white/70 text-sm mb-3">{project.description}</p>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-2 py-0.5 rounded-md text-xs text-white/80 bg-white/15"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Projects;
