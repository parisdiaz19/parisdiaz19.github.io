import { caseStudies, type CaseStudy } from "../content";
import { homeSection, projectPath } from "../route";
import { CaseMedia } from "./CaseMedia";

export function ProjectPage({ study }: { study: CaseStudy }) {
  const index = caseStudies.indexOf(study);
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <main className="project">
      <a className="case-link" href={homeSection("#work")}>
        ← All work
      </a>
      <p className="kicker">{study.kicker.join(" · ")}</p>
      <h1>{study.title}</h1>
      {study.result && <p className="card-result">{study.result}</p>}
      {study.media ? (
        <CaseMedia media={study.media} />
      ) : (
        <figure className="case-media">
          <img
            src={import.meta.env.BASE_URL + study.thumb}
            alt={study.thumbAlt}
            width={1200}
            height={630}
          />
        </figure>
      )}
      <p className="project-body">{study.body}</p>
      <div className="tags">
        {study.tags.map((tag) => (
          <span className="tag" key={tag}>
            {tag}
          </span>
        ))}
      </div>
      <div className="project-links">
        {study.links.map((link) => (
          <a
            className="case-link"
            href={link.href}
            key={link.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {link.label} ↗
          </a>
        ))}
      </div>
      <a className="project-next" href={projectPath(next.id)}>
        <span>Next project</span>
        {next.title} →
      </a>
    </main>
  );
}
