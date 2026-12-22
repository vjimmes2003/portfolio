import { useEffect, useRef, useState } from "react";
import { Smartphone } from "lucide-react";
import { profile, isPending } from "../../data/profile";

const depthPath = "/assets/victor-hugo-depth.png";
const maxShift = 20;
const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

const vertex = `
attribute vec2 position;
varying vec2 uv;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
  uv = position * 0.5 + 0.5;
}
`;
const fragment = `
precision mediump float;
uniform sampler2D portrait;
uniform sampler2D depth;
uniform vec2 crop;
uniform vec2 shift;
uniform float centerY;
varying vec2 uv;
void main() {
  vec2 p = (uv - 0.5) * crop + vec2(0.5, centerY);
  float d = texture2D(depth, p).r;
  // Inverse mapping: nearby pixels move farther than the background.
  vec2 q = p - shift * d;
  d = texture2D(depth, q).r;
  q = p - shift * d;
  gl_FragColor = texture2D(portrait, clamp(q, 0.0, 1.0));
}
`;

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

// No continuous animation loop: render only when an input or the viewport changes.
function createRenderer(canvas, photo, map) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false });
  if (!gl) throw new Error("WebGL unavailable");
  const resources = [];
  const dispose = () => { for (const release of resources.reverse()) release(); };
  const shader = (type, source) => {
    const s = gl.createShader(type);
    resources.push(() => gl.deleteShader(s));
    gl.shaderSource(s, source);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error("Shader unavailable");
    return s;
  };
  try {
    const program = gl.createProgram();
    resources.push(() => gl.deleteProgram(program));
    gl.attachShader(program, shader(gl.VERTEX_SHADER, vertex));
    gl.attachShader(program, shader(gl.FRAGMENT_SHADER, fragment));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error("Program unavailable");
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    resources.push(() => gl.deleteBuffer(buffer));
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    for (const [index, image, name] of [[0, photo, "portrait"], [1, map, "depth"]]) {
      const t = gl.createTexture();
      resources.push(() => gl.deleteTexture(t));
      gl.activeTexture(gl.TEXTURE0 + index);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.uniform1i(gl.getUniformLocation(program, name), index);
    }
    const crop = gl.getUniformLocation(program, "crop");
    const shift = gl.getUniformLocation(program, "shift");
    const centerY = gl.getUniformLocation(program, "centerY");
    if (gl.getError() !== gl.NO_ERROR) throw new Error("Texture unavailable");
    return {
      draw(x, y) {
        const w = canvas.clientWidth, h = canvas.clientHeight;
        if (!w || !h || gl.isContextLost()) return false;
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const pw = Math.round(w * dpr), ph = Math.round(h * dpr);
        if (canvas.width !== pw || canvas.height !== ph) {
          canvas.width = pw;
          canvas.height = ph;
        }
        // Cover crop with enough overscan for 20 CSS px in every direction.
        const ratio = photo.naturalWidth / photo.naturalHeight;
        const stage = w / h;
        const safe = Math.min(w / (w + 2 * maxShift), h / (h + 2 * maxShift));
        const sx = Math.min(1, stage / ratio) * safe;
        const sy = Math.min(1, ratio / stage) * safe;
        const length = Math.max(1, Math.hypot(x, y));
        gl.viewport(0, 0, pw, ph);
        gl.uniform2f(crop, sx, sy);
        gl.uniform1f(centerY, 0.5 + 0.38 * (1 - Math.min(1, ratio / stage)));
        gl.uniform2f(shift, x / length * maxShift * sx / w, -y / length * maxShift * sy / h);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        return gl.getError() === gl.NO_ERROR;
      },
      dispose,
    };
  } catch (error) {
    dispose();
    throw error;
  }
}

