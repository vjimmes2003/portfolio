import { useRef } from "react";
import { ImageIcon } from "lucide-react";
import { isPending } from "../../data/profile";

const motionQuery = "(min-width: 1000px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

export default function CursorProjectPreview({ project, children, variant = "" }) {
  const media = useRef(null);
  const hasCapture = !isPending(project.screenshot);

  function move(event) {
    const rail = media.current;
    if (!hasCapture || !rail || rail.dataset.captureError || event.pointerType !== "mouse" || !window.matchMedia(motionQuery).matches) return;
    const card = event.currentTarget.getBoundingClientRect();
    const bounds = rail.getBoundingClientRect();
    const clamp = (value) => Math.min(1, Math.max(0, value));
    // Follow the pointer within the reserved image rail, never over the text or links.
    const x = clamp((event.clientX - card.left) / card.width);
    const y = clamp((event.clientY - card.top) / card.height);
    rail.style.setProperty("--preview-x", `${x * bounds.width * 0.26}px`);
    rail.style.setProperty("--preview-y", `${y * bounds.height * 0.24}px`);
    rail.dataset.preview = "active";
  }

  function reset() {
    if (media.current) delete media.current.dataset.preview;
  }

  return (
    <article className={`pv-project ${variant.split(" ").filter(Boolean).map((part) => `pv-${part}`).join(" ")}`} id={`proyecto-${project.id}`}
      onPointerMove={hasCapture ? move : undefined}
      onPointerLeave={reset} onPointerCancel={reset}>
      <div className="pv-project-body">{children}</div>
      <div className="pv-project-media" ref={media}>
        {hasCapture ? <>
          <img className="pv-screenshot" src={project.screenshot} width="640" height="360"
            loading="lazy" decoding="async" alt={`Captura de ${project.name}`}
            onError={(event) => {
              event.currentTarget.hidden = true;
              media.current.dataset.captureError = "true";
              reset();
            }} />
          <div className="pv-cursor-preview" aria-hidden="true">
            <img src={project.screenshot} alt="" width="640" height="360" loading="lazy" decoding="async" />
          </div>
          <div className="pv-capture-error">Captura no disponible</div>
        </> : <div className="pv-capture-empty"><ImageIcon size={28} strokeWidth={1.5} aria-hidden="true" /><span>Captura pendiente</span></div>}
      </div>
    </article>
  );
}
