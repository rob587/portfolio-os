import { useState } from "react";
import { motion } from "framer-motion";

const Window = ({ app, onClose, onFocus, onMinimize }) => {
  const [size] = useState(app.defaultSize);

  const AppComponent = app.component;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.2 }}
      drag
      dragMomentum={false}
      dragElastic={0}
      onDragStart={() => onFocus(app.id)}
      onClick={() => onFocus(app.id)}
      style={{
        position: "absolute",
        left: app.defaultPosition.x,
        top: app.defaultPosition.y,
        width: size.width,
        height: size.height,
        zIndex: app.zIndex,
        background: "rgba(255, 255, 255, 0.15)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1px solid rgba(255, 255, 255, 0.3)",
        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)",
      }}
      className="rounded-2xl overflow-hidden flex flex-col"
    >
      {/* Titlebar */}
      <div
        className="flex items-center justify-between px-4 py-3 border-b border-white/20 cursor-grab active:cursor-grabbing"
        style={{ background: "rgba(255,255,255,0.1)" }}
      >
        <span className="text-white font-semibold text-sm drop-shadow">
          {app.icon} {app.label}
        </span>
        <div className="flex gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onMinimize(app.id);
            }}
            className="w-4 h-4 rounded-full bg-yellow-400 hover:bg-yellow-300 transition-colors"
          />
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose(app.id);
            }}
            className="w-4 h-4 rounded-full bg-red-400 hover:bg-red-300 transition-colors"
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-4 text-white">
        <AppComponent />
      </div>
    </motion.div>
  );
};

export default Window;
