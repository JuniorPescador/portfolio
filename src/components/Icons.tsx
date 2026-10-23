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

const servicePaths: Record<string, string[]> = {
  // agents: chat bubble with a spark
  "01": ["M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4 3.5V16h.5A2.5 2.5 0 0 1 4 13.5z", "m12 7.2.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"],
  // RAG: document with lines
  "02": ["M7 3.5h7l4 4v13H7z", "M14 3.5v4h4", "M9.5 12h6M9.5 15h6M9.5 18h3.5"],
  // automation: two inputs flowing into one node
  "03": ["M7 6h3.5a3 3 0 0 1 3 3 3 3 0 0 0 3 3H17M7 18h3.5a3 3 0 0 0 3-3 3 3 0 0 1 3-3", "M3 6a2 2 0 1 0 4 0 2 2 0 1 0-4 0", "M3 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0", "M17 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0"],
  // products: stacked layers
  "04": ["m12 3.5 8.5 4.5-8.5 4.5L3.5 8z", "m3.5 12 8.5 4.5 8.5-4.5", "m3.5 16 8.5 4.5 8.5-4.5"],
};

/** Line icon for a service tile, stroked with the titanium gradient. */
export function ServiceIcon({ id }: { id: string }) {
  const grad = `ti-${id}`;
  return (
    <svg className="tile__icone" viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <linearGradient id={grad} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f5f5f7" />
          <stop offset=".55" stopColor="#8e9196" />
          <stop offset="1" stopColor="#e3e4e6" />
        </linearGradient>
      </defs>
      {(servicePaths[id] ?? []).map((d) => (
        <path key={d} d={d} stroke={`url(#${grad})`} />
      ))}
    </svg>
  );
}
