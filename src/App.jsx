import Sky from "./components/Sky";
import Header from "./components/Header";
import Hero from "./components/Hero";
import { About, Approach, Work, Experience, Community, Freelance, Contact } from "./components/Sections";
import { useSkyProgress } from "./hooks";

export default function App() {
  useSkyProgress();
  return (
    <>
      {/* SVG filter that makes doodle lines look hand-drawn */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <filter id="wob">
          <feTurbulence baseFrequency=".03" numOctaves="2" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="2" />
        </filter>
      </svg>
      <Sky />
      <Header />
      <main id="top">
        <Hero />
        <About />
        <Approach />
        <Work />
        <Experience />
        <Community />
        <Freelance />
        <Contact />
      </main>
      <footer>goodnight, and thanks for reading</footer>
    </>
  );
}
