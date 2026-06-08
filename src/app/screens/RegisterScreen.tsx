import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { BackHeader } from "../components/BackHeader";

export default function RegisterScreen() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate("/login");
    }, 800);
  };

  return (
    <motion.div
      className="absolute inset-0 bg-white flex flex-col"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
    >
      <BackHeader onBack={() => navigate("/onboarding")} />

      <div className="flex-1 overflow-y-auto px-6 pt-4 pb-12">
        <div className="mb-8">
          <h1
            className="text-[32px] text-[#26422B] leading-tight mb-2"
            style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}
          >
            Registrieren
          </h1>
          <p
            className="text-[14px] text-[#8A8674]"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Kostenlose Mitgliedschaft. Kein Abo.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label
              className="text-[11px] tracking-[0.15em] uppercase text-[#8A8674]"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
            >
              Vorname
            </label>
            <input
              type="text"
              placeholder="Katharina"
              className="h-12 border-b border-[#E8E3D6] bg-transparent text-[#26422B] text-[15px] outline-none placeholder:text-[#E8E3D6] focus:border-[#26422B] transition-colors"
              style={{ fontFamily: "'Inter', sans-serif" }}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              className="text-[11px] tracking-[0.15em] uppercase text-[#8A8674]"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
            >
              Nachname
            </label>
            <input
              type="text"
              placeholder="Lindner"
              className="h-12 border-b border-[#E8E3D6] bg-transparent text-[#26422B] text-[15px] outline-none placeholder:text-[#E8E3D6] focus:border-[#26422B] transition-colors"
              style={{ fontFamily: "'Inter', sans-serif" }}
            />
          </div>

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
              className="h-12 border-b border-[#E8E3D6] bg-transparent text-[#26422B] text-[15px] outline-none placeholder:text-[#E8E3D6] focus:border-[#26422B] transition-colors"
              style={{ fontFamily: "'Inter', sans-serif" }}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              className="text-[11px] tracking-[0.15em] uppercase text-[#8A8674]"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
            >
              Geburtsdatum
            </label>
            <input
              type="date"
              className="h-12 border-b border-[#E8E3D6] bg-transparent text-[#26422B] text-[15px] outline-none focus:border-[#26422B] transition-colors"
              style={{ fontFamily: "'Inter', sans-serif" }}
            />
          </div>

          <div className="flex gap-3 items-start pt-2">
            <input
              type="checkbox"
              id="agb"
              className="mt-1 accent-[#26422B]"
            />
            <label
              htmlFor="agb"
              className="text-[13px] text-[#8A8674] leading-relaxed"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400 }}
            >
              Ich stimme den{" "}
              <span className="text-[#26422B] underline underline-offset-2">
                Nutzungsbedingungen
              </span>{" "}
              und der{" "}
              <span className="text-[#26422B] underline underline-offset-2">
                Datenschutzerklärung
              </span>{" "}
              zu.
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-14 mt-4 rounded-none flex items-center justify-center active:scale-[0.98] transition-transform disabled:opacity-60"
            style={{ backgroundColor: "#26422B" }}
          >
            <span
              className="text-white text-[15px] tracking-[0.08em] uppercase"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
            >
              {loading ? "Wird erstellt..." : "Konto erstellen"}
            </span>
          </button>

          <button
            type="button"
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
        </form>
      </div>
    </motion.div>
  );
}
