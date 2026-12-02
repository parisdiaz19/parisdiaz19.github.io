import { useEffect } from "react";
import { caseStudies } from "../content";
import { CaseMedia } from "./CaseMedia";

export function Work() {
  // The page is rendered client-side, so a project linked by fragment may not
  // exist yet when the browser first tries to scroll to it.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (caseStudies.some((study) => study.id === id)) {
      // Instant, so arriving at a project doesn't scroll through the whole page.
      document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    }
  }, []);

  return (
    <section id="work">
      <h2 className="sr">Selected work</h2>

      {caseStudies.map((study) => (
        <article className="case sr" id={study.id} key={study.id}>
          <div className="kicker">
            {study.kicker[0]}
            <br />
            {study.kicker[1]}
          </div>
          <div>
            <h3>{study.title}</h3>
            <p>{study.body}</p>
            {study.media && <CaseMedia media={study.media} />}
            <div className="tags">
              {study.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
            {study.link && (
              <a
                className="case-link"
                href={study.link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {study.link.label} ↗
              </a>
            )}
          </div>
        </article>
      ))}
    </section>
  );
}
