import moonFern from "../../assets/moon-fern.svg?raw";
import ironBloom from "../../assets/iron-bloom.svg?raw";
import velvetHour from "../../assets/velvet-hour.svg?raw";
import noirVirelle from "../../assets/noir-virelle.svg?raw";
import { InlineSvg } from "./InlineSvg";

// The four drop symbols share a portrait viewBox of 3508×4961.
const SYMBOL_RATIO = 3508 / 4961; // width / height

const SYMBOLS: Record<string, string> = {
  "moon-fern": moonFern,
  "iron-bloom": ironBloom,
  "velvet-hour": velvetHour,
  "noir-virelle": noirVirelle,
};

export function DropSymbol({
  symbol,
  height,
  color = "currentColor",
  opacity,
  className = "",
}: {
  symbol: string;
  height: number;
  color?: string;
  opacity?: number;
  className?: string;
}) {
  const raw = SYMBOLS[symbol];
  if (!raw) return null;
  return (
    <InlineSvg
      raw={raw}
      height={height}
      width={Math.round(height * SYMBOL_RATIO)}
      color={color}
      opacity={opacity}
      className={className}
    />
  );
}
