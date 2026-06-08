import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { motion } from "motion/react";
import { BackHeader } from "../components/BackHeader";
import { useDemoState } from "../context/DemoStateContext";
import { drops, slots, APPLICATION_HISTORY } from "../data";

function getNextDrawTime(): Date {
  const now = new Date();
  // Next Sunday at 20:30 (Auslosung)
  const day = now.getDay(); // 0=Sun
  const daysUntilSun = day === 0 ? 0 : 7 - day;
  const sun = new Date(now);
  sun.setDate(now.getDate() + daysUntilSun);
  sun.setHours(20, 30, 0, 0);
  if (sun <= now) sun.setDate(sun.getDate() + 7);
  return sun;
}

function useCountdown(targetDate: Date) {
  const calc = () => {
    const diff = targetDate.getTime() - Date.now();
    if (diff <= 0) return { hours: 0, minutes: 0, seconds: 0 };
    return {
      hours: Math.floor(diff / (1000 * 60 * 60)),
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

export default function WaitingScreen() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { setDropStatus, selectedSlot } = useDemoState();
  const drop = drops.find((d) => d.id === id) ?? drops[0];
  const activeSlot = selectedSlot ?? slots[1];
  const drawTime = getNextDrawTime();
  const countdown = useCountdown(drawTime);

  return (
    <motion.div
      className="absolute inset-0 bg-[#F8F6EC] flex flex-col overflow-y-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <BackHeader title="Bewerbungsstatus" onBack={() => navigate("/drops")} />

      <div className="flex-1 px-4 pt-4 pb-8 flex flex-col gap-5">
        {/* Status header */}
        <div
          className="rounded-2xl p-5 flex flex-col items-center text-center"
          style={{ backgroundColor: "#26422B" }}
        >
          <span
            className="text-[11px] tracking-[0.2em] uppercase text-white/50 mb-2"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Auslosung So 20:30 Uhr
          </span>
          <h2
            className="text-[26px] text-white mb-4"
            style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}
          >
            Warten auf Auslosung
          </h2>

          {/* Countdown */}
          <div className="flex gap-5 items-center mb-4">
            {[
              { v: countdown.hours, l: "Std" },
              { v: countdown.minutes, l: "Min" },
              { v: countdown.seconds, l: "Sek" },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center">
                <span
                  className="text-[32px] text-[#A8854A] tabular-nums"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  {String(item.v).padStart(2, "0")}
                </span>
                <span
                  className="text-[10px] text-white/40 tracking-widest uppercase"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {item.l}
                </span>
              </div>
            ))}
          </div>

          <p
            className="text-[12px] text-white/50 leading-relaxed"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Die Plätze werden ausgelost — 20 pro Timeslot, davon bis zu 5 für Silber- und Gold-Member. Du erhältst sofort eine Benachrichtigung.
          </p>
        </div>

        {/* My applications */}
        <div>
          <span
            className="text-[11px] tracking-[0.18em] uppercase text-[#8A8674] block mb-3"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Meine Bewerbung
          </span>
          <div className="bg-white rounded-2xl p-4 border border-[#E8E3D6]">
            <div className="flex justify-between mb-1">
              <span
                className="text-[14px] text-[#26422B]"
                style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}
              >
                {drop.number} – {drop.subtitle}
              </span>
              <span
                className="text-[13px] text-[#A8854A]"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
              >
                {activeSlot.price} €
              </span>
            </div>
            <p
              className="text-[12px] text-[#8A8674]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {drop.location} · {drop.date} · {activeSlot.label}
            </p>
            <div className="mt-3 flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-[#A8854A]" />
              <span
                className="text-[12px] text-[#A8854A]"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
              >
                Bewerbung aktiv
              </span>
            </div>
          </div>
        </div>

        {/* Demo controls */}
        <div className="border border-dashed border-[#E8E3D6] rounded-2xl p-4">
          <span
            className="text-[10px] tracking-[0.2em] uppercase text-[#8A8674] block mb-3"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Demo-Steuerung
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => {
                setDropStatus("won");
                navigate(`/drop/${id}/won`);
              }}
              className="flex-1 h-11 rounded-xl flex items-center justify-center active:scale-[0.98] transition-transform"
              style={{ backgroundColor: "#26422B" }}
            >
              <span
                className="text-white text-[12px] tracking-wide"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
              >
                Gewinn simulieren
              </span>
            </button>
            <button
              onClick={() => {
                setDropStatus("lost");
                navigate(`/drop/${id}/lost`);
              }}
              className="flex-1 h-11 rounded-xl flex items-center justify-center border border-[#E8E3D6] active:scale-[0.98] transition-transform"
              style={{ backgroundColor: "white" }}
            >
              <span
                className="text-[#26422B] text-[12px] tracking-wide"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
              >
                Niete simulieren
              </span>
            </button>
          </div>
        </div>

        {/* History preview */}
        <div>
          <span
            className="text-[11px] tracking-[0.18em] uppercase text-[#8A8674] block mb-3"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Frühere Bewerbungen
          </span>
          <div className="flex flex-col gap-2">
            {APPLICATION_HISTORY.slice(0, 2).map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl p-4 border border-[#E8E3D6]"
              >
                <div className="flex justify-between mb-1">
                  <span
                    className="text-[13px] text-[#26422B]"
                    style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
                  >
                    {item.drop}
                  </span>
                  <span
                    className="text-[12px]"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      color: item.result === "gewonnen" ? "#26422B" : "#8A8674",
                      fontWeight: 500,
                    }}
                  >
                    {item.result}
                  </span>
                </div>
                <span
                  className="text-[11px] text-[#8A8674]"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {item.location} · {item.slot} · {item.fee} €
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
