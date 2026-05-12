import useTheme from "../hooks/useTheme";


const OPTIONS = [
  { value: "light", label: "☀️" },
  { value: "dark", label: "🌙" },
  { value: "system", label: "🖥️" },
  { value: "purple", label: "💜" },
  { value: "orange", label: "🔶" },
];

export default function ThemeSwitcher() {
  const {theme,setTheme} = useTheme()

  return (
    <div className="min-h-screen flex  items-end justify-end bg-(--bg) text-(--text) transition-all duration-500">
        
            <div className="flex gap-2 p-2 rounded-xl bg-(--card) border border-(--border)">
      {OPTIONS.map((opt) => (
        <button
          key={opt.value}
          onClick={() => setTheme(opt.value)}
          className={`px-3 py-2 rounded-lg transition-all ${
            theme === opt.value
              ? "bg-(--primary) text-(--text)"
              : "hover:bg-(--bg)"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
        </div>
   
  );
}