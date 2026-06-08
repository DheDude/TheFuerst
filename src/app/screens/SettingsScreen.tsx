import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { ChevronRight, Play } from "lucide-react";
import { BackHeader } from "../components/BackHeader";
import { TierMark } from "../components/TierMark";
import { useDemoState } from "../context/DemoStateContext";
import type { DropStatus } from "../context/DemoStateContext";
import { TIER_ORDER } from "../data";

const Toggle = ({
  value,
  onChange,
}: {
  value: boolean;
  onChange: (v: boolean) => void;
}) => (
  <button
    onClick={() => onChange(!value)}
    className="relative w-11 h-6 rounded-full transition-colors"
    style={{ backgroundColor: value ? "#26422B" : "#E8E3D6" }}
  >
    <div
      className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform"
      style={{ transform: value ? "translateX(23px)" : "translateX(2px)" }}
    />
  </button>
);

const SettingRow = ({
  label,
  sublabel,
  children,
  border = true,
}: {
  label: string;
  sublabel?: string;
  children?: React.ReactNode;
  border?: boolean;
}) => (
  <div
    className={`flex items-center justify-between px-4 py-4 ${border ? "border-t border-[#F8F6EC]" : ""}`}
  >
    <div>
      <p
        className="text-[14px] text-[#26422B]"
        style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
      >
        {label}
      </p>
      {sublabel && (
        <p
          className="text-[11px] text-[#8A8674] mt-0.5"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {sublabel}
        </p>
      )}
    </div>
    {children}
  </div>
);

const StatusButton = ({
  label,
  status,
  current,
  onClick,
}: {
  label: string;
  status: DropStatus;
  current: DropStatus;
  onClick: () => void;
}) => (
  <button
    onClick={onClick}
    className="flex-1 py-2.5 rounded-lg text-[12px] transition-colors active:scale-[0.98]"
    style={{
      fontFamily: "'Inter', sans-serif",
      fontWeight: 500,
      backgroundColor: current === status ? "#26422B" : "white",
      color: current === status ? "white" : "#26422B",
      border: `1px solid ${current === status ? "#26422B" : "#E8E3D6"}`,
    }}
  >
    {label}
  </button>
);

