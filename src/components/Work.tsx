import { caseStudies, type CaseStudy } from "../content";
import { projectPath } from "../route";

function ProjectCard({ study }: { study: CaseStudy }) {
  return (
    <a className="card sr" id={study.id} href={projectPath(study.id)}>
      <div className="card-thumb">
        <img
          src={import.meta.env.BASE_URL + study.thumb}
          alt=""
          width={1200}
          height={630}
        />
      </div>
      <div className="card-body">
        <div className="kicker">{study.kicker[0]}</div>
        <h3>{study.title}</h3>
        <p>{study.summary}</p>
        {study.result && <p className="card-result">{study.result}</p>}
      </div>
    </a>
  );
}

export function Work() {
  const featured = caseStudies.filter((study) => study.featured);
  const more = caseStudies.filter((study) => !study.featured);

  return (
    <section id="work">
      <h2 className="sr">Selected work</h2>
      <div className="cards cards-featured">
        {featured.map((study) => (
          <ProjectCard study={study} key={study.id} />
        ))}
      </div>
      <div className="cards cards-more">
        {more.map((study) => (
          <ProjectCard study={study} key={study.id} />
        ))}
      </div>
    </section>
  );
}
