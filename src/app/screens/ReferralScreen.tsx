import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Gift, Share2, Copy, Check, UserPlus, Layers, BadgePercent } from "lucide-react";
import { BackHeader } from "../components/BackHeader";
import {
  REFERRAL_CODE,
  REFERRAL_REWARDS,
  REFERRAL_FRIENDS,
  referralKronen,
  type ReferralStage,
} from "../data";

const G = "#A8854A";
const REFERRAL_LINK = `https://thefuerst.app/r/${REFERRAL_CODE}`;

const STEPS = [
  { icon: <UserPlus size={18} color={G} strokeWidth={1.8} />, label: "Account erstellt", reward: `+${REFERRAL_REWARDS.signup} Kronen` },
  { icon: <Layers size={18} color={G} strokeWidth={1.8} />, label: "Erste Drop-Bewerbung", reward: `+${REFERRAL_REWARDS.firstApply} Kronen` },
  { icon: <BadgePercent size={18} color={G} strokeWidth={1.8} />, label: "Erster Einkauf ab 30 €", reward: `+${REFERRAL_REWARDS.firstPurchase} Kronen · +${REFERRAL_REWARDS.firstPurchaseSP} Statuspunkte` },
];

// How many of the 3 milestones a stage has reached.
const STAGE_DONE: Record<ReferralStage, number> = {
  invited: 0,
  signup: 1,
  applied: 2,
  purchased: 3,
};
const STAGE_LABEL: Record<ReferralStage, string> = {
  invited: "Eingeladen",
  signup: "Account erstellt",
  applied: "Erste Bewerbung",
  purchased: "Erster Einkauf",
};

export default function ReferralScreen() {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const totalKronen = REFERRAL_FRIENDS.reduce((sum, f) => sum + referralKronen(f.stage), 0);

  const handleShare = async () => {
    try {
      if (navigator.share)
        await navigator.share({
          title: "The Fürst",
          text: `Komm in den Fürstenkreis — mit meinem Code ${REFERRAL_CODE} startest du mit Vorteilen.`,
          url: REFERRAL_LINK,
        });
    } catch {
      /* dismissed */
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(REFERRAL_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <motion.div
      className="absolute inset-0 bg-[#F8F6EC] flex flex-col overflow-y-auto"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25 }}
    >
      {/* Hero */}
      <div style={{ backgroundColor: "#26422B" }}>
        <BackHeader title="Freunde einladen" dark onBack={() => navigate("/profile")} />
        <div className="px-5 pb-7 pt-1 flex flex-col items-center text-center">
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center mb-4"
            style={{ backgroundColor: "rgba(168,133,74,0.22)" }}
          >
            <Gift size={26} color="#F4F1E4" strokeWidth={1.8} />
          </div>
          <h1
            className="text-[26px] text-white leading-tight mb-1"
            style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}
          >
            Lade Freunde ein
          </h1>
          <p className="text-[13px] text-white/60 leading-relaxed mb-5" style={{ fontFamily: "'Inter', sans-serif" }}>
            Für jede Person, die über deinen Code startet, sammelst du Kronen.
          </p>

          {/* Code */}
          <div
            className="w-full rounded-2xl px-4 py-3 mb-3 flex items-center justify-center"
            style={{ backgroundColor: "rgba(255,255,255,0.08)", border: "1px dashed rgba(255,255,255,0.25)" }}
          >
            <span
              className="text-[22px] tracking-[0.12em] text-white"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              {REFERRAL_CODE}
            </span>
          </div>

          <div className="w-full flex gap-3">
            <button
              onClick={handleShare}
              className="flex-1 h-12 flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
              style={{ backgroundColor: "#A8854A" }}
            >
              <Share2 size={15} color="white" />
              <span className="text-white text-[13px] tracking-[0.06em] uppercase" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600 }}>
                Teilen
              </span>
            </button>
            <button
              onClick={handleCopy}
              className="flex-1 h-12 flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
              style={{ border: "1px solid rgba(255,255,255,0.3)" }}
            >
              {copied ? <Check size={15} color="#F4F1E4" /> : <Copy size={15} color="#F4F1E4" />}
              <span className="text-white/85 text-[13px] tracking-[0.06em]" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>
                {copied ? "Kopiert" : "Code kopieren"}
              </span>
            </button>
          </div>
        </div>
      </div>

      <div className="px-4 py-5 flex flex-col gap-5">
        {/* How it works */}
        <div>
          <span className="text-[11px] tracking-[0.18em] uppercase text-[#8A8674] block mb-3" style={{ fontFamily: "'Inter', sans-serif" }}>
            So funktioniert's
          </span>
          <div className="bg-white rounded-2xl border border-[#E8E3D6] overflow-hidden">
            {STEPS.map((s, i) => (
              <div key={s.label} className={`flex items-center gap-3 px-4 py-3.5 ${i > 0 ? "border-t border-[#F8F6EC]" : ""}`}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-none" style={{ backgroundColor: "rgba(168,133,74,0.12)" }}>
                  {s.icon}
                </div>
                <div className="flex-1">
                  <p className="text-[14px] text-[#26422B]" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>
                    {s.label}
                  </p>
                  <p className="text-[12px]" style={{ fontFamily: "'Inter', sans-serif", color: G, fontWeight: 600 }}>
                    {s.reward}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Invited friends */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] tracking-[0.18em] uppercase text-[#8A8674]" style={{ fontFamily: "'Inter', sans-serif" }}>
              Deine Einladungen
            </span>
            <span className="text-[12px]" style={{ fontFamily: "'Inter', sans-serif", color: G, fontWeight: 600 }}>
              {totalKronen} Kronen verdient
            </span>
          </div>
          <div className="bg-white rounded-2xl border border-[#E8E3D6] overflow-hidden">
            {REFERRAL_FRIENDS.map((f, i) => {
              const done = STAGE_DONE[f.stage];
              const earned = referralKronen(f.stage);
              return (
                <div key={f.id} className={`px-4 py-3.5 ${i > 0 ? "border-t border-[#F8F6EC]" : ""}`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[14px] text-[#26422B]" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>
                      {f.name}
                    </span>
                    <span
                      className="text-[13px]"
                      style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, color: earned > 0 ? G : "#C9C3B2" }}
                    >
                      {earned > 0 ? `+${earned} Kronen` : "ausstehend"}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {[0, 1, 2].map((m) => (
                      <div
                        key={m}
                        className="h-1.5 flex-1 rounded-full"
                        style={{ backgroundColor: m < done ? G : "#E8E3D6" }}
                      />
                    ))}
                  </div>
                  <p className="text-[11px] text-[#8A8674] mt-1.5" style={{ fontFamily: "'Inter', sans-serif" }}>
                    {STAGE_LABEL[f.stage]}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
