import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { motion } from "motion/react";
import { BackHeader } from "../components/BackHeader";
import { ExplainOverlay, type ExplainStep } from "../components/ExplainOverlay";
import { useDemoState } from "../context/DemoStateContext";
import { slots, drops, priceForTier } from "../data";

const TIER_DISCOUNT: Record<string, string> = { Silber: "−50 %", Gold: "−75 %" };

const APPLY_STEPS: ExplainStep[] = [
  {
    kicker: "Bewerbung",
    title: "So funktioniert die Bewerbung",
    body: "Du wählst einen oder mehrere Timeslots aus. Nach Bewerbungsschluss werden die Plätze ausgelost. Je nach Status kannst du mehrere Bewerbungen gleichzeitig abgeben.",
  },
  {
    kicker: "Zahlung",
    title: "Du zahlst nur bei Zuteilung",
    body: "Der Slotpreis wird bei der Bewerbung nur vorautorisiert. Wenn du keinen Slot erhältst, wird nichts abgebucht.",
  },
  {
    kicker: "Silber & Gold",
    title: "Vorteile für Member",
    body: "Silber- und Gold-Member können sich auf exklusive Plätze bewerben, erhalten Rabatt auf Slotpreise und haben mehrere Bewerbungen gleichzeitig.",
  },
  {
    kicker: "Fair bleiben",
    title: "Gib deinen Slot zurück, wenn nötig",
    body: "So kann jemand anderes nachrücken. Wenn du ohne Rückgabe nicht erscheinst, kannst du beim nächsten Drop nur eine Bewerbung abgeben.",
  },
];

const APPLY_SEEN_KEY = "thefuerst_apply_guide_seen";

function ProgressBar({ step }: { step: number }) {
  return (
    <div className="flex gap-1 px-5 pb-4 pt-1">
      {[1, 2, 3].map((s) => (
        <div
          key={s}
          className="h-0.5 flex-1 transition-colors"
          style={{ backgroundColor: s <= step ? "#26422B" : "#E8E3D6" }}
        />
      ))}
    </div>
  );
}

