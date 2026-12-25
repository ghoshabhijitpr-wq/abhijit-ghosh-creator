/** The mark is the hero sculpture seen from above: steps that lengthen as they turn. */
export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-50 -50 100 100" className={className} fill="currentColor" aria-hidden>
      {Array.from({ length: 8 }, (_, i) => (
        <rect key={i} x="9" y="-5" width={11 + i * 4.1} height="10" transform={`rotate(${i * 45 - 180})`} opacity={(0.44 + i * 0.08).toFixed(2)} />
      ))}
    </svg>
  );
}
