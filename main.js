/* ------------------------------------------------------------------
   SETTINGS. These are the only lines you need to change.
   ------------------------------------------------------------------ */
const STEAM_LIVE = false;   // set to true when the Steam page is public
const STEAM_URL = "https://store.steampowered.com/app/6021630/";
const YOUTUBE_ID = "K2kB7Dpe6UU";  // the part after "watch?v=", for example "abc123DEF45". Empty: no trailer on the page
const CONTACT_EMAIL = "press@apocalypseimminent.com";  // shown on the main page and in the press kit
/* ------------------------------------------------------------------ */

const all = (selector) => document.querySelectorAll(selector);

/* Steam button: plain text until the store page is public. */
if (STEAM_LIVE) {
  all("[data-steam]").forEach((pending) => {
    const link = document.createElement("a");
    link.className = "button";
    link.href = STEAM_URL;
    link.textContent = "Wishlist on Steam";
    pending.replaceWith(link);
  });
  all("[data-steam-date], [data-steam-live]").forEach((part) => { part.hidden = false; });
}

/* Contact address. */
if (CONTACT_EMAIL) {
  all("[data-contact]").forEach((slot) => {
    const link = document.createElement("a");
    link.href = "mailto:" + CONTACT_EMAIL;
    link.textContent = CONTACT_EMAIL;
    slot.replaceChildren(link);
  });
}

/* Trailer: nothing is requested from YouTube until the visitor presses play. */
const trailer = document.querySelector("[data-trailer]");
if (trailer && YOUTUBE_ID) {
  document.querySelector("[data-trailer-section]").hidden = false;
  const play = document.createElement("button");
  play.type = "button";
  play.className = "trailer-play";
  play.append(...trailer.childNodes);
  trailer.append(play);

  play.addEventListener("click", () => {
    const frame = document.createElement("iframe");
    frame.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(YOUTUBE_ID) + "?autoplay=1&rel=0";
    frame.title = "Apocalypse Imminent trailer";
    frame.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    trailer.replaceChildren(frame);
    frame.focus();
  });
}

/* Screenshot viewer. Without JavaScript the links open the pictures directly. */
const viewer = document.querySelector("[data-viewer]");
const shots = [...all("[data-shots] a")];
if (viewer && shots.length && viewer.showModal) {
  const stage = viewer.querySelector("[data-stage]");
  const count = viewer.querySelector("[data-count]");
  let current = 0;

  const show = (index) => {
    current = (index + shots.length) % shots.length;
    const picture = shots[current].querySelector("picture").cloneNode(true);
    picture.querySelector("img").loading = "eager";
    stage.replaceChildren(picture);
    count.textContent = `${current + 1} of ${shots.length}`;
  };

  shots.forEach((link, index) => {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      show(index);
      viewer.showModal();
    });
  });

  viewer.querySelector("[data-prev]").addEventListener("click", () => show(current - 1));
  viewer.querySelector("[data-next]").addEventListener("click", () => show(current + 1));
  viewer.querySelector("[data-close]").addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", (event) => {
    if (event.target === viewer || event.target === stage) viewer.close();
  });
  viewer.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") show(current - 1);
    if (event.key === "ArrowRight") show(current + 1);
  });
  viewer.addEventListener("close", () => shots[current].focus());
}
