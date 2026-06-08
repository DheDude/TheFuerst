import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Crown } from "lucide-react";
import { BackHeader } from "../components/BackHeader";
import { DropSymbol } from "../components/DropSymbol";
import { COLORS } from "../theme";
import { useDemoState } from "../context/DemoStateContext";
import { drops, slots, ACTIVE_APPLICATION } from "../data";

function getNextDrawTime(): Date {
  const now = new Date();
  const day = now.getDay(); // 0=Sun
  const daysUntilSun = day === 0 ? 0 : 7 - day;
  const sun = new Date(now);
  sun.setDate(now.getDate() + daysUntilSun);
  sun.setHours(20, 30, 0, 0);
  if (sun <= now) sun.setDate(sun.getDate() + 7);
  return sun;
}

function useCountdown(target: Date) {
  const calc = () => {
    const diff = target.getTime() - Date.now();
    if (diff <= 0) return { d: 0, h: 0, m: 0, s: 0 };
    return {
      d: Math.floor(diff / 86400000),
      h: Math.floor((diff % 86400000) / 3600000),
      m: Math.floor((diff % 3600000) / 60000),
      s: Math.floor((diff % 60000) / 1000),
    };
  };
  const [t, setT] = useState(calc);
  useEffect(() => {
    const i = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(i);
  }, []);
  return t;
}

const STATUS_KICKER: Record<string, string> = {
  open: "Noch nicht beworben",
  waiting: "Bewerbung aktiv",
  won: "Slot bestätigt",
  lost: "Nicht ausgelost",
};

const Card = ({ children }: { children: React.ReactNode }) => (
  <div className="bg-white rounded-2xl border border-[#E8E3D6] p-5">{children}</div>
);

const Kicker = ({ children }: { children: React.ReactNode }) => (
  <span
    className="text-[11px] tracking-[0.15em] uppercase text-[#8A8674] block mb-2"
    style={{ fontFamily: "'Inter', sans-serif" }}
  >
    {children}
  </span>
);

const PrimaryButton = ({ label, onClick }: { label: string; onClick: () => void }) => (
  <button
    onClick={onClick}
    className="w-full h-12 flex items-center justify-center active:scale-[0.98] transition-transform"
    style={{ backgroundColor: "#A8854A" }}
  >
    <span
      className="text-white text-[13px] tracking-[0.08em] uppercase"
      style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
    >
      {label}
    </span>
  </button>
);

