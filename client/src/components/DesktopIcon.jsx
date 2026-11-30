const DesktopIcon = ({ app, onClick }) => {
  return (
    <div
      className="flex flex-col items-center gap-1 w-20 cursor-pointer group"
      onDoubleClick={() => onClick(app)}
    >
      <span className="text-4xl group-hover:scale-110 transition-transform duration-150">
        {app.icon}
      </span>
      <span className="text-white text-xs text-center font-medium drop-shadow-md px-1 rounded">
        {app.label}
      </span>
    </div>
  );
};

export default DesktopIcon;
