import { useNavigate } from "react-router";
import { ChevronRight } from "lucide-react";
import { useDemoState } from "../context/DemoStateContext";
import { drops, ACTIVE_APPLICATION } from "../data";

const APP_STATUS_LINE: Record<string, string> = {
  waiting: "Auslosung Sonntag 20:30 Uhr",
  won: "Slot bestätigt · 1 Person autorisiert",
  lost: "Nicht ausgelost · Warteliste",
};

// Compact card for the user's active application — links to the central
// Bewerbungsstatus view (/status). Renders nothing when there is no application.
export function ActiveApplicationCard() {
  const navigate = useNavigate();
  const { dropStatus } = useDemoState();

  if (dropStatus === "open") return null;

  const appDrop = drops.find((d) => d.id === ACTIVE_APPLICATION.dropId) ?? drops[0];

  return (
    <button
      onClick={() => navigate("/status")}
      className="w-full text-left bg-white rounded-2xl border border-[#E8E3D6] p-4 active:scale-[0.99] transition-transform flex items-center justify-between"
    >
      <div>
        <span
          className="text-[11px] tracking-[0.16em] uppercase block mb-1"
          style={{ fontFamily: "'Inter', sans-serif", color: "#A8854A", fontWeight: 600 }}
        >
          {dropStatus === "won" ? "Dein Slot" : "Deine aktive Bewerbung"}
        </span>
        <p
          className="text-[16px] text-[#26422B]"
          style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}
        >
          {appDrop.subtitle}
        </p>
        <p
          className="text-[12px] text-[#8A8674] mt-0.5"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {APP_STATUS_LINE[dropStatus]}
        </p>
      </div>
      <ChevronRight size={18} color="#A8854A" />
    </button>
  );
}