export default function BewerbungsstatusScreen() {
  const navigate = useNavigate();
  const { dropStatus, setDropStatus, withGuest, tier } = useDemoState();
  const draw = useCountdown(getNextDrawTime());
  const [returnOpen, setReturnOpen] = useState(false);
  const [returned, setReturned] = useState(false);

  const drop = drops.find((d) => d.id === ACTIVE_APPLICATION.dropId) ?? drops[0];
  const slot = slots[ACTIVE_APPLICATION.slotIndex];
  const slotNo = ACTIVE_APPLICATION.slotIndex + 1;
  const persons = tier === "Gold" && withGuest ? 2 : 1;

  const handleReturn = () => {
    setDropStatus("open");
    setReturnOpen(false);
    setReturned(true);
  };

  return (
    <motion.div
      className="absolute inset-0 bg-[#F8F6EC] flex flex-col overflow-y-auto"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25 }}
    >
      {/* Hero */}
      <div
        className="relative flex-none overflow-hidden"
        style={{ backgroundColor: "#26422B", minHeight: 190 }}
      >
        <DropSymbol
          symbol={drop.symbol}
          height={210}
          color={COLORS.onForest}
          opacity={0.12}
          className="absolute top-4 right-1 pointer-events-none"
        />
        <div className="relative">
          <BackHeader dark title="Bewerbungsstatus" onBack={() => navigate(-1)} />
          <div className="px-5 pb-7 pt-1">
            <span
              className="text-[11px] tracking-[0.18em] uppercase mb-1 block"
              style={{ fontFamily: "'Inter', sans-serif", color: "#A8854A", fontWeight: 600 }}
            >
              {STATUS_KICKER[dropStatus]}
            </span>
            <h1
              className="text-[32px] text-white leading-tight"
              style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}
            >
              {drop.subtitle}
            </h1>
            <p
              className="text-[13px] text-white/55 mt-1"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {drop.number} · {drop.location}
              {dropStatus !== "open" && ` · Slot ${slotNo} · ${slot.timeRange}`}
            </p>
          </div>
        </div>
      </div>

      <div className="px-4 py-5 flex flex-col gap-4">
        {dropStatus === "open" && (
          <Card>
            <Kicker>Noch keine Bewerbung</Kicker>
            <p
              className="text-[14px] text-[#26422B] leading-relaxed mb-4"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Du hast dich noch nicht für diesen Drop beworben. Wähle einen Timeslot
              und nimm an der Auslosung teil.
            </p>
            <PrimaryButton label="Jetzt bewerben" onClick={() => navigate(`/drop/${drop.id}`)} />
          </Card>
        )}

        {dropStatus === "waiting" && (
          <>
            <Card>
              <Kicker>Auslosung</Kicker>
              <p
                className="text-[15px] text-[#26422B] mb-4"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
              >
                Sonntag um 20:30 Uhr
              </p>
              <div className="flex gap-5 items-center">
                {[
                  { v: draw.d, l: "Tage" },
                  { v: draw.h, l: "Std" },
                  { v: draw.m, l: "Min" },
                  { v: draw.s, l: "Sek" },
                ].map((b, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <span
                      className="text-[28px] text-[#26422B] tabular-nums"
                      style={{ fontFamily: "'Fraunces', serif" }}
                    >
                      {String(b.v).padStart(2, "0")}
                    </span>
                    <span
                      className="text-[10px] text-[#8A8674] tracking-widest uppercase"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {b.l}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
            <Card>
              <Kicker>Zahlung</Kicker>
              <p
                className="text-[13px] text-[#8A8674] leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Der Slotpreis ist nur vorautorisiert. Abgebucht wird ausschließlich,
                wenn du einen Slot erhältst — bei Nichtgewinn wird nichts abgebucht.
                Du wirst per Push-Benachrichtigung informiert.
              </p>
            </Card>
          </>
        )}

        {dropStatus === "won" && (
          <Card>
            <Kicker>Dein Slot</Kicker>
            <p
              className="text-[15px] text-[#26422B] mb-1"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
            >
              Slot {slotNo} · {slot.timeRange}
            </p>
            <div className="flex items-center gap-1.5 mb-4">
              <Crown size={13} color="#A8854A" strokeWidth={2} />
              <span
                className="text-[13px] text-[#8A8674]"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Bestätigt · {persons} {persons === 1 ? "Person" : "Personen"} autorisiert
              </span>
            </div>
            <PrimaryButton label="Slot öffnen" onClick={() => navigate(`/drop/${drop.id}/won`)} />
            <button
              onClick={() => setReturnOpen(true)}
              className="w-full h-11 mt-2 flex items-center justify-center"
            >
              <span
                className="text-[13px] text-[#8A8674] underline underline-offset-4"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Slot zurückgeben
              </span>
            </button>
          </Card>
        )}

        {dropStatus === "lost" && (
          <Card>
            <Kicker>Warteliste · Position 7</Kicker>
            <p
              className="text-[14px] text-[#26422B] leading-relaxed mb-1"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Du wurdest diesmal nicht ausgelost — du stehst auf der Warteliste.
            </p>
            <p
              className="text-[13px] text-[#8A8674] leading-relaxed mb-4"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Wird ein Platz frei, benachrichtigen wir dich per Push. Bestätige dann
              innerhalb von 30 Minuten, um nachzurücken. Es wurde nichts abgebucht.
            </p>
            <PrimaryButton label="Nächsten Drop ansehen" onClick={() => navigate("/drops")} />
          </Card>
        )}
      </div>

      {/* Slot return — confirm sheet */}
      {returnOpen && (
        <div
          className="absolute inset-0 z-50 flex flex-col justify-end"
          style={{ backgroundColor: "rgba(18,22,16,0.55)" }}
        >
          <div className="bg-white rounded-t-3xl px-6 pt-7 pb-10">
            <h2
              className="text-[22px] text-[#26422B] mb-3"
              style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}
            >
              Slot wirklich zurückgeben?
            </h2>
            <p
              className="text-[13px] text-[#8A8674] leading-relaxed mb-5"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Wenn du deinen Slot zurückgibst, kann jemand anderes nachrücken. Bis
              Donnerstag 23:59 Uhr erhältst du die Slotgebühr zurück, ab Freitag
              verfällt sie. Ohne Rückgabe gilt es als No-Show — beim nächsten Drop
              ist dann nur eine Bewerbung möglich.
            </p>
            <button
              onClick={handleReturn}
              className="w-full h-14 flex items-center justify-center active:scale-[0.98] transition-transform"
              style={{ backgroundColor: "#26422B" }}
            >
              <span
                className="text-white text-[14px] tracking-[0.08em] uppercase"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
              >
                Slot zurückgeben
              </span>
            </button>
            <button
              onClick={() => setReturnOpen(false)}
              className="w-full h-11 mt-2 flex items-center justify-center"
            >
              <span
                className="text-[14px] text-[#26422B] underline underline-offset-4"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Slot behalten
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Returned confirmation */}
      {returned && (
        <div
          className="absolute inset-0 z-50 flex flex-col items-center justify-center px-8 text-center"
          style={{ backgroundColor: "#26422B" }}
        >
          <h1
            className="text-[30px] text-white mb-3"
            style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}
          >
            Slot zurückgegeben
          </h1>
          <p
            className="text-[14px] text-white/60 leading-relaxed mb-10"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Danke, dass du deinen Platz freigegeben hast. Wir benachrichtigen die
            Warteliste.
          </p>
          <button
            onClick={() => navigate("/home")}
            className="h-12 px-6 active:scale-[0.98] transition-transform"
          >
            <span
              className="text-[14px] text-white/80 underline underline-offset-4"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Zur Startseite
            </span>
          </button>
        </div>
      )}
    </motion.div>
  );
}
