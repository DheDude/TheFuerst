import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Bell, Trophy, Package } from "lucide-react";
import { BackHeader } from "../components/BackHeader";
import { NOTIFICATIONS } from "../data";

const iconMap: Record<string, typeof Bell> = {
  result: Trophy,
  reminder: Bell,
  restock: Package,
};

export default function NotificationsScreen() {
  const navigate = useNavigate();

  return (
    <motion.div
      className="absolute inset-0 bg-[#F8F6EC] flex flex-col overflow-y-auto"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div style={{ backgroundColor: "#26422B" }}>
        <BackHeader title="Benachrichtigungen" dark onBack={() => navigate(-1)} />
      </div>

      <div className="px-4 py-5 flex flex-col gap-2">
        {NOTIFICATIONS.map((notif) => {
          const Icon = iconMap[notif.type] ?? Bell;
          return (
            <div
              key={notif.id}
              className="bg-white rounded-2xl border overflow-hidden flex items-start gap-4 p-4"
              style={{
                borderColor: notif.read ? "#E8E3D6" : "#26422B",
                borderWidth: notif.read ? 1 : 2,
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-none mt-0.5"
                style={{
                  backgroundColor: notif.read ? "#F8F6EC" : "#26422B",
                }}
              >
                <Icon
                  size={18}
                  color={notif.read ? "#8A8674" : "white"}
                  strokeWidth={1.5}
                />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2">
                  <p
                    className="text-[13px] text-[#26422B]"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: notif.read ? 400 : 600,
                    }}
                  >
                    {notif.title}
                  </p>
                  {!notif.read && (
                    <div
                      className="w-2 h-2 rounded-full flex-none mt-1"
                      style={{ backgroundColor: "#A8854A" }}
                    />
                  )}
                </div>
                <p
                  className="text-[12px] text-[#8A8674] mt-0.5"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {notif.body}
                </p>
                <p
                  className="text-[11px] text-[#8A8674] mt-1.5"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {notif.time}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
