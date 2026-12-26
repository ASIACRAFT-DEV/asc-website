// =====================================================================
//  RuneBlock pages: the main theme, with an on/off button.
//
//  Browsers refuse to play sound before the visitor has clicked, tapped or
//  pressed a key, so the theme tries to start at once and otherwise starts at
//  the first of those. The choice (on/off) is remembered; the position carries
//  over from page to page. Paused while the tab is in the background.
// =====================================================================
(function () {
  if (/jsdom/i.test(navigator.userAgent)) return; // the static build has no sound

  const SRC = new URL('assets/runeblock/music/main-theme.mp3', document.currentScript.src).href;
  const VOLUME = 0.35;
  const PREF = 'rb-music', POS = 'rb-music-pos';
  const read = (store, key) => { try { return store().getItem(key); } catch (e) { return null; } };
  const write = (store, key, value) => { try { store().setItem(key, value); } catch (e) { /* private mode */ } };
  const local = () => window.localStorage, session = () => window.sessionStorage;

  const saveData = !!(navigator.connection && navigator.connection.saveData);
  const pref = read(local, PREF);
  let wanted = pref ? pref === 'on' : !saveData;
  let audio = null, fade = 0;
  let video = false; // the trailer is playing: stay quiet until the visitor asks for music again

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'rb-music';
  btn.innerHTML = '<span aria-hidden="true">♪</span> <span class="rb-music-text"></span>';
  document.body.appendChild(btn);

  function draw() {
    const on = !!audio && !audio.paused;
    btn.classList.toggle('on', on);
    btn.setAttribute('aria-label', on ? 'Turn the music off' : 'Play the RuneBlock main theme');
    btn.querySelector('.rb-music-text').textContent = on ? 'Music on' : 'Play music';
  }

  function load() {
    if (audio) return;
    audio = new Audio();
    audio.preload = 'auto';
    audio.loop = true;
    audio.src = SRC;
    const pos = parseFloat(read(session, POS));
    if (pos > 0) audio.addEventListener('loadedmetadata', () => { if (pos < audio.duration) audio.currentTime = pos; }, { once: true });
    audio.addEventListener('play', draw);
    audio.addEventListener('pause', draw);
  }

  function start() {
    load();
    clearInterval(fade);
    audio.volume = 0;
    return audio.play().then(() => {
      if (video) { stop(); return; }
      disarm();
      clearInterval(fade); // pointerup and click can both get here
      fade = setInterval(() => {
        audio.volume = Math.min(VOLUME, audio.volume + VOLUME / 30);
        if (audio.volume >= VOLUME) clearInterval(fade);
      }, 50);
    });
  }

  function stop() {
    clearInterval(fade);
    if (audio) audio.pause();
  }

  // First click, tap or key press on the page (the button handles its own).
  const FIRST = ['pointerup', 'click', 'keydown'];
  function onFirst(e) {
    if (btn.contains(e.target) || !wanted || video) return;
    if (e.target.closest && e.target.closest('.rb-trailer')) return;
    start().catch(() => {});
  }
  function arm() { FIRST.forEach((t) => document.addEventListener(t, onFirst, { passive: true })); }
  function disarm() { FIRST.forEach((t) => document.removeEventListener(t, onFirst)); }

  btn.addEventListener('click', () => {
    wanted = !(audio && !audio.paused);
    video = false;
    write(local, PREF, wanted ? 'on' : 'off');
    if (wanted) start().catch(() => {}); else { disarm(); stop(); }
  });

  document.addEventListener('visibilitychange', () => {
    if (!audio) return;
    if (document.hidden) stop(); else if (wanted && !video) start().catch(() => {});
  });
  document.addEventListener('rb-video', () => { video = true; disarm(); stop(); });
  window.addEventListener('pagehide', () => { if (audio) write(session, POS, String(audio.currentTime)); });

  draw();
  if (wanted) { arm(); start().catch(() => {}); }
})();
