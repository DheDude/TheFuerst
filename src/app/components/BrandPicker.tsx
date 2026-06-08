import { Check } from "lucide-react";
import { PARTNER_BRANDS } from "../data";

// Shared brand-selection UI used both in the post-login onboarding (InterestsScreen)
// and in Settings → Markenpräferenzen. Presentational: parent owns state + persistence.
export function BrandPicker({
  selected,
  onToggle,
  suggestion,
  onSuggestionChange,
  onSuggestionFocus,
}: {
  selected: string[];
  onToggle: (brand: string) => void;
  suggestion: string;
  onSuggestionChange: (value: string) => void;
  onSuggestionFocus?: () => void;
}) {
  return (
    <>
      <div className="flex flex-wrap gap-2.5">
        {PARTNER_BRANDS.map((brand) => {
          const active = selected.includes(brand);
          return (
            <button
              key={brand}
              onClick={() => onToggle(brand)}
              className="h-10 px-4 rounded-full flex items-center gap-1.5 transition-colors active:scale-95"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 500,
                fontSize: 13,
                backgroundColor: active ? "#26422B" : "#FFFFFF",
                color: active ? "#F4F1E4" : "#26422B",
                border: `1px solid ${active ? "#26422B" : "#E8E3D6"}`,
              }}
            >
              {active && <Check size={14} color="#A8854A" strokeWidth={3} />}
              {brand}
            </button>
          );
        })}
      </div>

      <div className="mt-6">
        <label
          htmlFor="brand-suggestion"
          onClick={onSuggestionFocus}
          className="text-[11px] tracking-[0.15em] uppercase text-[#8A8674] block mb-2 cursor-pointer"
          style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
        >
          Eine Marke fehlt?
        </label>
        <input
          id="brand-suggestion"
          type="text"
          value={suggestion}
          onChange={(e) => onSuggestionChange(e.target.value)}
          onFocus={onSuggestionFocus}
          placeholder="Marke vorschlagen …"
          className="w-full h-12 border-b border-[#E8E3D6] bg-transparent text-[#26422B] text-[15px] outline-none placeholder:text-[#C9C3B2] focus:border-[#26422B] transition-colors"
          style={{ fontFamily: "'Inter', sans-serif" }}
        />
        <p
          className="text-[12px] text-[#8A8674] mt-2"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Dein Vorschlag hilft uns, neue Partner auszuwählen.
        </p>
      </div>
    </>
  );
}
