import { useLocation, useNavigate } from "react-router";
import { Home, Layers, CreditCard, User } from "lucide-react";

const tabs = [
  { label: "Home", icon: Home, path: "/home" },
  { label: "Drops", icon: Layers, path: "/drops" },
  { label: "Karte", icon: CreditCard, path: "/karte" },
  { label: "Profil", icon: User, path: "/profile" },
];

export function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div
      className="absolute bottom-0 left-0 right-0 flex items-center justify-around border-t border-[#E8E3D6] bg-white"
      style={{ height: 64, paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      {tabs.map((tab) => {
        const active = location.pathname === tab.path;
        const Icon = tab.icon;
        return (
          <button
            key={tab.path}
            onClick={() => navigate(tab.path)}
            className="flex flex-col items-center justify-center gap-[3px] w-16 h-full active:scale-95 transition-transform"
          >
            <Icon
              size={22}
              strokeWidth={active ? 2 : 1.5}
              color={active ? "#26422B" : "#8A8674"}
            />
            <span
              className="text-[10px] tracking-wide"
              style={{
                fontFamily: "'Inter', sans-serif",
                color: active ? "#26422B" : "#8A8674",
                fontWeight: active ? 600 : 400,
              }}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
