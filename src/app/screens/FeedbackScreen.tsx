import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Star } from "lucide-react";
import { BackHeader } from "../components/BackHeader";
import { DropSymbol } from "../components/DropSymbol";
import { COLORS } from "../theme";
import { drops, ACTIVE_APPLICATION } from "../data";

const TAGS = ["Beratung", "Atmosphäre", "Auswahl", "Service", "Drinks", "Musik"];

export default function FeedbackScreen() {
  const navigate = useNavigate();
  const drop = drops.find((d) => d.id === ACTIVE_APPLICATION.dropId) ?? drops[0];

  const [rating, setRating] = useState(0);
  const [tags, setTags] = useState<string[]>([]);
  const [comment, setComment] = useState("");

  const toggleTag = (t: string) =>
    setTags((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]));

  const submit = () => {
    try {
      localStorage.setItem(
        "thefuerst_feedback_last",
        JSON.stringify({ drop: drop.id, rating, tags, comment: comment.trim() })
      );
    } catch {}
    navigate("/home");
  };

  return (
    <motion.div
      className="absolute inset-0 bg-[#F8F6EC] flex flex-col overflow-y-auto"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Hero */}
      <div
        className="relative flex-none overflow-hidden"
        style={{ backgroundColor: "#26422B" }}
      >
        <DropSymbol
          symbol={drop.symbol}
          height={200}
          color={COLORS.onForest}
          opacity={0.12}
          className="absolute top-3 right-1 pointer-events-none"
        />
        <div className="relative">
          <BackHeader dark onBack={() => navigate("/home")} />
          <div className="px-5 pb-6 pt-1">
            <span
              className="text-[11px] tracking-[0.2em] uppercase block mb-1"
              style={{ fontFamily: "'Inter', sans-serif", color: "#A8854A", fontWeight: 600 }}
            >
              Drop abgeschlossen
            </span>
            <h1
              className="text-[30px] text-white leading-tight"
              style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}
            >
              Wie war {drop.subtitle}?
            </h1>
            <p
              className="text-[13px] text-white/55 mt-1"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {drop.number} · {drop.location} · {drop.date}
            </p>
          </div>
        </div>
      </div>

      <div className="px-5 py-6 flex flex-col gap-7">
        {/* Overall rating */}
        <div>
          <label
            className="text-[11px] tracking-[0.15em] uppercase text-[#8A8674] block mb-3"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
          >
            Gesamteindruck
          </label>
          <div className="flex gap-2.5">
            {[1, 2, 3, 4, 5].map((n) => {
              const on = n <= rating;
              return (
                <button
                  key={n}
                  onClick={() => setRating(n)}
                  className="active:scale-90 transition-transform"
                  aria-label={`${n} Sterne`}
                >
                  <Star
                    size={32}
                    strokeWidth={1.5}
                    color={on ? "#A8854A" : "#C9C3B2"}
                    fill={on ? "#A8854A" : "none"}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Tags */}
        <div>
          <label
            className="text-[11px] tracking-[0.15em] uppercase text-[#8A8674] block mb-3"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
          >
            Was war besonders gut?
          </label>
          <div className="flex flex-wrap gap-2.5">
            {TAGS.map((t) => {
              const active = tags.includes(t);
              return (
                <button
                  key={t}
                  onClick={() => toggleTag(t)}
                  className="h-9 px-4 rounded-full transition-colors active:scale-95"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 500,
                    fontSize: 13,
                    backgroundColor: active ? "#26422B" : "#FFFFFF",
                    color: active ? "#F4F1E4" : "#26422B",
                    border: `1px solid ${active ? "#26422B" : "#E8E3D6"}`,
                  }}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </div>

        {/* Comment */}
        <div>
          <label
            className="text-[11px] tracking-[0.15em] uppercase text-[#8A8674] block mb-2"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
          >
            Dein Kommentar (optional)
          </label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={3}
            placeholder="Was können wir besser machen?"
            className="w-full rounded-xl border border-[#E8E3D6] bg-white p-3 text-[#26422B] text-[14px] outline-none placeholder:text-[#C9C3B2] focus:border-[#26422B] transition-colors resize-none"
            style={{ fontFamily: "'Inter', sans-serif" }}
          />
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 pb-10 pt-2 flex flex-col gap-3">
        <button
          onClick={submit}
          disabled={rating === 0}
          className="w-full h-14 flex items-center justify-center active:scale-[0.98] transition-transform disabled:opacity-40"
          style={{ backgroundColor: "#26422B" }}
        >
          <span
            className="text-white text-[15px] tracking-[0.08em] uppercase"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
          >
            Feedback absenden
          </span>
        </button>
        <button
          onClick={() => navigate("/home")}
          className="w-full h-11 flex items-center justify-center"
        >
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
