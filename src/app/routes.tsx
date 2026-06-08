import { createBrowserRouter, Navigate, Outlet } from "react-router";
import { AppLayout } from "./components/AppLayout";
import SplashScreen from "./screens/SplashScreen";
import OnboardingScreen from "./screens/OnboardingScreen";
import RegisterScreen from "./screens/RegisterScreen";
import LoginScreen from "./screens/LoginScreen";
import InterestsScreen from "./screens/InterestsScreen";
import HomeScreen from "./screens/HomeScreen";
import DropsScreen from "./screens/DropsScreen";
import DropDetailScreen from "./screens/DropDetailScreen";
import ApplicationStep1Screen from "./screens/ApplicationStep1Screen";
import ApplicationStep2Screen from "./screens/ApplicationStep2Screen";
import ApplicationStep3Screen from "./screens/ApplicationStep3Screen";
import WaitingScreen from "./screens/WaitingScreen";
import ResultWonScreen from "./screens/ResultWonScreen";
import ResultLostScreen from "./screens/ResultLostScreen";
import PassScreen from "./screens/PassScreen";
import BewerbungsstatusScreen from "./screens/BewerbungsstatusScreen";
import ProfileScreen from "./screens/ProfileScreen";
import HistoryScreen from "./screens/HistoryScreen";
import WalletScreen from "./screens/WalletScreen";
import SettingsScreen from "./screens/SettingsScreen";
import BrandPrefsScreen from "./screens/BrandPrefsScreen";
import FeedbackScreen from "./screens/FeedbackScreen";
import FuerstenkreisScreen from "./screens/FuerstenkreisScreen";
import VorteilsuebersichtScreen from "./screens/VorteilsuebersichtScreen";
import ReferralScreen from "./screens/ReferralScreen";
import FlaggingScreen from "./screens/FlaggingScreen";
import NotificationsScreen from "./screens/NotificationsScreen";

// Mobile frame wrapper
function MobileRoot() {
  return (
    <div
      className="flex items-start justify-center min-h-screen"
      style={{ backgroundColor: "#1a1a1a" }}
    >
      <div
        className="relative w-full max-w-[390px] overflow-hidden shadow-2xl"
        style={{
          height: "100dvh",
          maxHeight: "844px",
          minHeight: "600px",
          backgroundColor: "#F8F6EC",
        }}
      >
        <Outlet />
      </div>
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MobileRoot,
    children: [
      { index: true, Component: SplashScreen },
      { path: "onboarding", Component: OnboardingScreen },
      { path: "register", Component: RegisterScreen },
      { path: "login", Component: LoginScreen },
      { path: "interests", Component: InterestsScreen },

      // Main app tabs (with bottom nav)
      {
        Component: AppLayout,
        children: [
          { path: "home", Component: HomeScreen },
          { path: "drops", Component: DropsScreen },
          { path: "karte", Component: PassScreen },
          { path: "profile", Component: ProfileScreen },
        ],
      },

      // Application status (no bottom nav) — central view, many entry points
      { path: "status", Component: BewerbungsstatusScreen },

      // Simulated events (no bottom nav)
      { path: "event/drop-feedback", Component: FeedbackScreen },

      // Drop flows (no bottom nav)
      { path: "drop/:id", Component: DropDetailScreen },
      { path: "drop/:id/apply/1", Component: ApplicationStep1Screen },
      { path: "drop/:id/apply/2", Component: ApplicationStep2Screen },
      { path: "drop/:id/apply/3", Component: ApplicationStep3Screen },
      { path: "drop/:id/waiting", Component: WaitingScreen },
      { path: "drop/:id/won", Component: ResultWonScreen },
      { path: "drop/:id/lost", Component: ResultLostScreen },

      // Profile sub-pages (no bottom nav)
      { path: "profile/history", Component: HistoryScreen },
      { path: "profile/wallet", Component: WalletScreen },
      { path: "profile/settings", Component: SettingsScreen },
      { path: "profile/marken", Component: BrandPrefsScreen },
      { path: "profile/fuerstenkreis", Component: FuerstenkreisScreen },
      { path: "profile/fuerstenkreis/vorteile", Component: VorteilsuebersichtScreen },
      { path: "profile/referral", Component: ReferralScreen },
      { path: "profile/defekt", Component: FlaggingScreen },
      { path: "notifications", Component: NotificationsScreen },

      // Fallback
      { path: "*", element: <Navigate to="/" replace /> },
    ],
  },
]);
