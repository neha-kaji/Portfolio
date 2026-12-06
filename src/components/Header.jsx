import { NAV } from "../data";
import { useActiveSection } from "../hooks";

const IDS = NAV.map(([id]) => id);

export default function Header() {
  const active = useActiveSection(IDS);
  return (
    <header>
      <a className="logo" href="#top">Neha Kaji</a>
      <nav aria-label="Sections">
        {NAV.map(([id, label]) => (
          <a key={id} href={`#${id}`} className={active === id ? "on" : undefined}>{label}</a>
        ))}
      </nav>
    </header>
  );
}
