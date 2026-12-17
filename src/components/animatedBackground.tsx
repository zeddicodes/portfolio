export function AnimatedBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-background" />
      <div className="absolute -top-[22%] left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-primary/10 blur-[140px]" />
      <div className="absolute -bottom-[25%] right-[-12%] h-[420px] w-[420px] rounded-full bg-primary/[0.07] blur-[130px]" />
    </div>
  );
}
