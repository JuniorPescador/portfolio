export function Chevron({ left = false }: { left?: boolean }) {
  return (
    <svg className="seta" viewBox="0 0 9 14" aria-hidden="true">
      <path
        d={left ? "M7.5 1.5 2 7l5.5 5.5" : "M1.5 1.5 7 7l-5.5 5.5"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
