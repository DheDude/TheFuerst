import { TIER_PETALS, TIER_COLOR, type Tier } from "../data";

// Tier emblem: the same bloom with more petals per tier (Bronze 3 · Silber 5 · Gold 8),
// in a muted metallic tone. Cohesive across tiers, clearly distinguishable.
export function TierMark({
  tier,
  size = 28,
  color,
}: {
  tier: Tier;
  size?: number;
  color?: string;
}) {
  const n = TIER_PETALS[tier];
  const fill = color ?? TIER_COLOR[tier];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-hidden
      style={{ display: "block" }}
    >
      <g fill={fill}>
        {Array.from({ length: n }, (_, i) => (
          <ellipse
            key={i}
            cx="50"
            cy="31"
            rx="9"
            ry="19"
            fillOpacity={0.85}
            transform={`rotate(${(i * 360) / n} 50 50)`}
          />
        ))}
        <circle cx="50" cy="50" r="7" />
      </g>
    </svg>
  );
}
