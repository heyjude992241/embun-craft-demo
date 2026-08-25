const flowerLayer = document.querySelector("#flowers");
const grassLayer = document.querySelector("#grass");
const butterfly = document.querySelector("#butterfly");
const root = document.documentElement;

const flowers = [
  { left: 4, height: 178, scale: 0.72, type: "buttercup", color: "#f0b735", z: 16 },
  { left: 11, height: 258, scale: 0.93, type: "cosmos", color: "#ee7055", z: 12 },
  { left: 19, height: 162, scale: 0.68, type: "daisy", color: "#fffdf3", z: 20, optional: true },
  { left: 27, height: 222, scale: 0.82, type: "tulip", color: "#de6686", z: 15 },
  { left: 36, height: 298, scale: 1.04, type: "daisy", color: "#fffdf3", z: 13 },
  { left: 45, height: 182, scale: 0.74, type: "lavender", color: "#7766a7", z: 21, optional: true },
  { left: 53, height: 245, scale: 0.92, type: "poppy", color: "#e95740", z: 17 },
  { left: 62, height: 170, scale: 0.66, type: "buttercup", color: "#f3c542", z: 22, optional: true },
  { left: 70, height: 282, scale: 1, type: "cosmos", color: "#e3819b", z: 14 },
  { left: 79, height: 196, scale: 0.76, type: "tulip", color: "#f0a23e", z: 20 },
  { left: 87, height: 310, scale: 1.08, type: "lavender", color: "#715b9c", z: 11 },
  { left: 95, height: 218, scale: 0.83, type: "poppy", color: "#f06a45", z: 18, optional: true }
];

const petalCounts = {
  cosmos: 8,
  daisy: 12,
  poppy: 4,
  buttercup: 5
};

function makeRadialBloom(type) {
  const bloom = document.createElement("span");
  bloom.className = "bloom";
  const count = petalCounts[type];

  for (let index = 0; index < count; index += 1) {
    const petal = document.createElement("i");
    petal.className = "radial-petal";
    petal.style.setProperty("--rotation", `${(360 / count) * index}deg`);
    bloom.appendChild(petal);
  }

  const core = document.createElement("i");
  core.className = "flower-core";
  bloom.appendChild(core);
  return bloom;
}

function makeTulip() {
  const bloom = document.createElement("span");
  bloom.className = "bloom";
  const cup = document.createElement("i");
  cup.className = "tulip-cup";
  bloom.appendChild(cup);
  return bloom;
}

function makeLavender() {
  const bloom = document.createElement("span");
  bloom.className = "bloom";
  const buds = [
    [7, 29, -18], [15, 19, 16], [23, 31, -15],
    [31, 18, 14], [39, 30, -17], [47, 20, 12]
  ];

  buds.forEach(([top, left, rotate]) => {
    const bud = document.createElement("i");
    bud.className = "lavender-bud";
    bud.style.setProperty("--bud-top", `${top}px`);
    bud.style.setProperty("--bud-left", `${left}px`);
    bud.style.setProperty("--bud-rotate", `${rotate}deg`);
    bloom.appendChild(bud);
  });

  return bloom;
}

function createFlower(config, index) {
  const flower = document.createElement("span");
  flower.className = `flower type-${config.type}${config.optional ? " optional" : ""}`;
  flower.style.setProperty("--left", `${config.left}%`);
  flower.style.setProperty("--height", `${config.height}px`);
  flower.style.setProperty("--scale", config.scale);
  flower.style.setProperty("--flower-color", config.color);
  flower.style.setProperty("--z", config.z);
  flower.style.setProperty("--lean", `${-4 + (index % 5) * 1.7}deg`);
  flower.style.setProperty("--delay", `${-(index * 0.37).toFixed(2)}s`);

  const sway = document.createElement("span");
  sway.className = "flower-sway";

  const stem = document.createElement("i");
  stem.className = "stem";
  const leafA = document.createElement("i");
  leafA.className = "leaf leaf-a";
  const leafB = document.createElement("i");
  leafB.className = "leaf leaf-b";

  let bloom;
  if (config.type === "tulip") bloom = makeTulip();
  else if (config.type === "lavender") bloom = makeLavender();
  else bloom = makeRadialBloom(config.type);

  sway.append(stem, leafA, leafB, bloom);
  flower.appendChild(sway);
  return flower;
}

