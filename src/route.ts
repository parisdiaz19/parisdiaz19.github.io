import { caseStudies, type CaseStudy } from "./content";

const base = import.meta.env.BASE_URL;

/** Link to a project's own page. Each one is written out as HTML at build time. */
export const projectPath = (id: string) => `${base}work/${id}/`;

/** Link to a section of the home page from any page. */
export const homeSection = (hash: string) => `${base}${hash}`;

/** The project whose page is being viewed, or undefined on the home page. */
export function currentProject(): CaseStudy | undefined {
  const path = window.location.pathname.slice(base.length);
  const id = /^work\/([^/]+)\/?$/.exec(path)?.[1];
  return caseStudies.find((study) => study.id === id);
}
