const Contact = () => {
  return (
    <div className="flex flex-col gap-4 h-full">
      <p className="text-white/70 text-sm">
        Feel free to reach out — always open to new opportunities and
        collaborations.
      </p>

      <div className="flex flex-col gap-3">
        <a
          href="mailto:robertocamm02@yahoo.com"
          className="flex items-center gap-3 p-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 transition-all duration-200 group"
        >
          <span className="text-2xl">📧</span>
          <div>
            <p className="text-white/50 text-xs uppercase tracking-wider">
              Email
            </p>
            <p className="text-white text-sm font-medium group-hover:underline">
              robertocamm02@yahoo.com
            </p>
          </div>
        </a>

        <a
          href="https://www.linkedin.com/in/roberto-cammarata/"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-3 p-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 transition-all duration-200 group"
        >
          <span className="text-2xl">💼</span>
          <div>
            <p className="text-white/50 text-xs uppercase tracking-wider">
              LinkedIn
            </p>
            <p className="text-white text-sm font-medium group-hover:underline">
              roberto-cammarata
            </p>
          </div>
        </a>

        <a
          href="https://github.com/rob587"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-3 p-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 transition-all duration-200 group"
        >
          <span className="text-2xl">🐙</span>
          <div>
            <p className="text-white/50 text-xs uppercase tracking-wider">
              GitHub
            </p>
            <p className="text-white text-sm font-medium group-hover:underline">
              rob587
            </p>
          </div>
        </a>
      </div>
    </div>
  );
};

export default Contact;
