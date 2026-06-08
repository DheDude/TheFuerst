// TODO: API integration — replace with real payment backend (pre-authorization)
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { CreditCard } from "lucide-react";
import { BackHeader } from "../components/BackHeader";

// Pre-authorization model: a slot price is only authorized; it is captured
// only on a confirmed slot, otherwise released (nothing is charged).
const transactions = [
  { id: "1", label: "Drop 014 · Velvet Hour — Slot 2", date: "08.06.2026", amount: 5, state: "captured" },
  { id: "2", label: "Drop 013 · Noir Virelle", date: "24.05.2026", amount: 20, state: "released" },
  { id: "3", label: "Drop 012 · Dust Form", date: "10.05.2026", amount: 5, state: "released" },
];

const STATE_LABEL: Record<string, string> = {
  captured: "Abgebucht",
  released: "Freigegeben · nicht abgebucht",
  authorized: "Vorautorisiert",
};

export default function WalletScreen() {
  const navigate = useNavigate();

  return (
    <motion.div
      className="absolute inset-0 bg-[#F8F6EC] flex flex-col overflow-y-auto"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div style={{ backgroundColor: "#26422B" }}>
        <BackHeader title="Zahlungen" dark onBack={() => navigate("/profile")} />
      </div>

      {/* Payment method */}
      <div className="px-4 mt-5">
        <span
          className="text-[11px] tracking-[0.18em] uppercase text-[#8A8674] block mb-3"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Zahlungsmittel
        </span>
        <div className="bg-white rounded-2xl border border-[#E8E3D6] px-4 py-4 flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-none"
            style={{ backgroundColor: "#F8F6EC" }}
          >
            <CreditCard size={18} color="#26422B" strokeWidth={1.5} />
          </div>
          <div className="flex-1">
            <p
              className="text-[14px] text-[#26422B]"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
            >
              Kreditkarte ···· 4242
            </p>
            <p
              className="text-[12px] text-[#8A8674]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Standard-Zahlungsmittel
            </p>
          </div>
        </div>
        <p
          className="text-[12px] text-[#8A8674] mt-3 leading-relaxed"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Slotpreise werden bei der Bewerbung nur vorautorisiert. Abgebucht wird
          nur, wenn du einen Slot erhältst. Bei Nichtgewinn wird nichts abgebucht.
        </p>
      </div>

      {/* History */}
      <div className="px-4 mt-6 pb-8">
        <span
          className="text-[11px] tracking-[0.18em] uppercase text-[#8A8674] block mb-3"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Belege
        </span>
        <div className="bg-white rounded-2xl border border-[#E8E3D6] overflow-hidden">
          {transactions.map((tx, index) => (
            <div
              key={tx.id}
              className={`flex items-center justify-between px-4 py-4 ${
                index > 0 ? "border-t border-[#F8F6EC]" : ""
              }`}
            >
              <div className="flex-1 pr-3">
                <p
                  className="text-[13px] text-[#26422B]"
                  style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
                >
                  {tx.label}
                </p>
                <p
                  className="text-[11px] text-[#8A8674] mt-0.5"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {tx.date} · {STATE_LABEL[tx.state]}
                </p>
              </div>
              <span
                className="text-[16px]"
                style={{
                  fontFamily: "'Fraunces', serif",
                  color: tx.state === "captured" ? "#26422B" : "#8A8674",
                  fontWeight: 400,
                }}
              >
                {tx.state === "captured" ? `${tx.amount} €` : "0 €"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
