export default function Stage() {
  return (
    <>
      <div id="stage">
        <canvas id="rc" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img id="cover" alt="" />
        <div className="scrim" />
      </div>
      <button id="scrollHint" type="button" aria-label="Scroll down to see the project">
        <span>Scroll</span>
        <i />
      </button>
    </>
  );
}
