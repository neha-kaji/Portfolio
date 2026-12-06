// Hand-drawn project doodles. The "d" class applies the wobble filter from App.jsx.
const wrap = (children) => (
  <svg className="dr d" viewBox="0 0 64 64" aria-hidden="true">{children}</svg>
);

const icons = {
  cup: wrap(<><path d="M14 24h30v14a12 12 0 0 1-12 12h-6a12 12 0 0 1-12-12z" /><path d="M44 28h5a6 6 0 0 1 0 12h-6" /><path d="M24 8c-3 4 3 6 0 10M34 8c-3 4 3 6 0 10" /></>),
  phone: wrap(<><rect x="18" y="6" width="28" height="52" rx="5" /><path d="M25 15h6v6h-6zM33 15h6M25 25h14M30 34h4M26 46h12" /></>),
  wallet: wrap(<><rect x="8" y="16" width="48" height="34" rx="6" /><path d="M8 26h48" /><circle cx="44" cy="38" r="4" /></>),
  sprout: wrap(<><path d="M32 58V30" /><path d="M32 34C32 20 18 18 12 20c0 12 10 16 20 14z" /><path d="M32 28c0-12 12-16 20-14 0 12-8 16-20 14z" /></>),
  browser: wrap(<><rect x="6" y="12" width="52" height="40" rx="4" /><path d="M6 24h52M14 34h20M14 42h14" /></>),
};

export default icons;
