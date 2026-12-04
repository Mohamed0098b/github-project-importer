import type { CSSProperties } from "react";
import { SCENES, type Orientation } from "./sceneLayers";

/** One stage per orientation. It covers the screen like the old flat picture did, but is built from separate layers. */
function Stage({ orientation }: { orientation: Orientation }) {
  const scene = SCENES[orientation];
  const show = orientation === "portrait" ? "hidden portrait:block" : "block portrait:hidden";
  return (
    <div
      className={`plaza-stage ${show}`}
      data-orientation={orientation}
      style={{ "--plaza-ar": String(scene.width / scene.height) } as CSSProperties}
    >
      {scene.layers.map((l) => (
        <img
          key={l.id}
          data-layer={l.id}
          src={l.src}
          alt=""
          draggable={false}
          loading="lazy"
          decoding="async"
          width={l.pw}
          height={l.ph}
          className="plaza-layer"
          style={{ left: `${l.x}%`, top: `${l.y}%`, width: `${l.w}%`, height: `${l.h}%` }}
        />
      ))}
    </div>
  );
}

export function PlazaScene() {
  return (
    <div id="scene-layer" role="img" aria-label="Fan plaza" className="absolute inset-0 overflow-hidden">
      <Stage orientation="landscape" />
      <Stage orientation="portrait" />
    </div>
  );
}
