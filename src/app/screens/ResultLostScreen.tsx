import { useParams, useNavigate } from "react-router";
import { motion } from "motion/react";
import { useDemoState } from "../context/DemoStateContext";
import { drops, slots } from "../data";

export default function ResultLostScreen() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { selectedSlot } = useDemoState();
  const drop = drops.find((d) => d.id === id) ?? drops[0];
  const activeSlot = selectedSlot ?? slots[1];

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center px-6"
      style={{ backgroundColor: "#F8F6EC" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <motion.div
        className="text-center flex flex-col items-center gap-5"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.4 }}
      >
        {/* Icon */}
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center"
          style={{ backgroundColor: "#E8E3D6" }}
        >
          <span
            className="text-[36px] text-[#8A8674]"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            —
          </span>
        </div>

        <div>
          <span
            className="text-[11px] tracking-[0.2em] uppercase text-[#8A8674] block mb-2"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Auslosungsergebnis
          </span>
          <h1
            className="text-[32px] text-[#26422B] mb-3"
            style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}
          >
            Leider kein Glück.
          </h1>
          <p
            className="text-[14px] text-[#8A8674] leading-relaxed"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Du wurdest diesmal nicht ausgelost.
          </p>
        </div>

        {/* Pre-authorization note */}
        <div
          className="w-full rounded-2xl p-5 text-center"
          style={{ backgroundColor: "white", border: "1px solid #E8E3D6" }}
        >
          <span
            className="text-[11px] tracking-[0.15em] uppercase text-[#8A8674] block mb-2"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Zahlung
          </span>
          <p
            className="text-[14px] text-[#26422B] leading-relaxed"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Es wurde nichts abgebucht. Der vorautorisierte Betrag wird wieder freigegeben.
          </p>
          <p
            className="text-[13px] text-[#8A8674] mt-2"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Du stehst auf der Warteliste (Position 7). Wird ein Platz frei, bestätige innerhalb von 30 Minuten, um nachzurücken.
          </p>
        </div>

        <div className="w-full flex flex-col gap-3 mt-4">
          <button
            onClick={() => navigate("/drops")}
            className="w-full h-14 flex items-center justify-center active:scale-[0.98] transition-transform"
            style={{ backgroundColor: "#26422B" }}
          >
            <span
              className="text-white text-[15px] tracking-[0.08em] uppercase"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
            >
              Nächsten Drop ansehen
            </span>
          </button>
          <button
            onClick={() => navigate("/home")}
            className="w-full h-12 flex items-center justify-center"
          >
            <span
              className="text-[14px] text-[#26422B] underline underline-offset-4"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Zur Startseite
            </span>
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
