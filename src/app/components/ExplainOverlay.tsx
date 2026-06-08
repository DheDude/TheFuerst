import { useState, type ReactNode } from "react";
import { X } from "lucide-react";

export interface ExplainStep {
  kicker?: string;
  title: string;
  body?: string;
  list?: string[]; // optional numbered list (e.g. a priority/fallback order)
  icon?: ReactNode; // optional visual, rendered in a circle above the kicker
  visual?: ReactNode; // optional free-form block, rendered below the body
}

// Reusable, onboarding-styled stepped explanation overlay (fullscreen).
// Parent controls visibility and persistence; this just renders steps + paging.
export function ExplainOverlay({
  steps,
  onClose,
}: {
  steps: ExplainStep[];
  onClose: () => void;
}) {
  const [i, setI] = useState(0);
  const isLast = i === steps.length - 1;
  const step = steps[i];
  const next = () => (isLast ? onClose() : setI((c) => c + 1));

  return (
    <div
      className="absolute inset-0 z-50 flex flex-col"
      style={{ backgroundColor: "#F8F6EC" }}
    >
      {/* Skip */}
      <div className="flex justify-end px-5 pt-14 pb-2">
        <button
          onClick={onClose}
          className="w-9 h-9 flex items-center justify-center active:scale-95 transition-transform"
          aria-label="Schließen"
        >
          <X size={20} color="#8A8674" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6">
        <div className="min-h-full flex flex-col justify-center py-2">
          {step.icon && (
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
              style={{ backgroundColor: "rgba(168,133,74,0.12)" }}
            >
              {step.icon}
            </div>
          )}
          {step.kicker && (
            <span
              className="text-[11px] tracking-[0.2em] uppercase mb-3"
              style={{ fontFamily: "'Inter', sans-serif", color: "#A8854A", fontWeight: 600 }}
            >
              {step.kicker}
            </span>
          )}
          <h1
            className="text-[34px] leading-tight text-[#26422B] mb-4"
            style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}
          >
            {step.title}
          </h1>
          {step.body && (
            <p
              className="text-[15px] leading-relaxed text-[#8A8674]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {step.body}
            </p>
          )}
          {step.list && (
            <div className="mt-6 flex flex-col gap-2.5">
              {step.list.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center flex-none"
                    style={{ backgroundColor: "#26422B" }}
                  >
                    <span
                      className="text-[12px]"
                      style={{ fontFamily: "'Inter', sans-serif", color: "#F4F1E4", fontWeight: 600 }}
                    >
                      {idx + 1}
                    </span>
                  </div>
                  <span
                    className="text-[14px] text-[#26422B]"
                    style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>
          )}
          {step.visual && <div className="mt-7">{step.visual}</div>}
        </div>
      </div>

      {/* Footer: dots + CTA */}
      <div className="px-6 pb-12 flex flex-col gap-5">
        <div className="flex gap-2 justify-center">
          {steps.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              className="transition-all"
              style={{
                width: idx === i ? 24 : 8,
                height: 8,
                borderRadius: 4,
                backgroundColor: idx === i ? "#26422B" : "#E8E3D6",
              }}
            />
          ))}
        </div>
        <button
          onClick={next}
          className="w-full h-14 flex items-center justify-center active:scale-[0.98] transition-transform"
          style={{ backgroundColor: "#26422B" }}
        >
          <span
            className="text-white text-[15px] tracking-[0.08em] uppercase"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
          >
            {isLast ? "Verstanden" : "Weiter"}
          </span>
        </button>
      </div>
    </div>
  );
}