export default function SettingsScreen() {
  const navigate = useNavigate();
  const { dropStatus, setDropStatus, tier, setTier } = useDemoState();

  const handleReset = () => {
    try {
      localStorage.clear();
    } catch {}
    setDropStatus("open");
    navigate("/onboarding");
  };

  const [pushDrops, setPushDrops] = useState(true);
  const [pushResults, setPushResults] = useState(true);
  const [pushRestocks, setPushRestocks] = useState(false);

  // Brand preferences live on their own subpage (/profile/marken); show the count here.
  const brandCount = (() => {
    try {
      const raw = localStorage.getItem("thefuerst_interests");
      if (raw) return ((JSON.parse(raw).brands as string[]) ?? []).length;
    } catch {}
    return 0;
  })();

  return (
    <motion.div
      className="absolute inset-0 bg-[#F8F6EC] flex flex-col overflow-y-auto"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div style={{ backgroundColor: "#26422B" }}>
        <BackHeader title="Einstellungen" dark onBack={() => navigate("/profile")} />
      </div>

      <div className="px-4 py-5 flex flex-col gap-4">
        {/* Push notifications */}
        <div className="bg-white rounded-2xl border border-[#E8E3D6] overflow-hidden">
          <div className="px-4 py-3">
            <span
              className="text-[11px] tracking-[0.15em] uppercase text-[#8A8674]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Push-Benachrichtigungen
            </span>
          </div>
          <SettingRow label="Drop-Erinnerungen" sublabel="Reminder vor Bewerbungsstart">
            <Toggle value={pushDrops} onChange={setPushDrops} />
          </SettingRow>
          <SettingRow label="Auslosungsergebnisse" sublabel="Sofort nach der Ziehung">
            <Toggle value={pushResults} onChange={setPushResults} />
          </SettingRow>
          <SettingRow label="Neue Drops & Restocks" sublabel="Ankündigungen und Previews">
            <Toggle value={pushRestocks} onChange={setPushRestocks} />
          </SettingRow>
        </div>

        {/* Brand preferences → subpage */}
        <button
          onClick={() => navigate("/profile/marken")}
          className="bg-white rounded-2xl border border-[#E8E3D6] w-full flex items-center gap-4 px-4 py-4 active:bg-[#F8F6EC] transition-colors text-left"
        >
          <div className="flex-1">
            <p
              className="text-[14px] text-[#26422B]"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
            >
              Markenpräferenzen
            </p>
            <p
              className="text-[12px] text-[#8A8674] mt-0.5"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {brandCount > 0
                ? `${brandCount} ${brandCount === 1 ? "Marke" : "Marken"} ausgewählt`
                : "Für personalisierte Benachrichtigungen"}
            </p>
          </div>
          <ChevronRight size={16} color="#8A8674" />
        </button>

        {/* App info */}
        <div className="bg-white rounded-2xl border border-[#E8E3D6] overflow-hidden">
          <div className="px-4 py-3">
            <span
              className="text-[11px] tracking-[0.15em] uppercase text-[#8A8674]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              App
            </span>
          </div>
          <SettingRow label="Sprache" sublabel="Deutsch" />
          <SettingRow label="Version" sublabel="1.0.0 (Prototyp)" />
          <SettingRow label="Datenschutzerklärung" />
          <SettingRow label="Nutzungsbedingungen" />
        </div>

        {/* Simulation · Events */}
        <div className="bg-white rounded-2xl border border-[#E8E3D6] overflow-hidden">
          <div className="px-4 py-3">
            <span
              className="text-[11px] tracking-[0.15em] uppercase text-[#8A8674]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Simulation · Events
            </span>
          </div>
          <button
            onClick={() => navigate("/event/drop-feedback")}
            className="w-full flex items-center gap-4 px-4 py-4 border-t border-[#F8F6EC] active:bg-[#F8F6EC] transition-colors text-left"
          >
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center flex-none"
              style={{ backgroundColor: "#F8F6EC" }}
            >
              <Play size={16} color="#26422B" strokeWidth={1.5} />
            </div>
            <div className="flex-1">
              <p
                className="text-[14px] text-[#26422B]"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
              >
                Nach Drop
              </p>
              <p
                className="text-[12px] text-[#8A8674] mt-0.5"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Customer-Feedback-Bogen anzeigen
              </p>
            </div>
            <ChevronRight size={16} color="#8A8674" />
          </button>
        </div>

        {/* Demo control */}
        <div
          className="rounded-2xl overflow-hidden border-2"
          style={{ borderColor: "#E8E3D6", borderStyle: "dashed" }}
        >
          <div className="px-4 py-3 bg-white/60">
            <span
              className="text-[11px] tracking-[0.15em] uppercase text-[#8A8674]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Prototyp-Steuerung
            </span>
          </div>
          <div className="px-4 pb-4 pt-3 bg-white/60">
            <p
              className="text-[12px] text-[#8A8674] mb-3"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Demo-Zustand der Bewerbung manuell setzen:
            </p>
            <div className="grid grid-cols-2 gap-2">
              <StatusButton
                label="Offen"
                status="open"
                current={dropStatus}
                onClick={() => setDropStatus("open")}
              />
              <StatusButton
                label="Wartend"
                status="waiting"
                current={dropStatus}
                onClick={() => setDropStatus("waiting")}
              />
              <StatusButton
                label="Gewonnen"
                status="won"
                current={dropStatus}
                onClick={() => setDropStatus("won")}
              />
              <StatusButton
                label="Verloren"
                status="lost"
                current={dropStatus}
                onClick={() => setDropStatus("lost")}
              />
            </div>
            <p
              className="text-[11px] text-[#8A8674] mt-3 text-center"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Aktuell:{" "}
              <span style={{ color: "#26422B", fontWeight: 600 }}>
                {dropStatus}
              </span>
            </p>

            <p
              className="text-[11px] tracking-[0.15em] uppercase text-[#8A8674] mt-5 mb-2"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Mitglieds-Status (Tier)
            </p>
            <div className="grid grid-cols-3 gap-2">
              {TIER_ORDER.map((t) => (
                <button
                  key={t}
                  onClick={() => setTier(t)}
                  className="py-2.5 rounded-lg text-[12px] flex flex-col items-center gap-1 transition-colors active:scale-[0.98]"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 500,
                    backgroundColor: tier === t ? "#26422B" : "white",
                    color: tier === t ? "white" : "#26422B",
                    border: `1px solid ${tier === t ? "#26422B" : "#E8E3D6"}`,
                  }}
                >
                  <TierMark tier={t} size={20} color={tier === t ? "#F4F1E4" : undefined} />
                  {t}
                </button>
              ))}
            </div>

            <button
              onClick={handleReset}
              className="w-full h-11 mt-4 flex items-center justify-center active:scale-[0.98] transition-transform"
              style={{ backgroundColor: "#26422B" }}
            >
              <span
                className="text-white text-[12px] tracking-[0.08em] uppercase"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600 }}
              >
                App zurücksetzen
              </span>
            </button>
            <p
              className="text-[11px] text-[#8A8674] mt-2 text-center"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Setzt den Demo-Zustand zurück und startet beim Onboarding.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
