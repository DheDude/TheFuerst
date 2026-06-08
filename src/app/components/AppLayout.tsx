import { Outlet } from "react-router";
import { BottomNav } from "./BottomNav";

export function AppLayout() {
  return (
    <div className="absolute inset-0 flex flex-col bg-[#F8F6EC]">
      <div className="flex-1 overflow-y-auto" style={{ paddingBottom: 64 }}>
        <Outlet />
      </div>
      <BottomNav />
    </div>
  );
}
