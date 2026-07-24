export async function fireStreakBurst(x: number, y: number) {
  const mojs = (await import("@mojs/core")).default;

  const burst = new mojs.Burst({
    left: x,
    top: y,
    radius: { 4: 60 },
    count: 8,
    children: {
      shape: "circle",
      radius: { 6: 0 },
      fill: ["#b3502a", "#e08a5f", "#f0ddd1"],
      duration: 700,
      easing: "quad.out",
    },
  });

  const heart = new mojs.Html({
    el: makeHeartEl(),
    left: x,
    top: y,
    y: { 0: -28 },
    scale: { 0.4: 1.1, easing: "elastic.out" },
    opacity: { 1: 0, delay: 200 },
    duration: 900,
    isShowStart: true,
  });

  burst.play();
  heart.play();

  setTimeout(() => heart.el?.remove(), 1000);
}

function makeHeartEl(): HTMLElement {
  const el = document.createElement("div");
  el.textContent = "🔥";
  el.style.position = "fixed";
  el.style.fontSize = "20px";
  el.style.pointerEvents = "none";
  el.style.zIndex = "9999";
  document.body.appendChild(el);
  return el;
}
