export function BackgroundGrid() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(122,231,255,0.08),transparent_28%),radial-gradient(circle_at_80%_20%,rgba(253,186,77,0.06),transparent_22%)]" />
      <div className="absolute inset-0 bg-astral-grid bg-grid opacity-[0.05]" />
    </div>
  );
}
