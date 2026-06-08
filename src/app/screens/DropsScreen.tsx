import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { MapPin, ChevronRight } from "lucide-react";
import { Logo, WordMark } from "../components/Logo";
import { DropSymbol } from "../components/DropSymbol";
import { ActiveApplicationCard } from "../components/ActiveApplicationCard";
import { COLORS } from "../theme";
import { useDemoState } from "../context/DemoStateContext";
import { drops, ACTIVE_APPLICATION } from "../data";

const STATUS_LABELS: Record<string, string> = {
  upcoming: "Bewerbung bald",
  memberOpen: "Member-Bewerbung offen",
  open: "Bewerbung offen",
  applied: "Bewerbung eingereicht",
  drawPending: "Auslosung heute 20:30",
  won: "Slot bestätigt",
  lost: "Nicht ausgelost",
  past: "Abgeschlossen",
};

const STATUS_COLORS: Record<string, string> = {
  upcoming: "#8A8674",
  memberOpen: "#A8854A",
  open: "#A8854A",
  applied: "#A8854A",
  drawPending: "#A8854A",
  won: "#26422B",
  lost: "#8A8674",
  past: "#8A8674",
};

// The active drop's card reflects the live demo application state.
const DEMO_TO_STATUS: Record<string, string> = {
  open: "open",
  waiting: "applied",
  won: "won",
  lost: "lost",
};

export default function DropsScreen() {
  const navigate = useNavigate();
  const { dropStatus } = useDemoState();
  const hasApplication = dropStatus !== "open";
  const statusFor = (drop: (typeof drops)[number]) =>
    drop.id === ACTIVE_APPLICATION.dropId ? DEMO_TO_STATUS[dropStatus] : drop.status;

  return (
    <motion.div
      className="min-h-full bg-[#F8F6EC]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="bg-[#26422B] pt-14 pb-5 px-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Logo size={28} invert />
            <WordMark size="sm" />
          </div>
        </div>
        <h1
          className="text-[26px] text-white mb-1"
          style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}
        >
          Drops
        </h1>
        <p
          className="text-[13px] text-white/55"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Hamburg · alle zwei Wochen
        </p>
      </div>

      {/* Meine Bewerbungen */}
      {hasApplication && (
        <div className="px-4 pt-5">
          <span
            className="text-[11px] tracking-[0.18em] uppercase text-[#8A8674] block mb-3"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Meine Bewerbungen
          </span>
          <ActiveApplicationCard />
        </div>
      )}

      {/* Drop list */}
      <div className="px-4 py-5 flex flex-col gap-3">
        {hasApplication && (
          <span
            className="text-[11px] tracking-[0.18em] uppercase text-[#8A8674] -mb-1"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Alle Drops
          </span>
        )}
        {drops.map((drop) => {
          const st = statusFor(drop);
          return (
          <button
            key={drop.id}
            onClick={() => navigate(`/drop/${drop.id}`)}
            className="w-full bg-white rounded-2xl overflow-hidden border border-[#E8E3D6] active:scale-[0.99] transition-transform text-left"
          >
            {/* Hero strip */}
            <div
              className="relative h-28 w-full flex flex-col justify-end p-4 overflow-hidden"
              style={{ backgroundColor: "#26422B" }}
            >
              <DropSymbol
                symbol={drop.symbol}
                height={150}
                color={COLORS.onForest}
                opacity={0.16}
                className="absolute -top-2 right-2 pointer-events-none"
              />
              <span
                className="relative text-[11px] tracking-[0.2em] uppercase text-white/50 mb-1"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {drop.number}
              </span>
              <span
                className="relative text-[22px] text-white"
                style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}
              >
                {drop.subtitle}
              </span>
            </div>

            <div className="px-4 py-4 flex items-center justify-between">
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-1">
                  <MapPin size={11} color="#8A8674" />
                  <span
                    className="text-[13px] text-[#8A8674]"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {drop.location} · {drop.date}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: STATUS_COLORS[st] }}
                  />
                  <span
                    className="text-[12px]"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      color: STATUS_COLORS[st],
                      fontWeight: 500,
                    }}
                  >
                    {STATUS_LABELS[st]}
                  </span>
                </div>
              </div>
              <ChevronRight size={18} color="#8A8674" />
            </div>
          </button>
          );
        })}
      </div>
    </motion.div>
  );
}
