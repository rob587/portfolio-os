import { useState, useEffect } from "react";

const Taskbar = ({ windows, onRestore }) => {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" }),
      );
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="absolute bottom-0 left-0 right-0 h-12 flex items-center justify-between px-4"
      style={{
        background: "rgba(255, 255, 255, 0.15)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderTop: "1px solid rgba(255, 255, 255, 0.3)",
      }}
    >
      {/* App aperte */}
      <div className="flex gap-2">
        {windows.map((w) => (
          <button
            key={w.id}
            onClick={() => onRestore(w.id)}
            className={`px-3 py-1 rounded-lg text-white text-xs font-medium transition-all duration-150
              ${
                w.minimized
                  ? "bg-white/10 opacity-60 hover:opacity-100"
                  : "bg-white/25 hover:bg-white/35"
              }`}
          >
            {w.icon} {w.label}
          </button>
        ))}
      </div>

      {/* Orologio */}
      <span className="text-white text-sm font-semibold drop-shadow">
        {time}
      </span>
    </div>
  );
};

export default Taskbar;
