import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Logo, WordMark } from "../components/Logo";

export default function LoginScreen() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate("/interests");
    }, 800);
  };

  return (
    <motion.div
      className="absolute inset-0 flex flex-col"
      style={{ backgroundColor: "#26422B" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Top logo area */}
      <div className="flex flex-col items-center justify-center pt-20 pb-10 gap-4">
        <Logo size={60} invert />
        <WordMark dark={false} size="md" />
      </div>

      {/* Form card */}
      <div className="flex-1 bg-white rounded-t-3xl px-6 pt-10 pb-12 flex flex-col">
        <h2
          className="text-[28px] text-[#26422B] mb-8"
          style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}
        >
          Willkommen zurück.
        </h2>

        <form onSubmit={handleLogin} className="flex flex-col gap-5 flex-1">
          <div className="flex flex-col gap-1.5">
            <label
              className="text-[11px] tracking-[0.15em] uppercase text-[#8A8674]"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
            >
              E-Mail
            </label>
            <input
              type="email"
              placeholder="katharina@example.com"
              defaultValue="katharina@example.com"
              className="h-12 border-b border-[#E8E3D6] bg-transparent text-[#26422B] text-[15px] outline-none placeholder:text-[#E8E3D6] focus:border-[#26422B] transition-colors"
              style={{ fontFamily: "'Inter', sans-serif" }}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              className="text-[11px] tracking-[0.15em] uppercase text-[#8A8674]"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
            >
              Passwort
            </label>
            <input
              type="password"
              placeholder="••••••••"
              defaultValue="password"
              className="h-12 border-b border-[#E8E3D6] bg-transparent text-[#26422B] text-[15px] outline-none placeholder:text-[#E8E3D6] focus:border-[#26422B] transition-colors"
              style={{ fontFamily: "'Inter', sans-serif" }}
            />
          </div>

          <button
            type="button"
            className="text-right text-[13px] text-[#8A8674] underline underline-offset-2"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Passwort vergessen?
          </button>

          <div className="flex-1" />

          <button
            type="submit"
            disabled={loading}
            className="w-full h-14 rounded-none flex items-center justify-center active:scale-[0.98] transition-transform disabled:opacity-60"
            style={{ backgroundColor: "#26422B" }}
          >
            <span
              className="text-white text-[15px] tracking-[0.08em] uppercase"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
            >
              {loading ? "Wird geladen..." : "Anmelden"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate("/register")}
            className="w-full h-12 flex items-center justify-center"
          >
            <span
              className="text-[14px] text-[#26422B] underline underline-offset-4"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400 }}
            >
              Noch kein Konto? Registrieren
            </span>
          </button>
        </form>
      </div>
    </motion.div>
  );
}
