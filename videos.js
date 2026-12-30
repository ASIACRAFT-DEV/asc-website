// =====================================================================
//  Video tiles: the full list (#video-root on videos.html / rb-videos.html)
//  and the row on the two home pages (#video-preview). List: videos-data.js.
//  data-game on the container says whose page it is.
//  A tile is a picture until it is clicked; only then does YouTube load.
// =====================================================================
(function videos() {
  const GAMES = { cobblemon: 'Cobblemon', runeblock: 'RuneBlock' };
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const day = (iso) => { const [y, m, d] = iso.split('-').map(Number); return `${MONTHS[m - 1]} ${d}, ${y}`; };
  const url = (v) => 'https://www.youtube.com/' + (v.short ? 'shorts/' : 'watch?v=') + v.id;

  const tile = (v) => `<article class="vid${v.short ? ' vid-short' : ''}">
      <div class="vid-frame">
        <button type="button" class="vid-play" data-video="${v.id}" data-title="${esc(v.title)}" aria-label="Play: ${esc(v.title)}">
          <img src="https://i.ytimg.com/vi/${v.id}/${v.short ? 'oar2' : 'maxresdefault'}.jpg" data-fallback="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="" loading="lazy" width="${v.short ? 540 : 1280}" height="${v.short ? 960 : 720}" />
          <span aria-hidden="true">▶</span>
        </button>
      </div>
      <h3><a href="${url(v)}" target="_blank" rel="noopener">${esc(v.title)}</a></h3>
      <p>${day(v.date)}</p>
    </article>`;

  const root = document.getElementById('video-root');
  if (root) {
    const own = root.dataset.game;
    const order = [own, ...Object.keys(GAMES).filter((g) => g !== own)];
    root.innerHTML = order.map((g) => {
      const list = VIDEOS.filter((v) => v.game === g);
      if (!list.length) return '';
      const long = list.filter((v) => !v.short), short = list.filter((v) => v.short);
      return `<section class="vid-game" id="${g}">
        <h2 class="vid-head">${GAMES[g]}</h2>
        ${long.length ? `<div class="vid-grid vid-grid-long">${long.map(tile).join('')}</div>` : ''}
        ${short.length ? `<div class="vid-grid">${short.map(tile).join('')}</div>` : ''}
      </section>`;
    }).join('');
  }

  const row = document.getElementById('video-preview');
  if (row) row.innerHTML = VIDEOS.filter((v) => v.short && v.game === row.dataset.game).slice(0, 4).map(tile).join('');

  // No upright cover yet (brand-new short): use the standard one. YouTube answers a missing
  // cover with a 120 px grey picture instead of an error, so check the size as well.
  document.querySelectorAll('.vid-play img').forEach((img) => {
    const swap = () => { if (img.src !== img.dataset.fallback) img.src = img.dataset.fallback; };
    const check = () => { if (img.naturalWidth <= 120) swap(); };
    img.addEventListener('error', swap);
    img.addEventListener('load', check);
    if (img.complete && img.naturalWidth) check();
  });

  // One player at a time: starting a video puts the last one's picture back.
  let open = null;
  document.querySelectorAll('.vid-play').forEach((btn) => btn.addEventListener('click', () => {
    if (open) open.frame.replaceWith(open.btn);
    document.dispatchEvent(new Event('rb-video')); // RuneBlock's theme music stops for it
    const f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + btn.dataset.video + '?autoplay=1&rel=0&playsinline=1';
    f.title = btn.dataset.title;
    f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    f.allowFullscreen = true;
    btn.replaceWith(f);
    open = { btn, frame: f };
    f.focus();
  }));
})();
