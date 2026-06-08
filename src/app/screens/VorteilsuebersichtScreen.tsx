import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { UserPlus, BadgePercent, Lock } from "lucide-react";
import { BackHeader } from "../components/BackHeader";
import { SektIcon } from "../components/SektIcon";
import { TierMark } from "../components/TierMark";
import { useDemoState } from "../context/DemoStateContext";
import { KRONEN_PRICES, TIER_PERKS, type Tier } from "../data";

const G = "#A8854A";

function priceIcon(id: string) {
  if (id === "sekt") return <SektIcon size={20} color={G} />;
  if (id === "plus1") return <UserPlus size={18} color={G} strokeWidth={1.8} />;
  return <BadgePercent size={18} color={G} strokeWidth={1.8} />;
}

const EXCLUSIVE: Tier[] = ["Silber", "Gold"];

export default function VorteilsuebersichtScreen() {
  const navigate = useNavigate();
  const { tier } = useDemoState();

  // Gold-only items (e.g. +1) are greyed and sorted to the bottom for non-Gold.
  const isLocked = (note?: string) => note === "Gold" && tier !== "Gold";
  const prices = [...KRONEN_PRICES].sort(
    (a, b) => Number(isLocked(a.note)) - Number(isLocked(b.note))
  );

  return (
    <motion.div
      className="absolute inset-0 bg-[#F8F6EC] flex flex-col overflow-y-auto"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div style={{ backgroundColor: "#26422B" }}>
        <BackHeader title="Vorteile & Aktionen" dark onBack={() => navigate("/profile/fuerstenkreis")} />
      </div>

      <div className="px-4 py-5 flex flex-col gap-5">
        {/* Kronen einlösen */}
        <div>
          <span
            className="text-[11px] tracking-[0.18em] uppercase text-[#8A8674] block mb-3"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Kronen einlösen
          </span>
          <div className="bg-white rounded-2xl border border-[#E8E3D6] overflow-hidden">
            {prices.map((p, i) => (
              <div
                key={p.id}
                className={`flex items-center gap-3 px-4 py-3.5 ${i > 0 ? "border-t border-[#F8F6EC]" : ""}`}
                style={isLocked(p.note) ? { opacity: 0.5 } : undefined}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-none" style={{ backgroundColor: "rgba(168,133,74,0.12)" }}>
                  {priceIcon(p.id)}
                </div>
                <div className="flex-1">
                  <p className="text-[14px] text-[#26422B]" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>
                    {p.label}
                  </p>
                  {p.note && (
                    <p className="text-[12px] text-[#8A8674]" style={{ fontFamily: "'Inter', sans-serif" }}>
                      {p.note}
                    </p>
                  )}
                </div>
                <span
                  className="text-[14px]"
                  style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, color: G }}
                >
                  {p.cost} Kronen
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Exclusive Silber & Gold — greyed */}
        <div>
          <span
            className="text-[11px] tracking-[0.18em] uppercase text-[#8A8674] block mb-3"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Exklusiv für Silber &amp; Gold
          </span>
          <div className="bg-white rounded-2xl border border-[#E8E3D6] overflow-hidden opacity-70">
            {EXCLUSIVE.map((t) => (
              <div key={t} className="border-t first:border-t-0 border-[#F8F6EC]">
                <div className="flex items-center gap-2 px-4 pt-3.5 pb-1">
                  <TierMark tier={t} size={18} />
                  <span
                    className="text-[12px] tracking-[0.08em] uppercase"
                    style={{ fontFamily: "'Inter', sans-serif", color: "#8A8674", fontWeight: 600 }}
                  >
                    {t}
                  </span>
                </div>
                {TIER_PERKS[t].map((perk) => (
                  <div key={perk} className="flex items-center gap-3 px-4 py-2.5">
                    <Lock size={14} color="#C9C3B2" strokeWidth={2} />
                    <span className="text-[13px] text-[#8A8674]" style={{ fontFamily: "'Inter', sans-serif" }}>
                      {perk}
                    </span>
                  </div>
                ))}
                <div className="pb-2" />
              </div>
            ))}
          </div>
        </div>

        <p className="text-[12px] text-[#8A8674] leading-relaxed px-1" style={{ fontFamily: "'Inter', sans-serif" }}>
          Kronen sammelst du mit Einkäufen. Silber- und Gold-Vorteile schaltest du
          über Statuspunkte frei.
        </p>
      </div>
    </motion.div>
  );
}
