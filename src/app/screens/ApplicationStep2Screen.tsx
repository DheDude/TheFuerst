import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { motion } from "motion/react";
import { Check } from "lucide-react";
import { BackHeader } from "../components/BackHeader";
import { useDemoState } from "../context/DemoStateContext";
import { drops, slots, priceForTier } from "../data";

type PaymentMethod = "apple" | "google" | "card";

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

export default function ApplicationStep2Screen() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { selectedSlot, withGuest, tier } = useDemoState();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  const [agbChecked, setAgbChecked] = useState(false);
  const [loading, setLoading] = useState(false);

  const drop = drops.find((d) => d.id === id) ?? drops[0];
  const activeSlot = selectedSlot ?? slots[1];
  const price = priceForTier(activeSlot, tier);
  const priceLabel = price === 0 ? "kostenlos" : `${price} €`;
  const guest = tier === "Gold" && withGuest;

  const handleSubmit = () => {
    if (!agbChecked) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate(`/drop/${id}/apply/3`);
    }, 800);
  };

  return (
    <motion.div
      className="absolute inset-0 bg-white flex flex-col overflow-y-auto"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25 }}
    >
      <BackHeader title="Bewerbung" onBack={() => navigate(`/drop/${id}/apply/1`)} />
      <ProgressBar step={2} />

      <div className="flex-1 px-5 pt-2 pb-6 flex flex-col gap-6">
        <div>
          <span
            className="text-[11px] tracking-[0.18em] uppercase text-[#8A8674] block mb-1"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Schritt 2 von 3
          </span>
          <h1
            className="text-[28px] text-[#26422B]"
            style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}
          >
            Zahlung
          </h1>
        </div>

        {/* Order summary */}
        <div className="bg-[#F8F6EC] rounded-2xl p-4 flex flex-col gap-3">
          <span
            className="text-[11px] tracking-[0.15em] uppercase text-[#8A8674]"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Übersicht
          </span>
          <div className="flex justify-between items-center">
            <span
              className="text-[13px] text-[#8A8674]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Drop
            </span>
            <span
              className="text-[13px] text-[#26422B]"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
            >
              {drop.number} – {drop.subtitle}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span
              className="text-[13px] text-[#8A8674]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Ort
            </span>
            <span
              className="text-[13px] text-[#26422B]"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
            >
              {drop.location} · {drop.date}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span
              className="text-[13px] text-[#8A8674]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Zeitfenster
            </span>
            <span
              className="text-[13px] text-[#26422B]"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
            >
              {activeSlot.label}
            </span>
          </div>
          {guest && (
            <div className="flex justify-between items-center">
              <span
                className="text-[13px] text-[#8A8674]"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Begleitung
              </span>
              <span
                className="text-[13px] text-[#26422B]"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
              >
                +1 · 1.500 Kronen
              </span>
            </div>
          )}
          <div className="border-t border-[#E8E3D6] pt-3 flex justify-between items-center">
            <span
              className="text-[14px] text-[#26422B]"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600 }}
            >
              Slotpreis bei Zuteilung
            </span>
            <span
              className="text-[20px] text-[#A8854A]"
              style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}
            >
              {priceLabel}
            </span>
          </div>
          <p
            className="text-[11px] text-[#8A8674] mt-1 leading-relaxed"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Der Betrag wird nur vorautorisiert. Abgebucht wird nur, wenn du einen
            Slot erhältst. Bei Nichtgewinn wird nichts abgebucht.
          </p>
        </div>

        {/* Payment method */}
        <div>
          <span
            className="text-[11px] tracking-[0.15em] uppercase text-[#8A8674] block mb-3"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Zahlungsmittel
          </span>
          <div className="flex flex-col gap-2">
            {(
              [
                { id: "apple", label: "Apple Pay" },
                { id: "google", label: "Google Pay" },
                { id: "card", label: "Kreditkarte / Debitkarte" },
              ] as { id: PaymentMethod; label: string }[]
            ).map((method) => (
              <button
                key={method.id}
                onClick={() => setPaymentMethod(method.id)}
                className="flex items-center justify-between p-4 rounded-xl border transition-all active:scale-[0.98]"
                style={{
                  borderColor: paymentMethod === method.id ? "#26422B" : "#E8E3D6",
                  backgroundColor: paymentMethod === method.id ? "#F8F6EC" : "white",
                }}
              >
                <span
                  className="text-[14px] text-[#26422B]"
                  style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
                >
                  {method.label}
                </span>
                <div
                  className="w-5 h-5 rounded-full border-2 flex items-center justify-center"
                  style={{
                    borderColor: paymentMethod === method.id ? "#26422B" : "#E8E3D6",
                    backgroundColor: paymentMethod === method.id ? "#26422B" : "transparent",
                  }}
                >
                  {paymentMethod === method.id && <Check size={11} color="white" />}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* AGB */}
        <button
          onClick={() => setAgbChecked(!agbChecked)}
          className="flex gap-3 items-start text-left"
        >
          <div
            className="mt-0.5 w-5 h-5 rounded flex-none border-2 flex items-center justify-center transition-colors"
            style={{
              borderColor: agbChecked ? "#26422B" : "#E8E3D6",
              backgroundColor: agbChecked ? "#26422B" : "transparent",
            }}
          >
            {agbChecked && <Check size={12} color="white" />}
          </div>
          <span
            className="text-[13px] text-[#8A8674] leading-relaxed"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400 }}
          >
            Ich habe die{" "}
            <span className="text-[#26422B] underline underline-offset-2">
              Teilnahmebedingungen
            </span>{" "}
            gelesen und stimme ihnen zu. Zahlung nur bei erfolgreicher Zuteilung.
          </span>
        </button>
      </div>

      <div className="flex-none px-5 pb-10 pt-2">
        <button
          onClick={handleSubmit}
          disabled={!agbChecked || loading}
          className="w-full h-14 flex items-center justify-center active:scale-[0.98] transition-transform disabled:opacity-40"
          style={{ backgroundColor: "#A8854A" }}
        >
          <span
            className="text-white text-[14px] tracking-[0.06em] uppercase"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
          >
            {loading ? "Wird verarbeitet..." : `Verbindlich bewerben · ${priceLabel}`}
          </span>
        </button>
      </div>
    </motion.div>
  );
}
