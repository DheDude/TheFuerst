import logoRaw from "../../assets/logo.svg?raw";
import wordmarkRaw from "../../assets/wordmark.svg?raw";
import { InlineSvg } from "./InlineSvg";
import { COLORS } from "../theme";

// logo.svg viewBox ≈ 2082×2048 (square); wordmark.svg 1380×553.
const WORDMARK_RATIO = 1380 / 553;

interface LogoProps {
  size?: number;
  invert?: boolean; // true → light (on forest), false → sage (on cream)
  className?: string;
}

export function Logo({ size = 56, invert = false, className = "" }: LogoProps) {
  return (
    <InlineSvg
      raw={logoRaw}
      width={size}
      height={size}
      color={invert ? COLORS.onForest : COLORS.sage}
      className={className}
    />
  );
}

export function WordMark({
  dark = false, // true → forest (on cream), false → light (on forest)
  size = "md",
}: {
  dark?: boolean;
  size?: "sm" | "md" | "lg";
}) {
  const height = size === "lg" ? 56 : size === "sm" ? 22 : 34;
  return (
    <InlineSvg
      raw={wordmarkRaw}
      height={height}
      width={Math.round(height * WORDMARK_RATIO)}
      color={dark ? COLORS.forest : COLORS.onForest}
    />
  );
}
