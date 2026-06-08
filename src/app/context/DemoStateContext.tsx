import React, { createContext, useContext, useState } from "react";
import type { Slot, Drop, Tier } from "../data";
import { DEMO_USER } from "../data";

export type DropStatus = "open" | "waiting" | "won" | "lost";

interface DemoState {
  dropStatus: DropStatus;
  setDropStatus: (s: DropStatus) => void;
  tier: Tier;
  setTier: (t: Tier) => void;
  selectedSlot: Slot | null;
  setSelectedSlot: (s: Slot | null) => void;
  selectedDrop: Drop | null;
  setSelectedDrop: (d: Drop | null) => void;
  withGuest: boolean;
  setWithGuest: (v: boolean) => void;
}

const DemoStateContext = createContext<DemoState | null>(null);

// v3: demo starts with no active application (Bewerbung offen).
const LS_KEY = "thefuerst_demo_state_v3";

function loadSaved(): { dropStatus?: DropStatus; tier?: Tier } {
  try {
    const saved = localStorage.getItem(LS_KEY);
    if (saved) return JSON.parse(saved);
  } catch {}
  return {};
}

export function DemoStateProvider({ children }: { children: React.ReactNode }) {
  const [dropStatus, setDropStatusInner] = useState<DropStatus>(
    () => loadSaved().dropStatus ?? "open"
  );
  const [tier, setTierInner] = useState<Tier>(() => loadSaved().tier ?? DEMO_USER.tier);
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);
  const [selectedDrop, setSelectedDrop] = useState<Drop | null>(null);
  const [withGuest, setWithGuest] = useState(false);

  const persist = (next: { dropStatus?: DropStatus; tier?: Tier }) => {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify({ dropStatus, tier, ...next }));
    } catch {}
  };

  const setDropStatus = (s: DropStatus) => {
    setDropStatusInner(s);
    persist({ dropStatus: s });
  };
  const setTier = (t: Tier) => {
    setTierInner(t);
    persist({ tier: t });
  };

  return (
    <DemoStateContext.Provider
      value={{
        dropStatus,
        setDropStatus,
        tier,
        setTier,
        selectedSlot,
        setSelectedSlot,
        selectedDrop,
        setSelectedDrop,
        withGuest,
        setWithGuest,
      }}
    >
      {children}
    </DemoStateContext.Provider>
  );
}

export function useDemoState() {
  const ctx = useContext(DemoStateContext);
  if (!ctx) throw new Error("useDemoState must be used inside DemoStateProvider");
  return ctx;
}
