import { burst, hide, still } from "./box.js";

const $ = (id) => document.getElementById(id);
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const guide = $("guide");
$("how").onclick = () => guide.showModal();
guide.addEventListener("click", (event) => {
  if (event.target !== guide) return;
  const r = guide.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) guide.close();
});

const languages = document.querySelector(".languages");
languages.querySelector('[data-lang="' + spoken + '"]').setAttribute("aria-current", "page");
document.addEventListener("pointerdown", (event) => {
  if (!languages.contains(event.target)) languages.open = false;
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && languages.open) {
    languages.open = false;
    languages.querySelector("summary").focus();
  }
});

// The pet herself: the app's own code, sitting in a box on the page.
const stage = $("stage");
const canvas = $("pet");
const note = $("note");
const REACH = 14;
const SEAT = 0.52;
let ratio = 1;
function measure() {
  const page = stage.getBoundingClientRect();
  const unit = Math.min((page.width - 12) / 3.4, (page.height - 8) / 2.15);
  stage.style.setProperty("--unit", `${unit}px`);
  ratio = Math.min(devicePixelRatio || 1, 2);
  return {
    size: [Math.round(page.width * ratio), Math.round(page.height * ratio)],
    scale: unit * ratio,
    floor: unit * SEAT * ratio,
  };
}
measure();
document.fonts.ready.then(measure);

let pet;
new ResizeObserver(() => {
  const next = measure();
  if (!pet) return;
  [canvas.width, canvas.height] = next.size;
  pet.resize(...next.size, next.scale, next.floor);
}).observe(stage);

async function wake() {
  const { default: load, Stage } = await import("./pet/migu_web.js");
  await load();
  await document.fonts.ready;
  const first = measure();
  [canvas.width, canvas.height] = first.size;
  pet = await Stage.open(canvas, 7, first.scale, first.floor);

  const clock = () => performance.now() / 1000;
  let held = null;
  let over = false;
  // Inside the closed box she keeps quiet and can't be touched.
  let out = true;
  let running = out;
  const at = (event) => {
    const r = canvas.getBoundingClientRect();
    return [(event.clientX - r.left) * ratio, (event.clientY - r.top) * ratio];
  };
  const inside = ([x, y]) => x >= 0 && y >= 0 && x < canvas.width && y < canvas.height;
  // The front of the box hides her legs.
  const covered = (event) => event.target instanceof Element && event.target.closest("a, button, .card");
  const reach = (event) => (event.pointerType === "mouse" ? 0 : REACH * ratio);
  const away = () => {
    if (over) pet.leave();
    over = false;
    held = null;
    stage.classList.remove("on-her", "holding");
  };
  addEventListener("pointermove", (event) => {
    if (!out || (held !== null && event.pointerId !== held)) return;
    const p = at(event);
    if (held === null && !inside(p)) return away();
    over = true;
    pet.hover(...p, clock());
    if (event.pointerType === "mouse" && held === null) {
      stage.classList.toggle("on-her", !covered(event) && pet.touches(...p, 0));
    }
  });
  stage.addEventListener("pointerdown", (event) => {
    if (!out || event.button !== 0 || held !== null || covered(event)) return;
    const p = at(event);
    if (!pet.touches(...p, reach(event))) return;
    event.preventDefault();
    held = event.pointerId;
    over = true;
    stage.setPointerCapture(held);
    stage.classList.add("holding");
    pet.press(...p, reach(event), clock());
  });
  const drop = (event) => {
    if (event.pointerId === held) {
      pet.release(clock());
      held = null;
      stage.classList.remove("holding");
    }
    if (event.pointerType !== "mouse") away();
  };
  addEventListener("pointerup", drop);
  addEventListener("pointercancel", () => away());
  document.addEventListener("mouseleave", () => { if (held === null) away(); });
  // Holding her must not bring up the system's own touch menus.
  stage.addEventListener("touchstart", (event) => {
    const finger = event.changedTouches[0];
    if (out && !covered(event) && pet.touches(...at(finger), REACH * ratio)) event.preventDefault();
  }, { passive: false });

  let visible = true;
  let last = clock();
  let request = 0;
  const tick = () => {
    request = 0;
    const now = clock();
    if (running) pet.frame(Math.min(now - last, 0.1), now);
    last = now;
    run();
  };
  const run = () => {
    if (visible && !document.hidden && !request) request = requestAnimationFrame(tick);
  };
  const resume = () => { last = clock(); run(); };
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) away();
    resume();
  }).observe(canvas);
  document.addEventListener("visibilitychange", resume);
  pet.frame(0, clock());
  stage.classList.add("alive");
  resume();
  note.textContent = say.pet;
  if (calm.matches) return;
  pet.wave();

  const appear = async () => {
    await burst(() => { running = true; });
    out = true;
    pet.wave();
  };
  // Knock on the box, and she does it again.
  let seed = 7;
  const replay = stage.querySelector(".replay");
  replay.hidden = false;
  replay.addEventListener("click", async () => {
    if (!out || held !== null) return;
    away();
    out = false;
    await hide();
    running = false;
    pet.restart(++seed);
    pet.frame(0, clock());
    await appear();
  });
}

// Show the portrait while WASM loads and keep it on devices without WebGL.
still();
const start = () => {
  note.textContent = say.asleep;
  wake().catch(() => { note.textContent = say.asleep; });
};
if (calm.matches) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = say.wake;
  button.onclick = start;
  note.replaceChildren(button);
} else {
  start();
}
