// 錨點平滑捲動交給 CSS（html { scroll-behavior: smooth }）。
// 不攔截 click：讓瀏覽器原生處理錨點，鍵盤焦點與網址 hash 才會跟著移動。

// 導覽列：依捲動位置高亮目前區塊，並標示 aria-current
const navLinks = [...document.querySelectorAll('.nav a')];
const sections = navLinks
  .map((a) => document.querySelector(a.getAttribute('href')))
  .filter(Boolean);

function setActive(id) {
  navLinks.forEach((a) => {
    const on = a.getAttribute('href') === `#${id}`;
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
}

function atBottom() {
  return window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
}

let ticking = false;
function updateNav() {
  ticking = false;
  const line = window.innerHeight * 0.4; // 視窗上方 40% 處的水平線
  let current = sections[0];
  sections.forEach((s) => {
    if (s.getBoundingClientRect().top <= line) current = s;
  });
  // 最後一個區塊很短，捲到底時直接視為目前區塊
  if (atBottom()) current = sections[sections.length - 1];
  setActive(current.id);
}

window.addEventListener(
  'scroll',
  () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateNav);
    }
  },
  { passive: true }
);
window.addEventListener('resize', updateNav);
updateNav();

// 捲動進入畫面時淡入
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