function plantGarden() {
  const fragment = document.createDocumentFragment();
  flowers.forEach((flower, index) => fragment.appendChild(createFlower(flower, index)));
  flowerLayer.appendChild(fragment);

  const landingBloom = flowerLayer.children[8]?.querySelector(".bloom");
  if (landingBloom) landingBloom.appendChild(butterfly);
}

function growGrass() {
  const fragment = document.createDocumentFragment();
  const count = window.innerWidth < 620 ? 38 : 62;

  for (let index = 0; index < count; index += 1) {
    const blade = document.createElement("i");
    const variation = (index * 47) % 101;
    blade.className = "grass-blade";
    blade.style.setProperty("--left", `${(index / (count - 1)) * 100}%`);
    blade.style.setProperty("--height", `${48 + (variation % 92)}px`);
    blade.style.setProperty("--width", `${2 + (index % 4)}px`);
    blade.style.setProperty("--rotate", `${-13 + (variation % 27)}deg`);
    blade.style.setProperty("--delay", `${-((index % 13) * 0.23).toFixed(2)}s`);
    blade.style.setProperty("--opacity", `${0.45 + (index % 5) * 0.09}`);
    blade.style.setProperty("--blade-color", index % 3 === 0 ? "#28563b" : "#5f884b");
    fragment.appendChild(blade);
  }

  grassLayer.appendChild(fragment);
}

function updateWind(event) {
  const direction = (event.clientX / window.innerWidth - 0.5) * 2;
  root.style.setProperty("--wind-a", `${(direction * -0.8).toFixed(2)}deg`);
  root.style.setProperty("--wind-b", `${(direction * 2.5).toFixed(2)}deg`);
}

function scatterPollen() {
  const total = window.innerWidth < 620 ? 7 : 11;

  for (let index = 0; index < total; index += 1) {
    const pollen = document.createElement("i");
    pollen.className = "pollen";
    pollen.style.left = `${15 + Math.random() * 70}%`;
    pollen.style.top = `${58 + Math.random() * 25}%`;
    pollen.style.setProperty("--travel-x", `${65 + Math.random() * 160}px`);
    pollen.style.setProperty("--travel-y", `${-60 + Math.random() * 70}px`);
    pollen.style.animationDelay = `${Math.random() * 0.18}s`;
    document.body.appendChild(pollen);
    pollen.addEventListener("animationend", () => pollen.remove(), { once: true });
  }
}

let gustTimer;
let butterflyTimer;
let flightEndTimer;
let flightAnimation;

function restButterfly(delay = 4200) {
  butterfly.classList.remove("is-flying");
  butterfly.classList.add("is-resting");
  flightAnimation = null;
  window.clearTimeout(butterflyTimer);
  window.clearTimeout(flightEndTimer);

  butterflyTimer = window.setTimeout(takeFlight, delay);
}

function takeFlight() {
  if (flightAnimation || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  window.clearTimeout(butterflyTimer);
  butterfly.classList.remove("is-resting");
  butterfly.classList.add("is-flying");

  flightAnimation = butterfly.animate(
    [
      { transform: "translate(0, 0) rotate(-7deg)" },
      { transform: "translate(-56px, -48px) rotate(-18deg)", offset: 0.14 },
      { transform: "translate(-145px, -76px) rotate(8deg)", offset: 0.31 },
      { transform: "translate(-88px, -137px) rotate(19deg)", offset: 0.48 },
      { transform: "translate(46px, -105px) rotate(5deg)", offset: 0.66 },
      { transform: "translate(72px, -38px) rotate(-15deg)", offset: 0.82 },
      { transform: "translate(0, 0) rotate(-7deg)" }
    ],
    { duration: 7600, easing: "cubic-bezier(.45,.05,.35,1)", fill: "none" }
  );

  flightEndTimer = window.setTimeout(() => restButterfly(4800), 7600);
}

function triggerGust() {
  window.clearTimeout(gustTimer);
  root.style.setProperty("--gust", "5deg");
  root.style.setProperty("--sway-speed", "3.4s");
  scatterPollen();
  takeFlight();

  gustTimer = window.setTimeout(() => {
    root.style.setProperty("--gust", "0deg");
    root.style.setProperty("--sway-speed", "4.8s");
  }, 2100);
}

plantGarden();
growGrass();
restButterfly(2600);

window.addEventListener("pointermove", updateWind, { passive: true });
