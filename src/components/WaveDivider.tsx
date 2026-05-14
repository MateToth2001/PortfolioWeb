export function WaveDivider({ flip = false, color = "var(--background)" }: { flip?: boolean; color?: string }) {
  return (
    <div className={`pointer-events-none w-full overflow-hidden leading-[0] ${flip ? "rotate-180" : ""}`}>
      <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="block h-[60px] w-full md:h-[100px]">
        <path
          d="M0,40 C240,100 480,0 720,40 C960,80 1200,20 1440,60 L1440,100 L0,100 Z"
          fill={color}
        />
      </svg>
    </div>
  );
}
