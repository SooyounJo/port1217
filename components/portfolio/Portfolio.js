import { useEffect } from "react";
import MenuButton from "@/components/portfolio/MenuButton";
import BackButton from "@/components/portfolio/BackButton";
import ProjectPages from "@/components/portfolio/ProjectPages";
import Menu from "@/components/portfolio/Menu";
import Hero from "@/components/portfolio/Hero";
import Stage from "@/components/portfolio/Stage";
import HeroInfo from "@/components/portfolio/HeroInfo";

// the engine attaches global listeners and animation loops, so it must start only once per page load
let started = false;

export default function Portfolio() {
  useEffect(() => {
    if (started) return;
    started = true;
    // the engine reads window size and draws on canvases, so it only loads in the browser
    Promise.all([
      import("@/lib/portfolio/engine"),
      import("@/lib/portfolio/lgSweep"),
      import("@/lib/portfolio/nudgeViewer"),
      import("@/lib/portfolio/pageInteractions"),
    ]).then(([engine, lgSweep, nudgeViewer, pageInteractions]) => {
      engine.initPortfolio();
      lgSweep.initLgSweep();
      nudgeViewer.initNudgeViewer();
      pageInteractions.initPageInteractions();
    });
  }, []);

  return (
    <>
      <MenuButton />
      <div id="gridov" aria-hidden="true" />
      <BackButton />
      <ProjectPages />
      <div id="cvp" aria-label="CV" />
      <Menu />
      <Hero />
      <Stage />
      <HeroInfo />
    </>
  );
}
