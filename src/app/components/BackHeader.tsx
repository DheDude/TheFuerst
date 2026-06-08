import { useNavigate } from "react-router";
import { ArrowLeft } from "lucide-react";

interface BackHeaderProps {
  title?: string;
  onBack?: () => void;
  dark?: boolean;
  right?: React.ReactNode;
}

export function BackHeader({ title, onBack, dark = false, right }: BackHeaderProps) {
  const navigate = useNavigate();

  return (
    <div
      className={`flex items-center justify-between px-5 h-14 ${dark ? "bg-[#26422B]" : "bg-white"}`}
    >
      <button
        onClick={onBack ?? (() => navigate(-1))}
        className="w-10 h-10 flex items-center justify-center active:scale-95 transition-transform"
      >
        <ArrowLeft size={22} color={dark ? "#FFFFFF" : "#26422B"} strokeWidth={1.5} />
      </button>
      {title && (
        <span
          className="text-[15px] tracking-wide"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 500,
            color: dark ? "#FFFFFF" : "#26422B",
          }}
        >
          {title}
        </span>
      )}
      <div className="w-10">{right}</div>
    </div>
  );
}
