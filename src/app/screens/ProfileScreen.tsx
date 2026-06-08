import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { ChevronRight, Clock, Wallet, Settings, Bell, LogOut, Gift, Flag } from "lucide-react";
import { TierMark } from "../components/TierMark";
import { useDemoState } from "../context/DemoStateContext";
import { DEMO_USER, TIER_DEMO } from "../data";

const APP_SUBLABEL: Record<string, string> = {
  waiting: "Bewerbung aktiv · 3 Einträge",
  won: "Slot bestätigt · 3 Einträge",
  lost: "Nicht ausgelost · 3 Einträge",
  open: "3 Einträge",
};

export default function ProfileScreen() {
  const navigate = useNavigate();
  const { dropStatus, tier } = useDemoState();

  const td = TIER_DEMO[tier];
  const nextTier = tier === "Bronze" ? "Silber" : tier === "Silber" ? "Gold" : null;
  const fuerstenkreisLine = td.nextAt
    ? `Noch ${td.nextAt - td.statusPoints} Statuspunkte bis ${nextTier}`
    : "Gold-Status aktiv";

  const menuItems = [
    {
      icon: Clock,
      label: "Drop-Bewerbungen",
      sublabel: APP_SUBLABEL[dropStatus],
      path: "/profile/history",
    },
    {
      icon: Wallet,
      label: "Zahlungen",
      sublabel: "Zahlungsmittel & Belege",
      path: "/profile/wallet",
    },
    {
      icon: Gift,
      label: "Freunde einladen",
      sublabel: "Code teilen, Kronen sammeln",
      path: "/profile/referral",
    },
    {
      icon: Flag,
      label: "Defekt melden",
      sublabel: "Beschädigte Ware im Store melden",
      path: "/profile/defekt",
    },
    {
      icon: Bell,
      label: "Benachrichtigungen",
      sublabel: "1 ungelesen",
      path: "/notifications",
    },
    {
      icon: Settings,
      label: "Einstellungen",
      sublabel: "App, Sprache, Push",
      path: "/profile/settings",
    },
  ];

  return (
    <motion.div
      className="min-h-full bg-[#F8F6EC]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div
        className="pt-14 pb-8 px-5 flex flex-col items-center"
        style={{ backgroundColor: "#26422B" }}
      >
        {/* Avatar */}
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center mb-4"
          style={{ backgroundColor: "rgba(255,255,255,0.15)" }}
        >
          <span
            className="text-[26px] text-white tracking-wide"
            style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}
          >
            {DEMO_USER.initials}
          </span>
        </div>
        <h1
          className="text-[24px] text-white mb-0.5"
          style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}
        >
          {DEMO_USER.fullName}
        </h1>
        <p
          className="text-[12px] text-white/50"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Mitglied seit {DEMO_USER.memberSince}
        </p>
        <div className="mt-3 flex items-center gap-2">
          <span
            className="h-7 px-3 rounded-full flex items-center text-[12px]"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500, backgroundColor: "rgba(255,255,255,0.14)", color: "#F4F1E4" }}
          >
            {tier}
          </span>
          <span
            className="h-7 px-3 rounded-full flex items-center text-[12px]"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500, backgroundColor: "rgba(255,255,255,0.14)", color: "#F4F1E4" }}
          >
            {td.kronen} Kronen
          </span>
        </div>
      </div>

      {/* Stats */}
      <div className="mx-4 -mt-5 mb-5 bg-white rounded-2xl border border-[#E8E3D6] overflow-hidden">
        <div className="grid grid-cols-3 divide-x divide-[#E8E3D6]">
          {[
            { value: DEMO_USER.dropsVisited, label: "Drops besucht" },
            { value: DEMO_USER.slotsWon, label: "Slots gewonnen" },
            { value: td.kronen, label: "Kronen" },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center py-4 px-2">
              <span
                className="text-[22px] text-[#26422B] mb-0.5"
                style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}
              >
                {stat.value}
              </span>
              <span
                className="text-[10px] text-[#8A8674] text-center leading-tight"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Fürstenkreis */}
      <div className="mx-4 mb-5">
        <button
          onClick={() => navigate("/profile/fuerstenkreis")}
          className="w-full text-left rounded-2xl overflow-hidden active:scale-[0.99] transition-transform"
          style={{ backgroundColor: "#26422B" }}
        >
          <div className="px-5 py-4 flex items-center gap-3">
            <TierMark tier={tier} size={34} />
            <div className="flex-1">
              <span
                className="text-[11px] tracking-[0.18em] uppercase block mb-1"
                style={{ fontFamily: "'Inter', sans-serif", color: "#A8854A", fontWeight: 600 }}
              >
                Fürstenkreis
              </span>
              <p className="text-[17px] text-white" style={{ fontFamily: "'Fraunces', serif" }}>
                {tier} · {td.kronen} Kronen
              </p>
              <p
                className="text-[12px] text-white/55 mt-0.5"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {fuerstenkreisLine}
              </p>
            </div>
            <ChevronRight size={18} color="#A8854A" />
          </div>
        </button>
      </div>

      {/* Menu */}
      <div className="mx-4 mb-4 bg-white rounded-2xl border border-[#E8E3D6] overflow-hidden">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-4 px-4 py-4 active:bg-[#F8F6EC] transition-colors text-left ${
                index > 0 ? "border-t border-[#F8F6EC]" : ""
              }`}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-none"
                style={{ backgroundColor: "#F8F6EC" }}
              >
                <Icon size={18} color="#26422B" strokeWidth={1.5} />
              </div>
              <div className="flex-1">
                <p
                  className="text-[14px] text-[#26422B]"
                  style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
                >
                  {item.label}
                </p>
                <p
                  className="text-[12px] text-[#8A8674]"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {item.sublabel}
                </p>
              </div>
              <ChevronRight size={16} color="#8A8674" />
            </button>
          );
        })}
      </div>

      {/* Logout */}
      <div className="mx-4 mb-8 bg-white rounded-2xl border border-[#E8E3D6] overflow-hidden">
        <button
          onClick={() => navigate("/login")}
          className="w-full flex items-center gap-4 px-4 py-4 active:bg-[#F8F6EC] transition-colors"
        >
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-none"
            style={{ backgroundColor: "#F8F6EC" }}
          >
            <LogOut size={18} color="#A8854A" strokeWidth={1.5} />
          </div>
          <span
            className="flex-1 text-[14px] text-[#A8854A] text-left"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
          >
            Abmelden
          </span>
        </button>
      </div>
    </motion.div>
  );
}
