import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { motion } from "motion/react";
import { MapPin } from "lucide-react";
import { BackHeader } from "../components/BackHeader";
import { DropSymbol } from "../components/DropSymbol";
import { BrandLogo } from "../components/BrandLogo";
import { COLORS } from "../theme";
import { useDemoState } from "../context/DemoStateContext";
import { drops, slots, pieces, ACTIVE_APPLICATION } from "../data";

function useCountdown(targetDate: Date) {
  const calc = () => {
    const diff = targetDate.getTime() - Date.now();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((diff % (1000 * 60)) / 1000),
    };
  };
  const [time, setTime] = useState(calc);
  useEffect(() => {
    const interval = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(interval);
  }, []);
  return time;
}

export default function DropDetailScreen() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { setSelectedDrop, setSelectedSlot, selectedSlot, dropStatus } = useDemoState();
  const drop = drops.find((d) => d.id === id) ?? drops[0];
  const applied = drop.id === ACTIVE_APPLICATION.dropId && dropStatus !== "open";
  const dropDate = new Date(drop.rawDate);
  const countdown = useCountdown(dropDate);

  useEffect(() => {
    setSelectedDrop(drop);
  }, [drop.id]);

  return (
    <motion.div
      className="absolute inset-0 bg-[#F8F6EC] flex flex-col overflow-y-auto"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.28 }}
    >
      {/* Hero */}
      <div
        className="relative flex-none overflow-hidden"
        style={{ backgroundColor: "#26422B", minHeight: 240 }}
      >
        <DropSymbol
          symbol={drop.symbol}
          height={250}
          color={COLORS.onForest}
          opacity={0.13}
          className="absolute top-6 right-1 pointer-events-none"
        />
        <BackHeader dark onBack={() => navigate("/drops")} />
        <div className="relative px-5 pb-8 pt-2">
          <span
            className="text-[11px] tracking-[0.2em] uppercase text-white/50 mb-1 block"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {drop.number}
          </span>
          <h1
            className="text-[38px] text-white leading-tight mb-2"
            style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}
          >
            {drop.subtitle}
          </h1>
          <div className="flex items-center gap-1 mb-6">
            <MapPin size={12} color="rgba(255,255,255,0.5)" />
            <span
              className="text-[13px] text-white/60"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {drop.location} · {drop.address} · {drop.date}
            </span>
          </div>

          {/* Countdown */}
          <div className="flex gap-4 items-center">
            {[
              { v: countdown.days, l: "Tage" },
              { v: countdown.hours, l: "Std" },
              { v: countdown.minutes, l: "Min" },
              { v: countdown.seconds, l: "Sek" },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center">
                <span
                  className="text-[24px] text-white tabular-nums"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  {String(item.v).padStart(2, "0")}
                </span>
                <span
                  className="text-[9px] text-white/40 tracking-widest uppercase"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {item.l}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-4 pt-5 pb-6 flex flex-col gap-6">
        {/* Pieces preview */}
        <div>
          <span
            className="text-[11px] tracking-[0.18em] uppercase text-[#8A8674] block mb-3"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Pieces – Vorschau
          </span>
          <div className="grid grid-cols-4 gap-2">
            {pieces.map((piece) => (
              <div
                key={piece.id}
                className="aspect-square rounded-lg flex flex-col justify-end p-1.5"
                style={{ backgroundColor: "#26422B" }}
              >
                <span
                  className="text-white text-[9px] leading-tight"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  {piece.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Highlight brand */}
        <div>
          <span
            className="text-[11px] tracking-[0.18em] uppercase text-[#8A8674] block mb-3"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Highlight-Marke
          </span>
          <div className="bg-white rounded-2xl border border-[#E8E3D6] p-5">
            <BrandLogo brand={drop.brand} />
          </div>
        </div>

        {/* Description */}
        <div className="bg-white rounded-2xl p-4">
          <p
            className="text-[13px] leading-relaxed text-[#8A8674]"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Eine limitierte Kollektion aus dem {drop.subtitle}-Drop. Limitierte Stückzahlen, keine Reservierungen. Der Zugang läuft über Timeslots — Bewerbung über die App, Auslosung Sonntag um 20:30 Uhr. Du zahlst nur bei erfolgreicher Zuteilung.
          </p>
        </div>
      </div>

      {/* CTA */}
      <div className="flex-none px-4 pb-8 pt-2">
        <button
          onClick={() => {
            if (applied) {
              navigate(dropStatus === "won" ? `/drop/${drop.id}/won` : "/status");
            } else {
              if (!selectedSlot) setSelectedSlot(slots[1]); // Default slot
              navigate(`/drop/${drop.id}/apply/1`);
            }
          }}
          className="w-full h-14 flex items-center justify-center active:scale-[0.98] transition-transform"
          style={{ backgroundColor: "#A8854A" }}
        >
          <span
            className="text-white text-[15px] tracking-[0.08em] uppercase"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
          >
            {!applied
              ? "Jetzt bewerben"
              : dropStatus === "won"
                ? "Slot öffnen"
                : "Bewerbungsstatus ansehen"}
          </span>
        </button>
      </div>
    </motion.div>
  );
}
