/* ============================================================
   nvx — main.js
   Clock, marquee, reveal-on-scroll, custom cursor.
   ============================================================ */

/* ---------- CLOCK ---------- */
function tick() {
  const now = new Date();
  const hh = pad(now.getHours());
  const mm = pad(now.getMinutes());
  const ss = pad(now.getSeconds());
  const clock = document.getElementById('clock');
  if (clock) clock.textContent = hh + ':' + mm + ':' + ss;
  const dt = document.getElementById('localtime');
  if (dt) dt.textContent = hh + ':' + mm + ' LT';
}
function pad(n) { return String(n).padStart(2, '0'); }

/* ---------- MARQUEE ---------- */
function marquee() {
  const track = document.querySelector('.marquee-track');
  if (!track) return;
  const dup = track.cloneNode(true);
  track.parentNode.appendChild(dup);
  const width = function () { return track.scrollWidth / 2; };
  document.documentElement.style.setProperty('--mqw', width() + 'px');
  document.body.style.setProperty('--mqw', width() + 'px');
}

/* ---------- REVEAL ---------- */
let revealObserver = null;
function observeReveals() {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          revealObserver.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
  }
  document.querySelectorAll('.reveal:not(.in)').forEach((el) => revealObserver.observe(el));
}

/* ---------- CURSOR ---------- */
function cursorFollow() {
  const cursor = document.getElementById('cursor');
  if (!cursor) return;
  document.addEventListener('mouseover', (e) => {
    const linked = e.target.closest('a, button, .work-item');
    document.body.classList.toggle('mouse-on-link', !!linked);
  });
  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  });
}