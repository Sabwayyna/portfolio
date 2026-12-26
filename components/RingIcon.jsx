/** The carousel seen from far away. */
export default function RingIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="currentColor">
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return (
          <circle key={i} cx={(8 + Math.cos(a) * 5.8).toFixed(2)} cy={(8 + Math.sin(a) * 5.8).toFixed(2)} r="1.5" />
        );
      })}
    </svg>
  );
}
