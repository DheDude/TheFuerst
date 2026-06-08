import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Bell, MapPin, Crown, ChevronRight } from "lucide-react";
import { Logo, WordMark } from "../components/Logo";
import { DropSymbol } from "../components/DropSymbol";
import { TierMark } from "../components/TierMark";
import { COLORS } from "../theme";
import { useDemoState } from "../context/DemoStateContext";
import { drops, slots, pieces, DEMO_USER, ACTIVE_APPLICATION, TIER_DEMO } from "../data";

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
  }, [targetDate]);
  return time;
}

const CountdownBlock = ({ value, label }: { value: number; label: string }) => (
  <div className="flex flex-col items-center">
    <span
      className="text-[28px] text-white tabular-nums"
      style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}
    >
      {String(value).padStart(2, "0")}
    </span>
    <span
      className="text-[10px] text-white/60 tracking-widest uppercase mt-0.5"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {label}
    </span>
  </div>
);

export default function HomeScreen() {
  const navigate = useNavigate();
  const { dropStatus, tier } = useDemoState();

  const nextDrop = drops[0];
  const nextDropDate = new Date(nextDrop.rawDate);
  const countdown = useCountdown(nextDropDate);

  const appSlot = slots[ACTIVE_APPLICATION.slotIndex];
  const appSlotNo = ACTIVE_APPLICATION.slotIndex + 1;
  const hasApplication = dropStatus !== "open";

  // Show the "Deine Karte" nudge only until the user has seen the Karte explanation.
  const showKarteCard = (() => {
    try {
      return !localStorage.getItem("thefuerst_karte_seen");
    } catch {
      return false;
    }
  })();

  // Fürstenkreis: before activation show the animated CTA, after show the status pill.
  const fkActivated = (() => {
    try {
      return !!localStorage.getItem("thefuerst_fuerstenkreis_seen");
    } catch {
      return false;
    }
  })();

  return (
    <motion.div
      className="min-h-full bg-[#F8F6EC]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="bg-[#26422B] pt-14 pb-6 px-5">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <Logo size={28} invert />
            <WordMark size="sm" />
          </div>
          <button
            onClick={() => navigate("/notifications")}
            className="w-9 h-9 flex items-center justify-center active:scale-95 transition-transform"
          >
            <Bell size={20} color="white" strokeWidth={1.5} />
          </button>
        </div>

        <h1
          className="text-[26px] text-white mb-4"
          style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}
        >
          Guten Morgen, {DEMO_USER.firstName}.
        </h1>

        {/* Fürstenkreis — activate (first time) or status pill */}
        {fkActivated ? (
          <button
            onClick={() => navigate("/profile/fuerstenkreis")}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl active:scale-[0.99] transition-transform"
            style={{ backgroundColor: "rgba(255,255,255,0.12)" }}
          >
            <TierMark tier={tier} size={30} />
            <div className="flex-1 text-left">
              <span
                className="text-[11px] tracking-[0.18em] uppercase block"
                style={{ fontFamily: "'Inter', sans-serif", color: "#A8854A", fontWeight: 600 }}
              >
                Fürstenkreis
              </span>
              <span
                className="text-[13px] text-white/90"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
              >
                {tier} · {TIER_DEMO[tier].kronen} Kronen
              </span>
            </div>
            <ChevronRight size={18} color="#A8854A" />
          </button>
        ) : (
          <motion.button
            onClick={() => navigate("/profile/fuerstenkreis")}
            className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl"
            style={{
              backgroundColor: "rgba(168,133,74,0.18)",
              border: "1px solid rgba(168,133,74,0.55)",
            }}
            animate={{
              boxShadow: [
                "0 0 0 0 rgba(168,133,74,0.0)",
                "0 0 0 6px rgba(168,133,74,0.16)",
                "0 0 0 0 rgba(168,133,74,0.0)",
              ],
              scale: [1, 1.015, 1],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center flex-none"
              style={{ backgroundColor: "rgba(168,133,74,0.28)" }}
            >
              <Crown size={18} color="#F4F1E4" strokeWidth={2} />
            </div>
            <div className="flex-1 text-left">
              <span
                className="text-[14px] text-white block"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600 }}
              >
                Aktiviere deinen Fürstenkreis-Zugang
              </span>
              <span
                className="text-[12px] text-white/60"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Status, Kronen &amp; Vorteile freischalten
              </span>
            </div>
            <ChevronRight size={18} color="#F4F1E4" />
          </motion.button>
        )}
      </div>

      <div className="px-4 py-5 flex flex-col gap-4">
        {/* Active application / confirmed slot */}
        {hasApplication && (
          <button
            onClick={() => navigate("/status")}
            className="w-full text-left bg-white rounded-2xl border border-[#E8E3D6] p-5 active:scale-[0.99] transition-transform"
          >
            <span
              className="text-[11px] tracking-[0.18em] uppercase block mb-1"
              style={{ fontFamily: "'Inter', sans-serif", color: "#A8854A", fontWeight: 600 }}
            >
              {dropStatus === "won" ? "Dein Slot" : "Deine Bewerbung"}
            </span>
            <h3
              className="text-[20px] text-[#26422B] mb-1"
              style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}
            >
              {nextDrop.subtitle}
            </h3>
            <p
              className="text-[13px] text-[#8A8674]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {dropStatus === "waiting" && "Auslosung Sonntag 20:30 Uhr"}
              {dropStatus === "won" && `Slot ${appSlotNo} · ${appSlot.timeRange} · Bestätigt · 1 Person`}
              {dropStatus === "lost" && "Nicht ausgelost · Warteliste"}
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5">
              <span
                className="text-[12px] tracking-[0.08em] uppercase"
                style={{ fontFamily: "'Inter', sans-serif", color: "#A8854A", fontWeight: 600 }}
              >
                {dropStatus === "won" ? "Slot öffnen" : "Status ansehen"}
              </span>
              <ChevronRight size={14} color="#A8854A" />
            </div>
          </button>
        )}

        {/* Next Drop Card */}
        <div
          className="relative rounded-2xl overflow-hidden"
          style={{ backgroundColor: "#26422B" }}
        >
          <DropSymbol
            symbol={nextDrop.symbol}
            height={230}
            color={COLORS.onForest}
            opacity={0.12}
            className="absolute -top-4 right-1 pointer-events-none"
          />
          <div className="relative px-5 pt-5 pb-4">
            <div className="flex items-center justify-between mb-1">
              <span
                className="text-[11px] tracking-[0.18em] uppercase text-white/50"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Nächster Drop
              </span>
              <span
                className="text-[11px] text-[#A8854A] tracking-wide"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600 }}
              >
                {nextDrop.date}
              </span>
            </div>
            <h2
              className="text-[22px] text-white mb-1"
              style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}
            >
              {nextDrop.number}
            </h2>
            <p
              className="text-[13px] text-white/60 mb-2"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {nextDrop.subtitle} · {nextDrop.location}
            </p>
            <p
              className="text-[12px] text-white/45 mb-4"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Bewerbung ab {nextDrop.applyStart} · Auslosung {nextDrop.lotteryAt}
            </p>

            {/* Countdown */}
            <div className="flex gap-4 items-center mb-5">
              <CountdownBlock value={countdown.days} label="Tage" />
              <span className="text-white/40 text-[20px] mb-4">:</span>
              <CountdownBlock value={countdown.hours} label="Std" />
              <span className="text-white/40 text-[20px] mb-4">:</span>
              <CountdownBlock value={countdown.minutes} label="Min" />
              <span className="text-white/40 text-[20px] mb-4">:</span>
              <CountdownBlock value={countdown.seconds} label="Sek" />
            </div>

            <button
              onClick={() => navigate(`/drop/${nextDrop.id}`)}
              className="w-full h-11 flex items-center justify-center active:scale-[0.98] transition-transform"
              style={{ backgroundColor: "#A8854A" }}
            >
              <span
                className="text-white text-[13px] tracking-[0.1em] uppercase"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
              >
                Drop ansehen
              </span>
            </button>
          </div>
        </div>

        {/* Karte nudge — only until the user has seen the Karte explanation */}
        {showKarteCard && (
        <div className="bg-white rounded-2xl overflow-hidden border border-[#E8E3D6]">
          <div className="px-5 py-5 flex items-center justify-between">
            <div>
              <span
                className="text-[11px] tracking-[0.18em] uppercase text-[#8A8674] block mb-1"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Deine Karte
              </span>
              <h3
                className="text-[18px] text-[#26422B] mb-0.5"
                style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}
              >
                Kundenkarte
              </h3>
              <div className="flex items-center gap-1">
                <MapPin size={11} color="#8A8674" />
                <span
                  className="text-[12px] text-[#8A8674]"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Hamburg · QR &amp; NFC
                </span>
              </div>
            </div>
            <button
              onClick={() => navigate("/karte")}
              className="h-10 px-4 rounded-none flex items-center justify-center active:scale-[0.98] transition-transform"
              style={{ backgroundColor: "#26422B" }}
            >
              <span
                className="text-white text-[12px] tracking-[0.08em] uppercase"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
              >
                Öffnen
              </span>
            </button>
          </div>
        </div>
        )}

        {/* Editorial teasers */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <span
              className="text-[11px] tracking-[0.18em] uppercase text-[#8A8674]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Aktuelle Pieces
            </span>
            <button
              onClick={() => navigate("/drops")}
              className="text-[12px] text-[#A8854A]"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
            >
              Alle anzeigen
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {pieces.map((piece) => (
              <div
                key={piece.id}
                className="rounded-xl overflow-hidden aspect-[3/4] flex flex-col justify-end p-3"
                style={{ backgroundColor: "#26422B" }}
              >
                <span
                  className="text-white text-[14px] mb-0.5"
                  style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}
                >
                  {piece.name}
                </span>
                <span
                  className="text-[#A8854A] text-[12px]"
                  style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
                >
                  {piece.price} €
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
