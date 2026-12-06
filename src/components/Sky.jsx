import { useMemo } from "react";

function seededStars(count) {
  let s = 7;
  const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  return Array.from({ length: count }, () => ({
    left: `${(rnd() * 100).toFixed(1)}%`,
    top: `${(rnd() * 55).toFixed(1)}%`,
    opacity: +(0.4 + rnd() * 0.6).toFixed(2),
  }));
}

export default function Sky() {
  const stars = useMemo(() => seededStars(45), []);
  return (
    <>
      <div className="sky" />
      <div className="stars" aria-hidden="true">
        {stars.map((st, i) => <i key={i} style={st} />)}
      </div>
      <svg className="sun" viewBox="-100 -100 200 200" aria-hidden="true">
        <circle r="58" />
      </svg>
      <svg className="hills" viewBox="0 0 1200 200" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 120C150 60 260 110 400 90S650 40 800 90S1050 70 1200 100V200H0Z" fill="#1d1b3f" opacity=".92" />
      </svg>
    </>
  );
}
