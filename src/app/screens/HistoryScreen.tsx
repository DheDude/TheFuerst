import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { BackHeader } from "../components/BackHeader";
import { ActiveApplicationCard } from "../components/ActiveApplicationCard";
import { useDemoState } from "../context/DemoStateContext";
import { APPLICATION_HISTORY } from "../data";

export default function HistoryScreen() {
  const navigate = useNavigate();
  const { dropStatus } = useDemoState();
  const hasApplication = dropStatus !== "open";

  return (
    <motion.div
      className="absolute inset-0 bg-[#F8F6EC] flex flex-col overflow-y-auto"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div style={{ backgroundColor: "#26422B" }}>
        <BackHeader title="Drop-Bewerbungen" dark onBack={() => navigate("/profile")} />
      </div>

      {hasApplication && (
        <div className="px-4 pt-5">
          <span
            className="text-[11px] tracking-[0.18em] uppercase text-[#8A8674] block mb-3"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Aktuelle Bewerbung
          </span>
          <ActiveApplicationCard />
        </div>
      )}

      <div className="px-4 py-5 flex flex-col gap-3">
        {hasApplication && (
          <span
            className="text-[11px] tracking-[0.18em] uppercase text-[#8A8674] -mb-1"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Frühere Bewerbungen
          </span>
        )}
        {APPLICATION_HISTORY.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl border border-[#E8E3D6] overflow-hidden"
          >
            <div className="px-4 py-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p
                    className="text-[14px] text-[#26422B]"
                    style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}
                  >
                    {item.drop}
                  </p>
                  <p
                    className="text-[12px] text-[#8A8674] mt-0.5"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {item.location} · {item.slot}
                  </p>
                </div>
                <span
                  className="text-[16px] text-[#26422B]"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  {item.fee} €
                </span>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-[#F8F6EC]">
                <div
                  className="w-1.5 h-1.5 rounded-full"
                  style={{
                    backgroundColor:
                      item.result === "gewonnen" ? "#26422B" : "#8A8674",
                  }}
                />
                <span
                  className="text-[12px]"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 500,
                    color: item.result === "gewonnen" ? "#26422B" : "#8A8674",
                  }}
                >
                  {item.result === "gewonnen" ? "Gewonnen" : "Nicht ausgelost"}
                </span>
                {item.result !== "gewonnen" && (
                  <span
                    className="text-[11px] text-[#8A8674] ml-auto"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Nicht abgebucht
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
