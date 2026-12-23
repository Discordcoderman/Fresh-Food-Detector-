const freshBtn = document.getElementById("fresh-btn");
const spoiledBtn = document.getElementById("spoiled-btn");
const result = document.getElementById("result");
const picture = document.getElementById("picture");
const label = document.getElementById("label");
const title = document.getElementById("title");
const message = document.getElementById("message");
const facts = document.getElementById("facts");

const freshArt = `
  <svg viewBox="0 0 160 160" aria-hidden="true">
    <circle cx="80" cy="80" r="74" fill="#ffe3d1"/>
    <path d="M80 43c-7-12-23-17-34-13 4 9 12 15 22 17-16 2-32 14-36 34-5 27 14 47 48 47s53-20 48-47c-4-20-20-32-36-34 10-2 18-8 22-17-11-4-27 1-34 13Z" fill="#ff6a1a" stroke="#2b1a0f" stroke-width="5" stroke-linejoin="round"/>
    <path d="M80 43c2 8 2 16 0 23" fill="none" stroke="#2b1a0f" stroke-width="5" stroke-linecap="round"/>
    <path d="M76 37c-12 2-21 9-24 17 12 2 22-3 27-12M84 37c12 2 21 9 24 17-12 2-22-3-27-12" fill="#a9c46c" stroke="#2b1a0f" stroke-width="5" stroke-linejoin="round"/>
  </svg>`;

const spoiledArt = `
  <svg viewBox="0 0 160 160" aria-hidden="true">
    <circle cx="80" cy="80" r="74" fill="#efe9e2"/>
    <path d="M26 56h108l-11 75H37L26 56Z" fill="#ddd6cd" stroke="#2b1a0f" stroke-width="5" stroke-linejoin="round"/>
    <path d="M26 56 18 41h124l-8 15H26Z" fill="#f8f5f0" stroke="#2b1a0f" stroke-width="5" stroke-linejoin="round"/>
    <path d="M42 68h76l-8 52H50l-8-52Z" fill="#c9c0b4" stroke="#2b1a0f" stroke-width="4" stroke-linejoin="round"/>
    <path d="M48 77c4-14 22-20 32-10 8-10 26-4 30 10 4 14-8 26-20 24-6 6-16 6-22 0-12 2-24-10-20-24Z" fill="#f3e4bc" stroke="#2b1a0f" stroke-width="5" stroke-linejoin="round"/>
    <path d="M58 85c2 8 8 12 16 12M99 80c2 8-2 16-8 20" fill="none" stroke="#2b1a0f" stroke-width="4" stroke-linecap="round"/>
    <path d="M108 27c6-6 12-6 16 0M118 43c6-2 10 0 12 6" fill="none" stroke="#ff6a1a" stroke-width="5" stroke-linecap="round"/>
  </svg>`;

const idleArt = `
  <svg viewBox="0 0 160 160" aria-hidden="true">
    <circle cx="80" cy="80" r="74" fill="#fff1e6"/>
    <text x="80" y="102" text-anchor="middle" font-size="72" font-weight="bold" fill="#ff6a1a" font-family="Arial, sans-serif">?</text>
  </svg>`;

function showResult(type) {
  if (type === "fresh") {
    result.className = "result fresh";
    picture.innerHTML = freshArt;
    label.textContent = "Fresh Food";
    title.textContent = "This food is fresh!";
    message.textContent = "It looks normal and is safe to eat. Wash it first and enjoy it soon.";
    facts.innerHTML = `
      <li>Bright colour and firm texture</li>
      <li>Normal smell, no mold or slime</li>
      <li>Store it in a cool place</li>`;
  } else {
    result.className = "result spoiled";
    picture.innerHTML = spoiledArt;
    label.textContent = "Spoiled Food";
    title.textContent = "Throw this food away!";
    message.textContent = "This food has gone bad. Do not eat it, even if it looks okay after reheating.";
    facts.innerHTML = `
      <li>Bad or sour smell</li>
      <li>Slimy, soft, or moldy spots</li>
      <li>Put it in the bin and wash your hands</li>`;
  }

  freshBtn.classList.toggle("active", type === "fresh");
  spoiledBtn.classList.toggle("active", type === "spoiled");
  freshBtn.setAttribute("aria-pressed", String(type === "fresh"));
  spoiledBtn.setAttribute("aria-pressed", String(type === "spoiled"));
}

freshBtn.addEventListener("click", function () {
  showResult("fresh");
});

spoiledBtn.addEventListener("click", function () {
  showResult("spoiled");
});

// Start with the question mark picture
result.className = "result";
picture.innerHTML = idleArt;
