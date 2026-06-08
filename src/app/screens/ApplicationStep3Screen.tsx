import { useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { motion } from "motion/react";
import { Check } from "lucide-react";
import { useDemoState } from "../context/DemoStateContext";

export default function ApplicationStep3Screen() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { setDropStatus } = useDemoState();

  useEffect(() => {
    setDropStatus("waiting");
  }, []);

  return (
    <motion.div
      className="absolute inset-0 bg-white flex flex-col items-center justify-center px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Animated tick */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 260, damping: 20 }}
        className="w-20 h-20 rounded-full flex items-center justify-center mb-8"
        style={{ backgroundColor: "#26422B" }}
      >
        <Check size={36} color="white" strokeWidth={2} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.4 }}
        className="flex flex-col items-center gap-3 text-center"
      >
        <h1
          className="text-[32px] text-[#26422B]"
          style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}
        >
          Bewerbung eingegangen.
        </h1>
        <p
          className="text-[14px] text-[#8A8674] leading-relaxed max-w-xs"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Deine Bewerbung ist registriert. Die Auslosung findet am Sonntag um 20:30 Uhr statt. Du wirst per Push-Benachrichtigung informiert.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.4 }}
        className="w-full mt-12 flex flex-col gap-3"
      >
        <button
          onClick={() => navigate(`/drop/${id}/waiting`)}
          className="w-full h-14 flex items-center justify-center active:scale-[0.98] transition-transform"
          style={{ backgroundColor: "#26422B" }}
        >
          <span
            className="text-white text-[15px] tracking-[0.08em] uppercase"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
          >
            Bewerbungsstatus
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
            Zurück zur Startseite
          </span>
        </button>
      </motion.div>
    </motion.div>
  );
}
