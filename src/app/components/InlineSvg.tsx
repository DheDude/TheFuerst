// Inlines a raw SVG string so its `fill="currentColor"` paths inherit `color`.
// SVGs are imported with Vite's `?raw` suffix. We strip the XML prolog/doctype
// before injecting so the markup is valid inside HTML.

function stripProlog(svg: string): string {
  return svg
    .replace(/<\?xml[\s\S]*?\?>/i, "")
    .replace(/<!DOCTYPE[\s\S]*?>/i, "")
    .trim();
}

export function InlineSvg({
  raw,
  width,
  height,
  color = "currentColor",
  opacity,
  className = "",
}: {
  raw: string;
  width: number;
  height: number;
  color?: string;
  opacity?: number;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={className}
      style={{ display: "inline-block", width, height, color, opacity, lineHeight: 0 }}
      dangerouslySetInnerHTML={{ __html: stripProlog(raw) }}
    />
  );
}
