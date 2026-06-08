import { useState, useRef } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Logo } from "../components/Logo";
import { BrandPicker } from "../components/BrandPicker";

export default function InterestsScreen() {
  const navigate = useNavigate();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const [suggestion, setSuggestion] = useState("");

  // Scroll the suggestion field into view (it sits at the bottom of the page).
  const scrollToEnd = () => {
    setTimeout(() => {
      scrollRef.current?.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }, 50);
  };

  const toggle = (brand: string) =>
    setSelected((cur) =>
      cur.includes(brand) ? cur.filter((b) => b !== brand) : [...cur, brand]
    );

  const finish = () => {
    try {
      localStorage.setItem(
        "thefuerst_interests",
        JSON.stringify({ brands: selected, suggestion: suggestion.trim() })
      );
    } catch {}
    navigate("/home");
  };

  return (
    <motion.div
      className="absolute inset-0 bg-white flex flex-col"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-6 pt-14 pb-4">
        {/* Header */}
        <div className="flex justify-center mb-7">
          <Logo size={34} />
        </div>
        <span
          className="text-[11px] tracking-[0.2em] uppercase block mb-3"
          style={{ fontFamily: "'Inter', sans-serif", color: "#A8854A", fontWeight: 600 }}
        >
          Personalisierung
        </span>
        <h1
          className="text-[32px] text-[#26422B] leading-tight mb-3"
          style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}
        >
          Welche Marken interessieren dich?
        </h1>
        <p
          className="text-[15px] leading-relaxed text-[#8A8674]"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Wähle deine Favoriten — so bekommst du personalisierte Benachrichtigungen
          zu passenden Drops und Aktionen.
        </p>

        {/* Brand selection */}
        <div className="mt-7">
          <BrandPicker
            selected={selected}
            onToggle={toggle}
            suggestion={suggestion}
            onSuggestionChange={setSuggestion}
            onSuggestionFocus={scrollToEnd}
          />
        </div>
      </div>

      {/* Footer CTA */}
      <div className="px-6 pb-10 pt-2 flex flex-col gap-3">
        <button
          onClick={finish}
          className="w-full h-14 flex items-center justify-center active:scale-[0.98] transition-transform"
          style={{ backgroundColor: "#26422B" }}
        >
          <span
            className="text-white text-[15px] tracking-[0.08em] uppercase"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
          >
            {selected.length > 0 ? `Loslegen · ${selected.length} ausgewählt` : "Loslegen"}
          </span>
        </button>
        <button onClick={finish} className="w-full h-11 flex items-center justify-center">
          <span
            className="text-[14px] text-[#8A8674] underline underline-offset-4"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Überspringen
          </span>
        </button>
      </div>
    </motion.div>
  );
}
