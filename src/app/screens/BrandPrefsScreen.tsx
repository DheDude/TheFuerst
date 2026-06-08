import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { BackHeader } from "../components/BackHeader";
import { BrandPicker } from "../components/BrandPicker";

const LS_KEY = "thefuerst_interests";

function load(): { brands?: string[]; suggestion?: string } {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return {};
}

export default function BrandPrefsScreen() {
  const navigate = useNavigate();
  const [brands, setBrands] = useState<string[]>(() => load().brands ?? []);
  const [suggestion, setSuggestion] = useState<string>(() => load().suggestion ?? "");

  const persist = (b: string[], s: string) => {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify({ brands: b, suggestion: s.trim() }));
    } catch {}
  };
  const toggle = (brand: string) => {
    const next = brands.includes(brand)
      ? brands.filter((x) => x !== brand)
      : [...brands, brand];
    setBrands(next);
    persist(next, suggestion);
  };
  const changeSuggestion = (v: string) => {
    setSuggestion(v);
    persist(brands, v);
  };

  return (
    <motion.div
      className="absolute inset-0 bg-[#F8F6EC] flex flex-col overflow-y-auto"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div style={{ backgroundColor: "#26422B" }}>
        <BackHeader title="Markenpräferenzen" dark onBack={() => navigate("/profile/settings")} />
      </div>

      <div className="px-5 py-6">
        <p
          className="text-[14px] text-[#8A8674] leading-relaxed mb-6"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Wähle Marken, die dich interessieren — so bekommst du personalisierte
          Benachrichtigungen zu passenden Drops und Aktionen. Änderungen werden
          sofort gespeichert.
        </p>
        <BrandPicker
          selected={brands}
          onToggle={toggle}
          suggestion={suggestion}
          onSuggestionChange={changeSuggestion}
        />
      </div>
    </motion.div>
  );
}