export default function DepthPortrait() {
  const stage = useRef(null);
  const canvas = useRef(null);
  const sensor = useRef(null);
  const [tiltAvailable, setTiltAvailable] = useState(false);
  const [tiltOn, setTiltOn] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (isPending(profile.photo)) return;
    const node = stage.current, surface = canvas.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = window.matchMedia("(pointer: coarse)");
    let generation = 0, renderer, animation, observer;
    let x = 0, y = 0, baseline = null, enabled = false;
    let stopSensor = () => {};

    function draw() {
      if (!renderer) return;
      cancelAnimationFrame(animation);
      animation = requestAnimationFrame(() => {
        if (renderer?.draw(x, y)) node.dataset.depth = "ready";
        else delete node.dataset.depth;
      });
    }
    function reset() { x = 0; y = 0; draw(); }
    function toggleSensor(on) {
      stopSensor();
      enabled = on;
      baseline = null;
      if (!on) { reset(); return; }
      function orient(event) {
        if (!Number.isFinite(event.beta) || !Number.isFinite(event.gamma)) return;
        if (!baseline) baseline = [event.beta, event.gamma];
        x = clamp((event.gamma - baseline[1]) / 22, -1, 1);
        y = clamp((event.beta - baseline[0]) / 22, -1, 1);
        draw();
      }
      window.addEventListener("deviceorientation", orient);
      function reorient() { baseline = null; reset(); }
      window.addEventListener("orientationchange", reorient);
      stopSensor = () => {
        window.removeEventListener("deviceorientation", orient);
        window.removeEventListener("orientationchange", reorient);
      };
    }
    sensor.current = toggleSensor;
    function cleanup() {
      generation++;
      stopSensor();
      enabled = false;
      cancelAnimationFrame(animation);
      observer?.disconnect();
      renderer?.dispose();
      renderer = null;
      delete node.dataset.depth;
    }
    async function init() {
      cleanup();
      setTiltAvailable(false);
      setTiltOn(false);
      setNotice("");
      if (reduced.matches) return;
      const token = generation;
      try {
        const [photo, map] = await Promise.all([loadImage(profile.photo), loadImage(depthPath)]);
        if (token !== generation) return;
        if (photo.naturalWidth !== map.naturalWidth || photo.naturalHeight !== map.naturalHeight) return;
        renderer = createRenderer(surface, photo, map);
        reset();
        if (typeof ResizeObserver === "function") {
          observer = new ResizeObserver(draw);
          observer.observe(node);
        }
        setTiltAvailable(coarse.matches && !!window.DeviceOrientationEvent && window.isSecureContext);
      } catch {
        // Missing/mismatched map, GPU errors and unsupported browsers keep the photo static.
        if (token === generation) cleanup();
      }
    }
    function move(event) {
      if (event.pointerType !== "mouse" || enabled || reduced.matches || !renderer) return;
      const r = node.getBoundingClientRect();
      x = clamp((event.clientX - r.left) / r.width * 2 - 1, -1, 1);
      y = clamp((event.clientY - r.top) / r.height * 2 - 1, -1, 1);
      draw();
    }
    function lost(event) {
      event.preventDefault();
      cleanup();
      setTiltAvailable(false);
      setTiltOn(false);
    }
    node.addEventListener("pointermove", move);
    node.addEventListener("pointerleave", reset);
    surface.addEventListener("webglcontextlost", lost);
    surface.addEventListener("webglcontextrestored", init);
    reduced.addEventListener("change", init);
    coarse.addEventListener("change", init);
    window.addEventListener("resize", draw);
    init();
    return () => {
      cleanup();
      sensor.current = null;
      node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerleave", reset);
      surface.removeEventListener("webglcontextlost", lost);
      surface.removeEventListener("webglcontextrestored", init);
      reduced.removeEventListener("change", init);
      coarse.removeEventListener("change", init);
      window.removeEventListener("resize", draw);
    };
  }, []);

  async function toggleTilt() {
    if (tiltOn) {
      sensor.current?.(false);
      setTiltOn(false);
      return;
    }
    try {
      const api = window.DeviceOrientationEvent;
      if (typeof api?.requestPermission === "function" && await api.requestPermission() !== "granted") {
        setNotice("Movimiento no autorizado. Puedes seguir viendo el retrato.");
        return;
      }
      if (!sensor.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      sensor.current(true);
      setTiltOn(true);
      setNotice("");
    } catch {
      setNotice("Movimiento no disponible. El retrato sigue visible.");
    }
  }

  return (
    <>
      <figure className="pv-depth-stage" ref={stage}>
        {isPending(profile.photo)
          ? <div className="pv-depth-fallback pv-capture-empty">Fotografía pendiente</div>
          : <img className="pv-depth-fallback" src={profile.photo} alt={`Retrato de ${profile.name}`} width="427" height="640" fetchPriority="high" />}
        <canvas ref={canvas} aria-hidden="true" className="pv-depth-canvas" />
        <span className="pv-sticker pv-sticker-jaen">Edición Jaén</span>
        <span className="pv-sticker pv-sticker-ia">IA local incluida</span>
        <span className="pv-sticker pv-sticker-english">Inglés C1</span>
      </figure>
      {tiltAvailable && <button className="pv-tilt-toggle" type="button" aria-pressed={tiltOn} onClick={toggleTilt}><Smartphone size={16} aria-hidden="true" /> {tiltOn ? "Desactivar movimiento" : "Activar movimiento al inclinar"}</button>}
      {notice && <p className="pv-tilt-notice" role="status">{notice}</p>}
    </>
  );
}
