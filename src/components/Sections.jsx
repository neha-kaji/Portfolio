import Sheet from "./Sheet";
import icons from "./icons";
import { about, approach, projects, jobs, community, freelance, contact, MAILTO } from "../data";

export function About() {
  return (
    <Sheet id="about" title="Hello, I’m Neha">
      <div className="two">
        <div>{about.paragraphs.map((t) => <p key={t}>{t}</p>)}</div>
        <div className="skills"><b>What I work with</b>{about.skills}</div>
      </div>
    </Sheet>
  );
}

export function Approach() {
  return (
    <Sheet id="approach" title="How I build">
      <div className="grid2">
        {approach.map(([h, t]) => <div key={h}><h3>{h}</h3><p>{t}</p></div>)}
      </div>
    </Sheet>
  );
}

export function Work() {
  return (
    <Sheet id="work" title="Things I’ve built">
      {projects.map((p) => (
        <article className="proj" key={p.title}>
          {icons[p.icon]}
          <div>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
            <span className="stack">{p.stack}</span>
          </div>
        </article>
      ))}
    </Sheet>
  );
}

export function Experience() {
  return (
    <Sheet id="experience" title="Where I’ve worked">
      <div className="line">
        {jobs.map((j) => (
          <div className="job" key={j.title}>
            <h3>{j.title}</h3>
            <div className="when">{j.when}</div>
            <p>{j.text}</p>
          </div>
        ))}
      </div>
    </Sheet>
  );
}

export function Community() {
  return (
    <Sheet id="community" title="Off the clock">
      <div className="grid2">
        {community.map(([h, t]) => <div key={h}><h3>{h}</h3><p>{t}</p></div>)}
      </div>
    </Sheet>
  );
}

export function Freelance() {
  return (
    <Sheet id="freelance" title="Freelance projects">
      <p>{freelance}</p>
      <div className="btns"><a className="btn main" href={MAILTO}>Start a project</a></div>
    </Sheet>
  );
}

export function Contact() {
  return (
    <Sheet id="contact" title="Say hello" className="contact">
      <p>{contact.text}</p>
      {contact.links.map(([href, label]) => <a key={href} className="big" href={href}>{label}</a>)}
    </Sheet>
  );
}
