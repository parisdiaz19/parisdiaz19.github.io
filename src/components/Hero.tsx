import { hero, site } from "../content";

/**
 * Splits text into word spans for the staggered headline reveal.
 * Each word is wrapped in an overflow-hidden `.word` with an inner span
 * that GSAP slides up into view. Whitespace is preserved as text nodes.
 */
function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\s+)/).map((piece, i) => {
        if (piece === "") return null;
        if (/^\s+$/.test(piece)) return " ";
        return (
          <span className="word" key={i}>
            <span>{piece}</span>
          </span>
        );
      })}
    </>
  );
}

export function Hero() {
  return (
    <header className="hero" id="top">
      <h1 id="headline">
        <Words text={hero.headlineBefore} />
        <em>
          <Words text={hero.headlineEmphasis} />
        </em>
        <Words text={hero.headlineAfter} />
      </h1>
      <p className="sub" data-hero="">
        {hero.sub}
      </p>
      <p className="meta" data-hero="">
        {site.location}
      </p>
      <div className="links sr">
        <a className="btn btn-primary" href="#work">
          View My Work
        </a>
        <a
          className="btn btn-ghost"
          download="Paris_Diaz_Resume_2026.pdf"
          href={import.meta.env.BASE_URL + site.resume}
        >
          Download My Resume
        </a>
        <a className="btn btn-ghost" href={`mailto:${site.email}`}>
          Contact Me
        </a>
        <a className="btn btn-ghost" href={site.github} rel="noopener">
          GitHub
        </a>
        <a className="btn btn-ghost" href={site.linkedin} rel="noopener">
          LinkedIn
        </a>
      </div>
    </header>
  );
}
