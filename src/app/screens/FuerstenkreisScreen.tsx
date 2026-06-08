import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Info, Crown, BadgePercent, Ticket, Eye, UserPlus, Layers, CalendarDays, ChevronRight } from "lucide-react";
import { BackHeader } from "../components/BackHeader";
import { ExplainOverlay, type ExplainStep } from "../components/ExplainOverlay";
import { TierMark } from "../components/TierMark";
import { SektIcon } from "../components/SektIcon";
import { useDemoState } from "../context/DemoStateContext";
import { TIER_DEMO, SP_PER_DROP_VISIT, SP_PER_WEEKDAY_VISIT, type Tier } from "../data";

const NEXT_TIER: Record<Tier, Tier | null> = {
  Bronze: "Silber",
  Silber: "Gold",
  Gold: null,
};

// Three tier blooms ascending in size, connected by a line, with the current
// tier highlighted by a swelling ring ("Du bist hier").
function StatusLadder() {
  const { tier } = useDemoState();
  const tiers: Tier[] = ["Bronze", "Silber", "Gold"];
  const sizes: Record<Tier, number> = { Bronze: 30, Silber: 38, Gold: 46 };
  return (
    <div>
      <div className="relative flex items-center justify-between px-3" style={{ height: 64 }}>
        <div
          className="absolute left-9 right-9 top-1/2 -translate-y-1/2"
          style={{ height: 2, backgroundColor: "#E8E3D6" }}
        />
        {tiers.map((t) => {
          const current = t === tier;
          const s = sizes[t];
          return (
            <div
              key={t}
              className="relative flex items-center justify-center"
              style={{ width: 56, zIndex: 1, backgroundColor: "#F8F6EC" }}
            >
              {current && (
                <motion.span
                  className="absolute rounded-full"
                  style={{ width: s + 14, height: s + 14, border: "2px solid #A8854A" }}
                  animate={{ scale: [1, 1.18, 1], opacity: [0.7, 0.2, 0.7] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                />
              )}
              <TierMark tier={t} size={s} />
            </div>
          );
        })}
      </div>
      <div className="flex justify-between px-3 mt-2">
        {tiers.map((t) => {
          const current = t === tier;
          return (
            <div key={t} className="flex flex-col items-center" style={{ width: 56 }}>
              <span
                className="text-[12px]"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: current ? 600 : 500,
                  color: current ? "#26422B" : "#8A8674",
                }}
              >
                {t}
              </span>
              {current && (
                <span
                  className="text-[9px] tracking-[0.1em] uppercase mt-0.5"
                  style={{ fontFamily: "'Inter', sans-serif", color: "#A8854A", fontWeight: 600 }}
                >
                  Du bist hier
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Icon row list (perks / Kronen uses) in the onboarding style.
function IconRows({ items }: { items: { icon: React.ReactNode; label: string; sub?: string }[] }) {
  return (
    <div className="flex flex-col gap-3">
      {items.map((it) => (
        <div key={it.label} className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center flex-none"
            style={{ backgroundColor: "rgba(168,133,74,0.12)" }}
          >
            {it.icon}
          </div>
          <div>
            <p
              className="text-[14px] text-[#26422B]"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
            >
              {it.label}
            </p>
            {it.sub && (
              <p className="text-[12px] text-[#8A8674]" style={{ fontFamily: "'Inter', sans-serif" }}>
                {it.sub}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

const G = "#A8854A";

function MemberPerks() {
  return (
    <IconRows
      items={[
        { icon: <BadgePercent size={18} color={G} strokeWidth={1.8} />, label: "Rabatt auf Slotpreise", sub: "Silber 50 % · Gold 75 %" },
        { icon: <Ticket size={18} color={G} strokeWidth={1.8} />, label: "Exklusives Verlosungs-Kontingent", sub: "ab Silber" },
        { icon: <Eye size={18} color={G} strokeWidth={1.8} />, label: "Drop-Vorschau", sub: "ab Silber" },
        { icon: <UserPlus size={18} color={G} strokeWidth={1.8} />, label: "Drop-Begleitperson", sub: "Gold" },
      ]}
    />
  );
}

function KronenUses() {
  return (
    <IconRows
      items={[
        { icon: <SektIcon size={20} color={G} />, label: "Glas Sekt", sub: "nur an Drop-Tagen" },
        { icon: <UserPlus size={18} color={G} strokeWidth={1.8} />, label: "+1 Person für Gold-Member" },
        { icon: <BadgePercent size={18} color={G} strokeWidth={1.8} />, label: "Rabatt-Aktionen" },
      ]}
    />
  );
}

const FK_STEPS: ExplainStep[] = [
  {
    kicker: "Statuspunkte",
    title: "Statuspunkte bestimmen deinen Rang",
    body: "Mit qualifizierten Besuchen sammelst du Statuspunkte — z. B. +100 für einen Drop-Besuch, +40 für einen Wochentagsbesuch.",
    visual: <StatusLadder />,
  },
  {
    kicker: "Kronen",
    title: "Kronen sind deine Einlösepunkte",
    body: "Mit Einkäufen sammelst du Kronen. Du setzt sie für Vorteile und Extras ein.",
    icon: <Crown size={26} color={G} strokeWidth={2} />,
    visual: <KronenUses />,
  },
  {
    kicker: "Silber & Gold",
    title: "Mehr Status, mehr Vorteile",
    visual: <MemberPerks />,
  },
  {
    kicker: "Aktiv bleiben",
    title: "Dein Status lebt durch Besuche",
    body: "Statuspunkte verfallen nach 90 Tagen Inaktivität schrittweise. Kronen verfallen nach 6 Monaten Inaktivität schrittweise.",
  },
];

const FK_SEEN_KEY = "thefuerst_fuerstenkreis_seen";

function ProgressRing({ progress, tier, points, nextAt }: { progress: number; tier: Tier; points: number; nextAt: number | null }) {
  const r = 66;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - progress);
  return (
    <div className="relative" style={{ width: 160, height: 160 }}>
      <svg width={160} height={160} viewBox="0 0 160 160" style={{ transform: "rotate(-90deg)" }}>
        <circle cx={80} cy={80} r={r} fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth={10} />
        <circle
          cx={80}
          cy={80}
          r={r}
          fill="none"
          stroke="#A8854A"
          strokeWidth={10}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-0.5">
        <TierMark tier={tier} size={30} />
        <span className="text-[19px] text-white" style={{ fontFamily: "'Fraunces', serif" }}>
          {tier}
        </span>
        <span className="text-[11px] text-white/55" style={{ fontFamily: "'Inter', sans-serif" }}>
          {nextAt ? `${points} / ${nextAt} SP` : `${points} SP`}
        </span>
      </div>
    </div>
  );
}

export default function FuerstenkreisScreen() {
  const navigate = useNavigate();
  const { tier } = useDemoState();
  const [guideOpen, setGuideOpen] = useState(() => {
    try {
      return !localStorage.getItem(FK_SEEN_KEY);
    } catch {
      return false;
    }
  });
  const closeGuide = () => {
    try {
      localStorage.setItem(FK_SEEN_KEY, "1");
    } catch {}
    setGuideOpen(false);
  };

  const td = TIER_DEMO[tier];
  const progress = td.nextAt ? Math.min(td.statusPoints / td.nextAt, 1) : 1;
  const nextTier = NEXT_TIER[tier];
  const remaining = td.nextAt ? td.nextAt - td.statusPoints : 0;
  const dropsToNext = Math.ceil(remaining / SP_PER_DROP_VISIT);
  const weekdaysToNext = Math.ceil(remaining / SP_PER_WEEKDAY_VISIT);

  return (
    <motion.div
      className="absolute inset-0 bg-[#F8F6EC] overflow-hidden"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25 }}
    >
      {/* Scrollable page content */}
      <div className="absolute inset-0 overflow-y-auto flex flex-col">
        {/* Hero */}
        <div style={{ backgroundColor: "#26422B" }}>
          <div className="flex items-center justify-between pr-4">
            <BackHeader title="Fürstenkreis" dark onBack={() => navigate("/profile")} />
            <button
              onClick={() => setGuideOpen(true)}
              className="w-9 h-9 flex items-center justify-center active:scale-95 transition-transform"
              aria-label="Erklärung"
            >
              <Info size={18} color="rgba(255,255,255,0.6)" />
            </button>
          </div>

          <div className="flex flex-col items-center px-5 pb-8 pt-1">
            <ProgressRing progress={progress} tier={tier} points={td.statusPoints} nextAt={td.nextAt} />
            <p className="text-[13px] text-white/60 mt-4" style={{ fontFamily: "'Inter', sans-serif" }}>
              {td.nextAt
                ? `Noch ${td.nextAt - td.statusPoints} Statuspunkte bis ${nextTier}`
                : "Höchste Stufe erreicht"}
            </p>
          </div>
        </div>

        {/* Kronen → Vorteilsübersicht */}
        <div className="mx-4 -mt-5 mb-5">
          <button
            onClick={() => navigate("/profile/fuerstenkreis/vorteile")}
            className="w-full bg-white rounded-2xl border border-[#E8E3D6] px-5 py-4 text-left active:scale-[0.99] transition-transform"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-none" style={{ backgroundColor: "#F8F6EC" }}>
                  <Crown size={18} color="#A8854A" strokeWidth={2} />
                </div>
                <span className="text-[13px] text-[#8A8674]" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Einlösbare Kronen
                </span>
              </div>
              <span className="text-[22px] text-[#26422B]" style={{ fontFamily: "'Fraunces', serif" }}>
                {td.kronen}
              </span>
            </div>
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#F8F6EC]">
              <span className="text-[12px]" style={{ fontFamily: "'Inter', sans-serif", color: "#A8854A", fontWeight: 600 }}>
                Klick hier für deine Vorteilsübersicht
              </span>
              <ChevronRight size={16} color="#A8854A" />
            </div>
          </button>
        </div>

        {/* Level up */}
        <div className="px-4 mb-5">
          <span className="text-[11px] tracking-[0.18em] uppercase text-[#8A8674] block mb-3" style={{ fontFamily: "'Inter', sans-serif" }}>
            So levelst du auf
          </span>
          {nextTier ? (
            <div className="bg-white rounded-2xl border border-[#E8E3D6] p-5">
              <p className="text-[15px] text-[#26422B]" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>
                Für {nextTier}-Status
              </p>
              <p className="text-[13px] text-[#8A8674] mt-0.5 mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>
                Noch {remaining} Statuspunkte — zum Beispiel:
              </p>
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-none" style={{ backgroundColor: "#F8F6EC" }}>
                    <Layers size={17} color="#A8854A" strokeWidth={1.8} />
                  </div>
                  <span className="text-[14px] text-[#26422B]" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>
                    {dropsToNext} Drop-Besuche
                  </span>
                </div>
                <span className="text-[11px] text-[#8A8674] pl-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                  oder
                </span>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-none" style={{ backgroundColor: "#F8F6EC" }}>
                    <CalendarDays size={17} color="#A8854A" strokeWidth={1.8} />
                  </div>
                  <span className="text-[14px] text-[#26422B]" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>
                    {weekdaysToNext} Wochentagsbesuche (ab 30 €)
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-[#E8E3D6] p-5">
              <p className="text-[15px] text-[#26422B]" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>
                Gold-Status erreicht
              </p>
              <p className="text-[13px] text-[#8A8674] mt-0.5" style={{ fontFamily: "'Inter', sans-serif" }}>
                Du genießt alle Vorteile. Bleib aktiv, um deinen Status zu halten.
              </p>
            </div>
          )}
        </div>

        {/* Rules */}
        <div className="px-5 pb-8">
          <p className="text-[12px] text-[#8A8674] leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
            Statuspunkte verfallen nach 90 Tagen Inaktivität schrittweise. Kronen
            verfallen nach 6 Monaten Inaktivität schrittweise.
          </p>
        </div>
      </div>

      {guideOpen && <ExplainOverlay steps={FK_STEPS} onClose={closeGuide} />}
    </motion.div>
  );
}
