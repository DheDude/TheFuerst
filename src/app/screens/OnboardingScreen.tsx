import { useState } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Logo, WordMark } from "../components/Logo";

const slides = [
  {
    headline: "Neue Drops\nzuerst sehen.",
    sub: "Alle zwei Wochen erscheinen neue Pieces in Hamburg. Die App zeigt dir kommende Drops, Vorschauen und Bewerbungszeiträume.",
    accent: "Alle 2 Wochen",
  },
  {
    headline: "Auf deinen\nTimeslot bewerben.",
    sub: "Wähle deinen bevorzugten Zeitraum und nimm an der Auslosung teil. Wenn du gewinnst, erhältst du deinen Zugang direkt in der App.",
    accent: "Auslosung So 20:30",
  },
  {
    headline: "Kronen sammeln,\naufsteigen.",
    sub: "Mit Besuchen und Einkäufen sammelst du Statuspunkte und Kronen. Im Fürstenkreis schaltest du Vorteile, Rabatte und besondere Zugänge frei.",
    accent: "Fürstenkreis",
  },
];

export default function OnboardingScreen() {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();
  const isLast = current === slides.length - 1;

  const next = () => {
    if (isLast) {
      navigate("/login");
    } else {
      setCurrent((c) => c + 1);
    }
  };

  return (
    <div
      className="absolute inset-0 flex flex-col"
      style={{ backgroundColor: "#FFFFFF" }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-6 pt-14 pb-4">
        <div className="flex items-center gap-2">
          <Logo size={28} />
          <WordMark dark size="sm" />
        </div>
        <button
          onClick={() => navigate("/login")}
          className="text-[13px] text-[#8A8674] tracking-wide"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Überspringen
        </button>
      </div>

      {/* Slide */}
      <div className="flex-1 flex flex-col justify-center px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.32, ease: "easeInOut" }}
            className="flex flex-col gap-6"
          >
            {/* Accent label */}
            <span
              className="text-[11px] tracking-[0.2em] uppercase text-[#A8854A]"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600 }}
            >
              {slides[current].accent}
            </span>

            {/* Headline */}
            <h1
              className="text-[42px] leading-[1.1] text-[#26422B] whitespace-pre-line"
              style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}
            >
              {slides[current].headline}
            </h1>

            {/* Body */}
            <p
              className="text-[15px] leading-relaxed text-[#8A8674]"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400 }}
            >
              {slides[current].sub}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer */}
      <div className="px-6 pb-12 flex flex-col gap-5">
        {/* Dots */}
        <div className="flex gap-2 justify-center">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="transition-all"
              style={{
                width: i === current ? 24 : 8,
                height: 8,
                borderRadius: 4,
                backgroundColor: i === current ? "#26422B" : "#E8E3D6",
              }}
            />
          ))}
        </div>

        {/* CTA */}
        <button
          onClick={next}
          className="w-full h-14 rounded-none flex items-center justify-center active:scale-[0.98] transition-transform"
          style={{ backgroundColor: "#26422B" }}
        >
          <span
            className="text-white text-[15px] tracking-[0.08em] uppercase"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
          >
            {isLast ? "Jetzt registrieren" : "Weiter"}
          </span>
        </button>

        {isLast && (
          <button
            onClick={() => navigate("/login")}
            className="w-full h-12 flex items-center justify-center"
          >
            <span
              className="text-[14px] text-[#26422B] underline underline-offset-4"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400 }}
            >
              Bereits Mitglied? Anmelden
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
