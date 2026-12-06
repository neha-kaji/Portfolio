import { hero, MAILTO } from "../data";

export default function Hero() {
  return (
    <section className="hero">
      <h1>Neha Kaji</h1>
      <svg className="dr d" viewBox="0 0 300 20" width="320" style={{ maxWidth: "70%", margin: "4px 0 0" }} aria-hidden="true">
        <path d="M4 12C40 2 70 18 110 9S190 4 296 11" strokeWidth="4" stroke="#a8405f" />
      </svg>
      <p className="lede">{hero.lede}</p>
      <div className="btns">
        <a className="btn main" href="#work">See my work</a>
        <a className="btn" href={MAILTO}>Start a project</a>
      </div>
      <span className="note">{hero.note}</span>
    </section>
  );
}
