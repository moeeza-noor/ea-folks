/* Decorative line art used on inner-page headers: four stacked architecture
   planes drawn as hairlines, the top one in brand blue. Purely visual. */
export function LayerMark({ className = "" }: { className?: string }) {
  const planes = [0, 1, 2, 3];
  return (
    <svg aria-hidden viewBox="0 0 320 300" className={className} fill="none">
      {planes.map((i) => {
        const y = 70 + i * 52;
        return (
          <g key={i}>
            <polygon
              points={`160,${y - 54} 300,${y} 160,${y + 54} 20,${y}`}
              stroke={i === 0 ? "#055c9d" : "#c9ccd4"}
              strokeWidth={i === 0 ? 1.5 : 1}
              fill={i === 0 ? "rgba(5,92,157,0.05)" : "white"}
            />
          </g>
        );
      }).reverse()}
      <line x1="160" y1="70" x2="160" y2="226" stroke="#055c9d" strokeWidth="1" strokeDasharray="3 5" />
      {[70, 122, 174, 226].map((y) => (
        <circle key={y} cx="160" cy={y} r="3.5" fill="#055c9d" />
      ))}
    </svg>
  );
}
