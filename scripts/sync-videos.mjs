// Writes videos-data.js from the channel's public YouTube feed, so a new upload shows up on
// videos.html, rb-videos.html and both home pages by itself. Run by sync-versions.yml every 6 hours,
// or by hand:  node scripts/sync-videos.mjs
//
// The feed only holds the newest 15 uploads. With fewer than 15 it is the whole channel, so a deleted
// video disappears here too; with 15, older videos already in the file are kept.
// If YouTube does not answer, the file is left alone.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const CHANNEL = 'UC2x8nRzS0YjN14WBp2NMeFQ'; // youtube.com/@cobbleasia
const FILE = join(dirname(fileURLToPath(import.meta.url)), '..', 'videos-data.js');
const FEED = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL}`;

const decode = (s) => s.replace(/&(amp|lt|gt|quot|#39);/g, (_, e) => ({ amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'" }[e]));

let xml = '';
for (let i = 0; i < 3 && !xml; i++) {
  try {
    const r = await fetch(FEED, { signal: AbortSignal.timeout(15000) });
    if (r.ok) xml = await r.text();
    else console.log(`YouTube feed: HTTP ${r.status}`);
  } catch (e) { console.log(`YouTube feed: ${e.message}`); }
  if (!xml) await new Promise((r) => setTimeout(r, 4000));
}

const fresh = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => {
  const get = (re) => decode((e.match(re) || [, ''])[1]);
  const title = get(/<title>([\s\S]*?)<\/title>/);
  const text = title + ' ' + get(/<media:description>([\s\S]*?)<\/media:description>/);
  return {
    id: get(/<yt:videoId>([\w-]{11})<\/yt:videoId>/),
    title: title.replace(/\s*#[\w-]+/g, '').trim(),
    date: get(/<published>([\d-]{10})/),
    short: /<link rel="alternate" href="[^"]*\/shorts\//.test(e),
    game: /runeblock/i.test(text) ? 'runeblock' : 'cobblemon',
  };
}).filter((v) => v.id && v.title && v.date);

if (!fresh.length) {
  console.log('No videos read; videos-data.js left as it is.');
  process.exit(0);
}

let old = [];
try { old = JSON.parse(readFileSync(FILE, 'utf8').match(/const VIDEOS = (\[[\s\S]*\]);/)[1]); } catch { /* first run */ }
const ids = new Set(fresh.map((v) => v.id));
const all = (fresh.length < 15 ? fresh : [...fresh, ...old.filter((v) => !ids.has(v.id))])
  .sort((a, b) => b.date.localeCompare(a.date));

writeFileSync(FILE,
  '// Written by scripts/sync-videos.mjs from youtube.com/@cobbleasia. Do not edit by hand.\n' +
  `const VIDEOS = [\n${all.map((v) => '  ' + JSON.stringify(v)).join(',\n')}\n];\n`);
console.log(`${all.length} videos: ${all.filter((v) => v.short).length} shorts, ${all.filter((v) => !v.short).length} full videos`);
