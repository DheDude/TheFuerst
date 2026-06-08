import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { MapPin, Wifi, Info } from "lucide-react";
import { Logo, WordMark } from "../components/Logo";
import { QRCode } from "../components/QRCode";
import { ExplainOverlay, type ExplainStep } from "../components/ExplainOverlay";
import { DEMO_USER, STORE } from "../data";

const PURPOSES = ["Einlass", "Kasse", "Vorteile", "Kontoidentifikation"];

const KARTE_STEPS: ExplainStep[] = [
  {
    kicker: "Deine Karte",
    title: "Dein persönlicher QR-Code für alles",
    body: "Der QR-Code identifiziert dein Konto an Einlass und Kasse — es gibt keinen separaten Code pro Drop.",
  },
  {
    kicker: "Fallback",
    title: "NFC-Funktion",
    body: "Falls dein QR-Code nicht gelesen werden kann, aktiviere dein Smartphone über den NFC-Button als NFC-Kundenkarte.",
  },
];

const KARTE_SEEN_KEY = "thefuerst_karte_seen";

export default function PassScreen() {
  const navigate = useNavigate();
  const [nfcOpen, setNfcOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(() => {
    try {
      return !localStorage.getItem(KARTE_SEEN_KEY);
    } catch {
      return false;
    }
  });

  const closeGuide = () => {
    try {
      localStorage.setItem(KARTE_SEEN_KEY, "1");
    } catch {}
    setGuideOpen(false);
  };

  const openMaps = () => {
    const q = encodeURIComponent(`The Fürst, ${STORE.address}, ${STORE.city}`);
    window.open(`https://www.google.com/maps/search/?api=1&query=${q}`, "_blank");
  };

  return (
    <motion.div
      className="min-h-full flex flex-col"
      style={{ backgroundColor: "#26422B" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="px-5 pt-14 pb-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Logo size={28} invert />
          <WordMark dark={false} size="sm" />
        </div>
        <button
          onClick={() => setGuideOpen(true)}
          className="flex items-center gap-1.5 active:scale-95 transition-transform"
        >
          <span
            className="text-[11px] tracking-[0.18em] uppercase text-white/50"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Deine Karte
          </span>
          <Info size={15} color="rgba(255,255,255,0.5)" />
        </button>
      </div>

      {/* Pass card */}
      <div className="flex-1 mx-4 mb-3">
        <div
          className="rounded-2xl overflow-hidden flex flex-col"
          style={{ backgroundColor: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)" }}
        >
          {/* QR area */}
          <div className="flex flex-col items-center py-6 px-6">
            <div className="rounded-xl overflow-hidden mb-4">
              <QRCode size={190} dark="#26422B" light="#FFFFFF" />
            </div>

            <h2
              className="text-[30px] text-white mb-2"
              style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}
            >
              {DEMO_USER.fullName}
            </h2>
            <span
              className="text-[12px] tracking-[0.12em] text-white/70"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Kundennummer {DEMO_USER.customerNumber}
            </span>
          </div>

          {/* Pass footer */}
          <div
            className="px-5 py-4 border-t"
            style={{ borderColor: "rgba(255,255,255,0.12)" }}
          >
            {/* Purposes — static info, single line */}
            <span
              className="text-[10px] tracking-[0.18em] uppercase text-white/45 block mb-1.5"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Gültig für
            </span>
            <p
              className="text-[12px] text-white/75"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
            >
              {PURPOSES.join(" · ")}
            </p>

            {/* Store — tappable, opens maps */}
            <button
              onClick={openMaps}
              className="w-full mt-3 pt-3 border-t flex items-center justify-between active:scale-[0.99] transition-transform"
              style={{ borderColor: "rgba(255,255,255,0.10)" }}
            >
              <div className="flex items-center gap-2">
                <MapPin size={15} color="#A8854A" strokeWidth={2} />
                <span
                  className="text-[13px] text-white/85"
                  style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
                >
                  {STORE.city} · {STORE.address}
                </span>
              </div>
              <span
                className="text-[11px] tracking-[0.08em] uppercase"
                style={{ fontFamily: "'Inter', sans-serif", color: "#A8854A", fontWeight: 600 }}
              >
                In Karten öffnen
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="px-4 pb-4 flex flex-col items-center gap-2">
        <button
          onClick={() => setNfcOpen(true)}
          className="active:scale-[0.98] transition-transform"
        >
          <span
            className="text-[13px] text-white/80 underline underline-offset-4"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
          >
            NFC verwenden
          </span>
        </button>
        <p
          className="text-[11.5px] text-white/30 text-center leading-relaxed"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          QR identifiziert dein Konto · NFC &amp; Kundennummer als Fallback.
        </p>
      </div>

      {/* NFC fullscreen overlay */}
      {nfcOpen && (
        <div
          className="absolute inset-0 z-50 flex flex-col items-center justify-center px-8 text-center"
          style={{ backgroundColor: "#26422B" }}
        >
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center mb-8"
            style={{ backgroundColor: "rgba(255,255,255,0.10)" }}
          >
            <Wifi size={44} color="#F4F1E4" strokeWidth={1.5} className="rotate-90" />
          </div>
          <p
            className="text-[18px] text-white leading-snug mb-2"
            style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}
          >
            Halte dein Smartphone an das
            <br />
            The-Fürst-Lesegerät.
          </p>
          <p
            className="text-[12px] text-white/50 mb-10"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            NFC-Kundenkarte aktiv
          </p>
          <button
            onClick={() => setNfcOpen(false)}
            className="h-11 px-6 active:scale-[0.98] transition-transform"
          >
            <span
              className="text-[14px] text-white/70 underline underline-offset-4"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Abbrechen
            </span>
          </button>
        </div>
      )}

      {/* Explanation overlay (first open + via Info icon) */}
      {guideOpen && <ExplainOverlay steps={KARTE_STEPS} onClose={closeGuide} />}
    </motion.div>
  );
}
