export default function Ring({ value, size = 64 }) {
  const r = size / 2 - 6;
  const c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} role="img" aria-label={`${Math.round(value * 100)}% complete`}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#3a3836" strokeWidth="6" />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#f04e23" strokeWidth="6"
        strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - value)}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        style={{ transition: "stroke-dashoffset .8s ease" }} />
      <text x={size / 2} y={size / 2 + 4} textAnchor="middle" fontSize="13" fontWeight="600" fill="#f2f0ec">
        {Math.round(value * 100)}%
      </text>
    </svg>
  );
}