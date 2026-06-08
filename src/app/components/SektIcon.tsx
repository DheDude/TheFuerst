// Sektglas mit „M" (Fürst von Metternich).
export function SektIcon({ size = 18, color = "#A8854A" }: { size?: number; color?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 4 H18" />
      <path d="M6 4 L12 11 L18 4" />
      <path d="M12 11 V19" />
      <path d="M8.5 19.5 H15.5" />
      <text
        x="12"
        y="7.9"
        textAnchor="middle"
        fontSize="5.5"
        fontWeight="700"
        fill={color}
        stroke="none"
        fontFamily="'Fraunces', serif"
      >
        M
      </text>
    </svg>
  );
}
