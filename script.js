const flowerLayer = document.querySelector("#flowers");
const grassLayer = document.querySelector("#grass");
const windButton = document.querySelector("#windButton");
const root = document.documentElement;

const palettes = ["#f26f3a", "#f5be3d", "#df7894", "#fff9e9", "#a85b77"];
const flowerCount = window.innerWidth < 560 ? 18 : 30;
const grassCount = window.innerWidth < 560 ? 74 : 130;

function seeded(index, salt = 0) {
  const value = Math.sin(index * 9283.31 + salt * 77.13) * 43758.5453;
  return value - Math.floor(value);
}

function makeBloom() {
  const bloom = document.createElement("span");
  bloom.className = "bloom";

  for (let petalIndex = 0; petalIndex < 8; petalIndex += 1) {
    const petal = document.createElement("i");
    petal.className = "petal";
    bloom.appendChild(petal);
  }

  const center = document.createElement("i");
  center.className = "flower-center";
  bloom.appendChild(center);
  return bloom;
}

function plantFlowers() {
  const fragment = document.createDocumentFragment();

  for (let index = 0; index < flowerCount; index += 1) {
    const flower = document.createElement("span");
    const isSmall = seeded(index, 3) > 0.57;
    const featured = index === 7 || index === 19;
    const left = 2 + seeded(index, 2) * 96;
    const height = featured ? 285 : 118 + seeded(index, 4) * 130;
    const scale = featured ? 1.15 : 0.58 + seeded(index, 6) * 0.48;
    const color = featured ? "#f26f3a" : palettes[Math.floor(seeded(index, 8) * palettes.length)];

    flower.className = `flower${isSmall ? " small" : ""}${featured ? " featured" : ""}`;
    flower.style.setProperty("--left", `${left.toFixed(2)}%`);
    flower.style.setProperty("--height", `${height.toFixed(0)}px`);
    flower.style.setProperty("--scale", scale.toFixed(2));
    flower.style.setProperty("--lean", `${(-5 + seeded(index, 10) * 10).toFixed(2)}deg`);
    flower.style.setProperty("--delay", `${(-seeded(index, 12) * 4).toFixed(2)}s`);
    flower.style.setProperty("--flower-color", color);
    flower.style.setProperty("--z", Math.floor(8 + seeded(index, 14) * 18));

    const sway = document.createElement("span");
    sway.className = "flower-sway";
    const stem = document.createElement("i");
    stem.className = "stem";
    sway.append(stem, makeBloom());
    flower.appendChild(sway);
    fragment.appendChild(flower);
  }

  flowerLayer.appendChild(fragment);
}

function growGrass() {
  const fragment = document.createDocumentFragment();

  for (let index = 0; index < grassCount; index += 1) {
    const blade = document.createElement("i");
    blade.className = "grass-blade";
    blade.style.setProperty("--left", `${seeded(index, 21) * 100}%`);
    blade.style.setProperty("--height", `${45 + seeded(index, 23) * 150}px`);
    blade.style.setProperty("--width", `${2 + seeded(index, 25) * 5}px`);
    blade.style.setProperty("--skew", `${-14 + seeded(index, 27) * 28}deg`);
    blade.style.setProperty("--rotate", `${-13 + seeded(index, 29) * 26}deg`);
    blade.style.setProperty("--delay", `${-seeded(index, 31) * 3}s`);
    blade.style.setProperty("--opacity", `${0.45 + seeded(index, 33) * 0.5}`);
    blade.style.setProperty("--blade-color", seeded(index, 35) > 0.52 ? "#254c34" : "#557846");
    fragment.appendChild(blade);
  }

  grassLayer.appendChild(fragment);
}

function setWindFromPointer(event) {
  const normalized = (event.clientX / window.innerWidth - 0.5) * 2;
  root.style.setProperty("--wind-left", `${(normalized * -1).toFixed(2)}deg`);
  root.style.setProperty("--wind-right", `${(normalized * 2.8).toFixed(2)}deg`);
}

function scatterPollen() {
  const total = window.innerWidth < 560 ? 9 : 16;

  for (let index = 0; index < total; index += 1) {
    const speck = document.createElement("i");
    speck.className = "pollen";
    speck.style.left = `${58 + Math.random() * 30}%`;
    speck.style.top = `${48 + Math.random() * 29}%`;
    speck.style.setProperty("--travel-x", `${70 + Math.random() * 190}px`);
    speck.style.setProperty("--travel-y", `${-70 + Math.random() * 85}px`);
    speck.style.animationDelay = `${Math.random() * 0.22}s`;
    document.body.appendChild(speck);
    speck.addEventListener("animationend", () => speck.remove(), { once: true });
  }
}

let gustTimer;

function triggerGust() {
  window.clearTimeout(gustTimer);
  root.style.setProperty("--gust-angle", "5deg");
  root.style.setProperty("--sway-duration", "3.1s");
  root.style.setProperty("--grass-duration", "2.4s");
  windButton.setAttribute("aria-pressed", "true");
  scatterPollen();

  gustTimer = window.setTimeout(() => {
    root.style.setProperty("--gust-angle", "0deg");
    root.style.setProperty("--sway-duration", "4.2s");
    root.style.setProperty("--grass-duration", "3.2s");
    windButton.setAttribute("aria-pressed", "false");
  }, 2200);
}

plantFlowers();
growGrass();

window.addEventListener("pointermove", setWindFromPointer, { passive: true });
windButton.addEventListener("click", triggerGust);

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", () => {
    if (link.getAttribute("href") === "#kuntum") {
      triggerGust();
    }
  });
});