export default function ApplicationStep1Screen() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { selectedSlot, setSelectedSlot, withGuest, setWithGuest, tier } = useDemoState();
  const drop = drops.find((d) => d.id === id) ?? drops[0];
  const activeSlot = selectedSlot ?? slots[1];
  const isGold = tier === "Gold";
  const [guideOpen, setGuideOpen] = useState(() => {
    try {
      return !localStorage.getItem(APPLY_SEEN_KEY);
    } catch {
      return false;
    }
  });
  const closeGuide = () => {
    try {
      localStorage.setItem(APPLY_SEEN_KEY, "1");
    } catch {}
    setGuideOpen(false);
  };

  return (
    <motion.div
      className="absolute inset-0 bg-white flex flex-col overflow-y-auto"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25 }}
    >
      <BackHeader title="Bewerbung" onBack={() => navigate(`/drop/${id}`)} />
      <ProgressBar step={1} />

      <div className="flex-1 px-5 pt-2 pb-6 flex flex-col gap-6">
        <div>
          <span
            className="text-[11px] tracking-[0.18em] uppercase text-[#8A8674] block mb-1"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Schritt 1 von 3
          </span>
          <h1
            className="text-[28px] text-[#26422B]"
            style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}
          >
            Zeitfenster bestätigen
          </h1>
        </div>

        {/* Drop info */}
        <div className="bg-[#F8F6EC] rounded-2xl p-4">
          <span
            className="text-[11px] tracking-[0.15em] uppercase text-[#8A8674] block mb-2"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Drop
          </span>
          <p
            className="text-[16px] text-[#26422B] mb-0.5"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            {drop.number} – {drop.subtitle}
          </p>
          <p
            className="text-[13px] text-[#8A8674]"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {drop.location} · {drop.address} · {drop.date}
          </p>
        </div>

        {/* Slot selection */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <span
              className="text-[11px] tracking-[0.15em] uppercase text-[#8A8674]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Gewähltes Zeitfenster
            </span>
            {tier !== "Bronze" && (
              <span
                className="text-[11px]"
                style={{ fontFamily: "'Inter', sans-serif", color: "#A8854A", fontWeight: 600 }}
              >
                {tier}: {TIER_DISCOUNT[tier]} auf Slotpreise
              </span>
            )}
          </div>
          <div className="flex flex-col gap-2">
            {slots.map((slot) => {
              const isSelected = activeSlot.id === slot.id;
              const tierPrice = priceForTier(slot, tier);
              const discounted = tier !== "Bronze" && tierPrice < slot.price;
              return (
                <button
                  key={slot.id}
                  onClick={() => setSelectedSlot(slot)}
                  className="w-full flex items-center justify-between p-4 rounded-xl border transition-all active:scale-[0.98]"
                  style={{
                    backgroundColor: isSelected ? "#26422B" : "white",
                    borderColor: isSelected ? "#26422B" : "#E8E3D6",
                  }}
                >
                  <span
                    className="text-[14px]"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 500,
                      color: isSelected ? "white" : "#26422B",
                    }}
                  >
                    {slot.label}
                  </span>
                  <span className="flex flex-col items-end">
                    {discounted && (
                      <span
                        className="text-[11px] line-through"
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          color: isSelected ? "rgba(255,255,255,0.45)" : "#8A8674",
                        }}
                      >
                        {slot.price} €
                      </span>
                    )}
                    <span
                      className="text-[16px]"
                      style={{
                        fontFamily: "'Fraunces', serif",
                        color: isSelected ? "#A8854A" : "#26422B",
                      }}
                    >
                      {tierPrice === 0 ? "kostenlos" : `${tierPrice} €`}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Guest toggle — Gold perk */}
        <div className="py-4 border-t border-[#E8E3D6]">
          <div className="flex items-center justify-between">
            <div>
              <p
                className="text-[14px] text-[#26422B]"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
              >
                Begleitperson mitnehmen
              </p>
              <p
                className="text-[12px] text-[#8A8674] mt-0.5"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {isGold ? "+1 kostet 1.500 Kronen" : "Gold-Vorteil"}
              </p>
            </div>
            <button
              onClick={() => isGold && setWithGuest(!withGuest)}
              disabled={!isGold}
              className="relative w-12 h-6 rounded-full transition-colors disabled:opacity-50"
              style={{ backgroundColor: isGold && withGuest ? "#26422B" : "#E8E3D6" }}
            >
              <div
                className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform"
                style={{ transform: isGold && withGuest ? "translateX(26px)" : "translateX(2px)" }}
              />
            </button>
          </div>

          {!isGold ? (
            <p
              className="text-[12px] text-[#8A8674] mt-2"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Gold-Member können bei Drops eine Begleitperson anfragen.
            </p>
          ) : withGuest ? (
            <div className="bg-[#F8F6EC] rounded-xl p-3 mt-3">
              <p
                className="text-[12px] text-[#8A8674]"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                1.500 Kronen werden reserviert und nur abgezogen, wenn deine
                Begleitperson bestätigt wird. Begleitpersonen sind limitiert und
                werden erst nach der Auslosung bestätigt.
              </p>
            </div>
          ) : (
            <p
              className="text-[12px] text-[#8A8674] mt-2"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              +1 wird erst nach der Auslosung bestätigt.
            </p>
          )}
        </div>
      </div>

      <div className="flex-none px-5 pb-10 pt-2">
        <button
          onClick={() => navigate(`/drop/${id}/apply/2`)}
          className="w-full h-14 flex items-center justify-center active:scale-[0.98] transition-transform"
          style={{ backgroundColor: "#26422B" }}
        >
          <span
            className="text-white text-[15px] tracking-[0.08em] uppercase"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
          >
            Weiter zur Zahlung
          </span>
        </button>
      </div>

      {guideOpen && <ExplainOverlay steps={APPLY_STEPS} onClose={closeGuide} />}
    </motion.div>
  );
}
