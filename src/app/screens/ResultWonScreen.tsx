import { useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router";
import { motion } from "motion/react";
import { Share2 } from "lucide-react";
import confetti from "canvas-confetti";
import { WordMark } from "../components/Logo";
import { DropSymbol } from "../components/DropSymbol";
import { useDemoState } from "../context/DemoStateContext";
import { drops, slots, ACTIVE_APPLICATION } from "../data";

export default function ResultWonScreen() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { selectedSlot, withGuest, tier } = useDemoState();
  const persons = tier === "Gold" && withGuest ? 2 : 1;
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const drop = drops.find((d) => d.id === id) ?? drops[0];
  const activeSlot = selectedSlot ?? slots[ACTIVE_APPLICATION.slotIndex];
  const slotNo = slots.findIndex((s) => s.id === activeSlot.id) + 1;

  useEffect(() => {
    if (!canvasRef.current) return;
    const fire = confetti.create(canvasRef.current, { resize: true });
    fire({
      particleCount: 130,
      spread: 78,
      startVelocity: 42,
      origin: { y: 0.35 },
      colors: ["#A8854A", "#F4F1E4", "#48534B", "#C8A86A"],
    });
  }, []);

  const handleShare = async () => {
    const data = {
      title: "The Fürst",
      text: `Ich bin beim ${drop.subtitle}-Drop dabei. #TheFürst`,
    };
    try {
      if (navigator.share) await navigator.share(data);
    } catch {
      /* user dismissed share sheet */
    }
  };

  const InfoRow = ({ label, value }: { label: string; value: string }) => (
    <div className="flex justify-between items-start">
      <span className="text-[13px] text-white/50" style={{ fontFamily: "'Inter', sans-serif" }}>
        {label}
      </span>
      <span
        className="text-[13px] text-white text-right"
        style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
      >
        {value}
      </span>
    </div>
  );

  return (
    <motion.div
      className="absolute inset-0 flex flex-col overflow-hidden"
      style={{ backgroundColor: "#26422B" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      <div className="relative flex-1 flex flex-col px-6 pt-12 pb-6">
        {/* Headline */}
        <motion.div
          className="text-center"
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.15, type: "spring", stiffness: 200, damping: 18 }}
        >
          <span
            className="text-[11px] tracking-[0.25em] uppercase block mb-3"
            style={{ fontFamily: "'Inter', sans-serif", color: "#A8854A", fontWeight: 600 }}
          >
            Auslosung · Gewonnen
          </span>
          <h1
            className="text-[42px] text-white leading-[1.05] mb-2"
            style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}
          >
            Du bist dabei.
          </h1>
          <p className="text-[14px] text-white/60" style={{ fontFamily: "'Inter', sans-serif" }}>
            Dein Slot für {drop.subtitle} ist bestätigt.
          </p>
        </motion.div>

        {/* Symbol + info (absorbs free space, stays centered, no scroll) */}
        <div className="flex-1 flex flex-col items-center justify-center gap-6 py-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.4 }}
          >
            <DropSymbol symbol={drop.symbol} height={118} color="#F4F1E4" />
          </motion.div>

          <motion.div
            className="w-full rounded-2xl p-4 flex flex-col gap-2"
            style={{ backgroundColor: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.14)" }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.4 }}
          >
            <InfoRow label="Drop" value={`${drop.number} · ${drop.subtitle}`} />
            <InfoRow label="Timeslot" value={`Slot ${slotNo} · ${activeSlot.timeRange}`} />
            <InfoRow label="Datum" value={drop.date} />
            <InfoRow label="Ort" value={`${drop.location} · ${drop.address}`} />
            <InfoRow
              label="Einlass"
              value={`${persons} ${persons === 1 ? "Person" : "Personen"} autorisiert`}
            />
          </motion.div>
        </div>

        {/* Brand sign-off + actions */}
        <div className="flex-none">
          <div className="flex justify-center opacity-60 mb-4">
            <WordMark size="sm" />
          </div>
          <button
            onClick={() => navigate("/karte")}
            className="w-full h-14 flex items-center justify-center active:scale-[0.98] transition-transform"
            style={{ backgroundColor: "#A8854A" }}
          >
            <span
              className="text-white text-[15px] tracking-[0.08em] uppercase"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600 }}
            >
              Zum Ticket
            </span>
          </button>
          <button
            onClick={handleShare}
            className="w-full h-12 mt-3 flex items-center justify-center gap-2 active:scale-[0.98] transition-transform border border-white/25"
          >
            <Share2 size={15} color="#F4F1E4" />
            <span
              className="text-white/85 text-[14px] tracking-[0.06em]"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
            >
              Teilen
            </span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
