import { useEffect, useRef } from "react";
import { ProgressBar } from "./components/ProgressBar";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Work } from "./components/Work";
import { ProjectPage } from "./components/ProjectPage";
import { Skills } from "./components/Skills";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { useSiteMotion } from "./hooks/useSiteMotion";
import { currentProject } from "./route";

export default function App() {
  const root = useRef<HTMLDivElement>(null);
  const project = currentProject();
  useSiteMotion(root);

  // The page is rendered client-side, so a linked section may not exist yet
  // when the browser first tries to scroll to it.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <div ref={root}>
      <ProgressBar />
      <div className="nav-bar">
        <div className="wrap">
          <Nav />
        </div>
      </div>
      <div className="wrap">
        {project ? (
          <ProjectPage study={project} />
        ) : (
          <>
            <Hero />
            <Work />
            <Experience />
            <Skills />
          </>
        )}
        <Footer />
      </div>
    </div>
  );
}
