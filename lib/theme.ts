export type Theme = "light" | "dark";

const KEY = "theme";
const EVENT = "themechange";
let latest = 0;
/** Mode yang dituju; bisa mendahului tampilan karena transisi menunggu satu frame. */
let target: Theme | null = null;

/** Dijalankan di <head> sebelum halaman digambar, supaya tidak ada kedipan warna. */
export const themeScript = `(function(){var t;try{t=localStorage.getItem("${KEY}")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t})()`;

export const getTheme = (): Theme =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light";

export function onThemeChange(listener: () => void) {
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}

function apply(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  window.dispatchEvent(new Event(EVENT));
}

/** Mode baru membuka sebagai lingkaran dari tombol; seluruh halaman berganti dalam satu lapisan. */
export function switchTheme(origin: HTMLElement) {
  const next: Theme = (target ?? getTheme()) === "dark" ? "light" : "dark";
  target = next;
  try {
    localStorage.setItem(KEY, next);
  } catch {
    // Penyimpanan diblokir: mode tetap berganti, hanya tidak diingat.
  }

  const root = document.documentElement;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Transisi warna tiap elemen dimatikan agar tidak ada yang tertinggal.
  root.classList.add("theme-switching");
  const turn = ++latest;
  const done = () => {
    if (turn === latest) root.classList.remove("theme-switching");
  };

  if (still || !document.startViewTransition) {
    apply(next);
    requestAnimationFrame(() => requestAnimationFrame(done));
    return;
  }

  const box = origin.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const transition = document.startViewTransition(() => apply(next));
  transition.ready
    .then(() =>
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${Math.ceil(radius) + 2}px at ${x}px ${y}px)`] },
        { duration: 650, easing: "cubic-bezier(0.6, 0, 0.2, 1)", fill: "both", pseudoElement: "::view-transition-new(root)" },
      ),
    )
    .catch(() => {
      // Transisi dilewati browser (misalnya klik beruntun); mode tetap sudah berganti.
    });
  transition.finished.finally(done);
}
