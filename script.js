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

// 證照展示：舞台釘在畫面上，依捲動進度驅動每張證書的登場與退場
// 沒有 JS、偏好減少動態、或視窗太矮時不啟用，版面退回並排卡片
const certs = document.querySelector('#certs');
if (certs) {
  const track = certs.querySelector('.certs-track');
  const stage = certs.querySelector('.certs-stage');
  const items = [...certs.querySelectorAll('.cert')];
  const dots = [...certs.querySelectorAll('.certs-dots li')];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const tall = window.matchMedia('(min-height: 560px)');
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const smooth = (x) => x * x * (3 - 2 * x);
  let pinned = false;
  let certTicking = false;

  function renderCerts() {
    certTicking = false;
    if (!pinned) return;
    const total = track.offsetHeight - stage.offsetHeight;
    const g = clamp(-track.getBoundingClientRect().top / total) * items.length;
    items.forEach((el, i) => {
      const t = g - i;
      // 第一張一開始就完整顯示；最後一張不退場
      // 前一張先退場（t 0.5→0.8），下一張稍後才進場（t -0.3→0），中間只留很短的重疊
      const enter = i === 0 ? 1 : smooth(clamp((t + 0.3) / 0.3));
      const exit = i === items.length - 1 ? 0 : smooth(clamp((t - 0.5) / 0.3));
      el.style.setProperty('--e', enter.toFixed(3));
      el.style.setProperty('--x', exit.toFixed(3));
    });
    const active = Math.min(items.length - 1, Math.max(0, Math.floor(g + 0.25)));
    stage.dataset.hue = items[active].dataset.hue;
    dots.forEach((d, i) => d.classList.toggle('on', i === active));
  }

  function requestCerts() {
    if (!certTicking) {
      certTicking = true;
      requestAnimationFrame(renderCerts);
    }
  }

  function setMode() {
    pinned = !reduce.matches && tall.matches;
    certs.classList.toggle('pinned', pinned);
    certs.style.setProperty('--count', items.length);
    if (!pinned) {
      items.forEach((el) => {
        el.style.removeProperty('--e');
        el.style.removeProperty('--x');
      });
    }
    renderCerts();
  }

  window.addEventListener('scroll', requestCerts, { passive: true });
  window.addEventListener('resize', requestCerts);
  reduce.addEventListener('change', setMode);
  tall.addEventListener('change', setMode);
  setMode();
}

// 作品卡片列：左右箭頭一次捲一張，捲到頭時停用對應箭頭
// 沒有 JS 時箭頭保持隱藏，卡片列仍可用觸控或鍵盤左右捲動
const rail = document.querySelector('.rail');
const railNav = document.querySelector('.rail-nav');
if (rail && railNav) {
  const prev = railNav.querySelector('[data-dir="-1"]');
  const next = railNav.querySelector('[data-dir="1"]');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function updateRail() {
    const max = rail.scrollWidth - rail.clientWidth;
    prev.disabled = rail.scrollLeft <= 2;
    next.disabled = rail.scrollLeft >= max - 2;
    railNav.hidden = max <= 2; // 全部卡片都放得下時不需要箭頭
  }

  railNav.addEventListener('click', (e) => {
    const btn = e.target.closest('.rail-btn');
    if (!btn) return;
    const card = rail.querySelector('.work');
    const gap = parseFloat(getComputedStyle(rail.firstElementChild).columnGap) || 0;
    rail.scrollBy({
      left: Number(btn.dataset.dir) * (card.offsetWidth + gap),
      behavior: motion.matches ? 'auto' : 'smooth',
    });
  });
  rail.addEventListener('scroll', updateRail, { passive: true });
  window.addEventListener('resize', updateRail);
  updateRail();
}
