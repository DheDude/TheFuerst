import gant from "../../assets/brands/gant.svg";
import hugoBoss from "../../assets/brands/hugo-boss.svg";
import lacoste from "../../assets/brands/lacoste.svg";
import michaelKors from "../../assets/brands/michael-kors.svg";

// Highlighted partner-brand logo for a drop. Real logos preserve their own
// colours (rendered as <img>); unknown brands fall back to a wordmark.
const LOGOS: Record<string, string> = {
  GANT: gant,
  "Hugo Boss": hugoBoss,
  Lacoste: lacoste,
  "Michael Kors": michaelKors,
};

export function BrandLogo({ brand }: { brand: string }) {
  const logo = LOGOS[brand];
  return (
    <div className="w-full flex items-center justify-center" style={{ minHeight: 76 }}>
      {logo ? (
        <img
          src={logo}
          alt={brand}
          className="object-contain"
          style={{ maxHeight: 60, maxWidth: "78%" }}
        />
      ) : (
        <span
          className="text-[26px] text-[#26422B] tracking-wide"
          style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}
        >
          {brand}
        </span>
      )}
    </div>
  );
}
