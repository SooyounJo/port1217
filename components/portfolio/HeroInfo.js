import { projects } from "@/data/projects";

export default function HeroInfo() {
  const first = projects[0];
  return (
    <div id="ui">
      <p className="meta" id="metaMain">
        <b>SooyounJo Portfolio</b>
        <span id="kind">{first.kind}</span>
        <span id="tags">{first.tags}</span>
      </p>
      <p className="meta" id="metaDetail" />
      <div className="head" id="head">
        <h1 className="title" id="title">{first.title}</h1>
        <nav className="dots" id="dots" aria-label="Projects" />
      </div>
      <button className="card" id="card" aria-label="Open project">
        <p id="prompt" aria-live="polite" />
      </button>
      <div className="info" id="info" />
    </div>
  );
}
