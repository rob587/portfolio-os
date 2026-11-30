const AboutMe = () => {
  return (
    <div className="flex flex-col gap-4 h-full">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-3xl">
          👨‍💻
        </div>
        <div>
          <h1 className="text-xl font-bold text-white">Roberto Cammarata</h1>
          <p className="text-white/70 text-sm">Full Stack Developer</p>
          <p className="text-white/50 text-xs">📍 Palermo, Italy</p>
        </div>
      </div>

      <p className="text-white/80 text-sm leading-relaxed">
        Passionate about building clean, modern web applications. Boolean
        bootcamp graduate (March 2026), always learning and shipping.
      </p>

      <div>
        <p className="text-white/50 text-xs uppercase tracking-wider mb-2">
          Stack
        </p>
        <div className="flex flex-wrap gap-2">
          {[
            "React",
            "React Native",
            "Node.js",
            "Express",
            "TypeScript",
            "PostgreSQL",
            "MySQL",
          ].map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 rounded-lg text-xs font-medium text-white bg-white/20"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutMe;
