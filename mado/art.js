// All the drawings for 窓 (Mado), as SVG strings. No image files.
// The room is one SVG, viewBox 0 0 400 284: wall, window with the view, windowsill.
// Buddies are drawn with their feet at (0,0) so they sit on the sill.
// The buddy never changes; progress is the tree outside, which grows slowly.

window.MADO_ART = (() => {

  // ---------- Time of day (real clock) ----------
  // The window shows Japan's time (JST), not the player's: it's a window onto Japan.
  function japanHour() {
    return Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Tokyo', hour: '2-digit', hourCycle: 'h23' }).format(new Date()));
  }
  function timeOfDay(hour = japanHour()) {
    if (hour >= 5 && hour < 9) return 'morning';
    if (hour >= 9 && hour < 16) return 'day';
    if (hour >= 16 && hour < 19) return 'evening';
    return 'night';
  }
  const SKY = {
    morning: ['#9fd0ee', '#ffd9b5'],
    day:     ['#6fb7e8', '#d4ecfa'],
    evening: ['#5b4a96', '#f5a06a'],
    night:   ['#0d1634', '#2b3170'],
  };
  const isNight = t => t === 'night';

  // Small seeded random so the city looks the same every time.
  function rng(seed) { return () => (seed = (seed * 16807) % 2147483647) / 2147483647; }

  // ---------- Views ----------
  // Window opening is x 44..356, y 34..246.
  function stars() {
    const r = rng(7); let s = '';
    for (let i = 0; i < 40; i++) s += `<circle cx="${44 + r() * 312}" cy="${34 + r() * 120}" r="${0.6 + r() * 1.1}" fill="#fff" opacity="${0.4 + r() * 0.6}"/>`;
    return s;
  }
  function skyBits(t) {
    if (t === 'night') return stars() + `<circle cx="250" cy="70" r="14" fill="#fff6d8"/><circle cx="256" cy="66" r="13" fill="${SKY.night[0]}"/>`;
    if (t === 'evening') return `<circle cx="250" cy="200" r="34" fill="#ffd27a" opacity=".9"/>`;
    return ''; // daytime clouds are animated (see clouds())
  }

  // A row of buildings. lit = night windows.
  function buildings({ seed, y, minH, maxH, color, win, lit, step = 26 }) {
    const r = rng(seed); let s = '';
    for (let x = 30; x < 380; x += step * (0.7 + r() * 0.6)) {
      const w = step * (0.8 + r() * 0.7), h = minH + r() * (maxH - minH), top = y - h;
      s += `<rect x="${x}" y="${top}" width="${w}" height="${h + 40}" fill="${color}"/>`;
      if (win) {
        for (let wy = top + 6; wy < y - 4; wy += 9) for (let wx = x + 4; wx < x + w - 4; wx += 7) {
          const on = lit ? r() < 0.45 : r() < 0.15;
          s += `<rect x="${wx}" y="${wy}" width="3.4" height="4.2" fill="${on ? (lit ? '#ffd77a' : '#ffffff') : win}" opacity="${on ? (lit ? 0.95 : 0.35) : 0.5}"/>`;
        }
      }
    }
    return s;
  }

  function tokyo(t) {
    const n = isNight(t);
    const far = { morning: '#b9c9dc', day: '#a7bfd6', evening: '#8a6f9e', night: '#1f2756' }[t];
    const mid = { morning: '#7f93ab', day: '#6f8aa6', evening: '#5b456f', night: '#161c40' }[t];
    const near = { morning: '#4f5b6d', day: '#46566b', evening: '#3a2c48', night: '#0e1230' }[t];
    // A red-and-white lattice tower, simplified.
    const tower = `<g transform="translate(118 228)">
      <path d="M-22 0 L-5 -150 L5 -150 L22 0 Z" fill="${n ? '#ff8a3d' : '#e2473a'}" opacity="${n ? 0.95 : 1}"/>
      <path d="M-17 -40 H17 M-12 -80 H12 M-9 -110 H9" stroke="#fff" stroke-width="3" opacity=".85"/>
      <rect x="-12" y="-92" width="24" height="8" fill="#fff"/><rect x="-8" y="-128" width="16" height="6" fill="#fff"/>
      <line x1="0" y1="-150" x2="0" y2="-176" stroke="${n ? '#ff8a3d' : '#e2473a'}" stroke-width="2.5"/>
      ${n ? '<circle cx="0" cy="-176" r="2.5" fill="#ff4d4d"/>' : ''}
    </g>`;
    return `
      ${buildings({ seed: 3, y: 200, minH: 30, maxH: 80, color: far, step: 22 })}
      ${tower}
      ${buildings({ seed: 11, y: 226, minH: 26, maxH: 70, color: mid, win: '#9fb3c8', lit: n, step: 30 })}
      ${buildings({ seed: 29, y: 252, minH: 18, maxH: 40, color: near, win: '#7d8ea3', lit: n, step: 44 })}
      <!-- utility pole and wires: very Tokyo -->
      <rect x="320" y="110" width="5" height="150" fill="${n ? '#05081c' : '#2d3340'}"/>
      <rect x="306" y="120" width="34" height="3" fill="${n ? '#05081c' : '#2d3340'}"/>
      <path d="M40 132 Q180 160 322 121 M40 146 Q180 176 322 127 M322 121 Q340 128 360 126" stroke="${n ? '#05081c' : '#2d3340'}" stroke-width="1.2" fill="none"/>
      <circle cx="210" cy="150" r="3" fill="${n ? '#05081c' : '#2d3340'}"/><circle cx="216" cy="149" r="3" fill="${n ? '#05081c' : '#2d3340'}"/>`;
  }

  function osaka(t) {
    const n = isNight(t);
    const hill = { morning: '#9fb79a', day: '#8fb08a', evening: '#6c5a7a', night: '#1c2448' }[t];
    const house = { morning: '#7a6a5e', day: '#6d5d52', evening: '#4b3a4e', night: '#141836' }[t];
    const water = { morning: '#7fb2cf', day: '#5d9fc8', evening: '#8a6aa0', night: '#1a2560' }[t];
    // Castle on a hill: stone base + stacked curved roofs.
    const roof = (y, w) => `<path d="M${-w} ${y} Q0 ${y - 12} ${w} ${y} L${w - 6} ${y - 6} Q0 ${y - 16} ${-w + 6} ${y - 6} Z" fill="${n ? '#2e3b6e' : '#3c6a5a'}"/>`;
    const castle = `<g transform="translate(250 150)">
      <path d="M-34 30 L-26 0 H26 L34 30 Z" fill="${n ? '#3a3f6a' : '#bdb3a2'}"/>
      <rect x="-22" y="-16" width="44" height="16" fill="${n ? '#4b4f7a' : '#f4efe4'}"/>${roof(-14, 30)}
      <rect x="-15" y="-34" width="30" height="16" fill="${n ? '#4b4f7a' : '#f4efe4'}"/>${roof(-32, 22)}
      <rect x="-9" y="-50" width="18" height="14" fill="${n ? '#4b4f7a' : '#f4efe4'}"/>${roof(-48, 15)}
      <path d="M-5 -58 l5 -6 l5 6" fill="#d4a63a"/>
    </g>`;
    // Lantern string across the canal.
    let lanterns = '<path d="M44 176 Q200 200 356 174" stroke="#3b2a20" stroke-width="1.2" fill="none"/>';
    for (let i = 0; i < 9; i++) {
      const x = 62 + i * 36, y = 176 + Math.sin((i / 8) * Math.PI) * 20;
      lanterns += `${n ? `<circle cx="${x}" cy="${y + 7}" r="12" fill="#ff7a4a" opacity=".25"/>` : ''}
        <ellipse cx="${x}" cy="${y + 7}" rx="6" ry="7.5" fill="${n ? '#ff6a3d' : '#e2473a'}"/>
        <rect x="${x - 4}" y="${y - 1}" width="8" height="2" fill="#2b1d16"/><rect x="${x - 4}" y="${y + 13}" width="8" height="2" fill="#2b1d16"/>`;
    }
    // Riverside houses with little signs.
    const r = rng(5); let houses = '';
    for (let x = 34; x < 370; x += 38) {
      const h = 26 + r() * 26, top = 222 - h, c = ['#e2473a', '#f2b33d', '#3d8bd9', '#3dbf8a'][Math.floor(r() * 4)];
      houses += `<rect x="${x}" y="${top}" width="34" height="${h}" fill="${house}"/>
        <path d="M${x - 3} ${top} L${x + 17} ${top - 9} L${x + 37} ${top} Z" fill="${n ? '#0c0f26' : '#3e3a3a'}"/>
        <rect x="${x + 8}" y="${top + 8}" width="18" height="7" rx="1.5" fill="${c}" opacity="${n ? 1 : 0.85}"/>
        <rect x="${x + 6}" y="${top + 20}" width="8" height="8" fill="${n ? '#ffd77a' : '#c9d6e0'}" opacity="${n ? 0.9 : 0.6}"/>
        <rect x="${x + 20}" y="${top + 20}" width="8" height="8" fill="${n ? (r() < 0.5 ? '#ffd77a' : '#0c0f26') : '#c9d6e0'}" opacity=".8"/>`;
    }
    let ripples = '';
    for (let i = 0; i < 9; i++) ripples += `<rect x="${50 + (i * 47) % 300}" y="${230 + (i % 3) * 7}" width="${20 + (i % 4) * 6}" height="1.6" rx="1" fill="#fff" opacity=".35"/>`;
    return `
      <path d="M44 190 Q150 120 260 140 T356 160 V250 H44 Z" fill="${hill}"/>
      ${castle}
      ${houses}
      <rect x="44" y="222" width="312" height="30" fill="${water}"/>${ripples}
      <path d="M150 222 Q200 196 250 222" stroke="${n ? '#0c0f26' : '#a0412f'}" stroke-width="5" fill="none"/>
      <path d="M150 214 Q200 188 250 214" stroke="${n ? '#0c0f26' : '#a0412f'}" stroke-width="2" fill="none"/>
      ${lanterns}`;
  }



  // ---------- Weather and life outside (animated with CSS in index.html) ----------
  // weather: 'clear' | 'cloudy' | 'rain' | 'snow' | 'fog' | 'storm'
  const TINT = { clear: 0, cloudy: 0.28, rain: 0.42, storm: 0.55, snow: 0.3, fog: 0.2 };

  // One fluffy cloud from a few ellipses, drifting left → right forever.
  function cloud(i, y, scale, color, speed) {
    const r = rng(100 + i);
    const puffs = [[0, 0, 26, 9], [-16, 3, 16, 7], [16, 2, 18, 8], [4, -6, 16, 8]]
      .map(([x, yy, rx, ry]) => `<ellipse cx="${x}" cy="${yy}" rx="${rx * (0.8 + r() * 0.4)}" ry="${ry}"/>`).join('');
    // Negative delay = already part-way across when the page opens.
    return `<g transform="translate(0 ${y}) scale(${scale})"><g class="cloud" fill="${color}" style="animation-duration:${speed}s;animation-delay:-${(r() * speed).toFixed(1)}s">${puffs}</g></g>`;
  }
  function clouds(t, weather) {
    const n = { clear: 3, cloudy: 6, rain: 7, storm: 7, snow: 5, fog: 3 }[weather];
    const night = isNight(t);
    const color = weather === 'clear' || weather === 'fog'
      ? (night ? '#3a4272' : t === 'evening' ? '#f6c9b0' : '#ffffff')
      : (night ? '#2a2f48' : weather === 'snow' ? '#e6e9ee' : '#b9bfc8');
    const op = night && weather === 'clear' ? 0.5 : 0.9;
    let s = `<g opacity="${op}">`;
    for (let i = 0; i < n; i++) s += cloud(i, 48 + (i * 23) % 90, 0.7 + (i % 3) * 0.35, color, 90 + (i * 37) % 80);
    return s + '</g>';
  }

  // Tiny birds, typical of each place. Never at night or in bad weather.
  //  Tokyo: jungle crows (hashibuto-garasu) and a little flock of sparrows (suzume).
  //  Osaka: a black kite (tobi) circling high, and a grey heron (aosagi) gliding over the canal.
  const wing = (size, color) => `<path class="flap" d="M${-size} 0 Q${-size / 2} ${-size * 0.7} 0 0 Q${size / 2} ${-size * 0.7} ${size} 0" stroke="${color}" stroke-width="${size * 0.35}" fill="none" stroke-linecap="round"/>`;
  function birds(home, t, weather) {
    if (isNight(t) || weather === 'rain' || weather === 'storm') return '';
    const fly = (y, dur, delay, body) => `<g transform="translate(0 ${y})"><g class="fly" style="animation-duration:${dur}s;animation-delay:-${delay}s">${body}</g></g>`;
    if (home === 'osaka') {
      return `<g transform="translate(250 70)"><g class="circle" style="animation-duration:26s">${'<g transform="translate(26 0)">' + wing(3.2, '#5a4636') + '</g>'}</g></g>`
        + fly(200, 34, 12, `<g>${wing(4.2, '#7d8794')}<line x1="0" y1="0" x2="5" y2="1" stroke="#7d8794" stroke-width="1"/></g>`);
    }
    const sparrows = [0, 1, 2].map(i => `<g transform="translate(${i * 6} ${i % 2 ? 3 : 0})" style="--d:${i * 0.1}s">${wing(1.6, '#6b5440')}</g>`).join('');
    return fly(90, 28, 6, wing(3.4, '#1d1a24')) + fly(118, 40, 25, wing(3, '#1d1a24')) + fly(150, 22, 15, sparrows);
  }

  // In front of the city: rain, snow, fog, lightning.
  function precipitation(weather, t) {
    const night = isNight(t);
    if (weather === 'rain' || weather === 'storm') {
      let lines = '';
      for (let i = 0; i < 70; i++) {
        const x = 30 + ((i * 47) % 340), y = -212 + ((i * 83) % 424);
        lines += `<line x1="${x}" y1="${y}" x2="${x - 3}" y2="${y + 9}"/>`;
      }
      return `<g stroke="${night ? '#8fa0c8' : '#ffffff'}" stroke-width="1" opacity=".55"><g class="rain">${lines}</g></g>`
        + (weather === 'storm' ? '<rect class="flash" x="44" y="34" width="312" height="212" fill="#fff"/>' : '');
    }
    if (weather === 'snow') {
      let flakes = '';
      for (let i = 0; i < 60; i++) {
        const x = 30 + ((i * 53) % 340), y = -212 + ((i * 71) % 424);
        flakes += `<circle cx="${x}" cy="${y}" r="${1 + (i % 3) * 0.5}"/>`;
      }
      return `<g fill="#fff" opacity=".9"><g class="snow">${flakes}</g></g>`;
    }
    if (weather === 'fog') {
      return `<g fill="#fff" opacity=".35"><rect class="mist" x="0" y="150" width="500" height="40" rx="20"/><rect class="mist slow" x="-100" y="190" width="520" height="50" rx="25"/></g>`;
    }
    return '';
  }

  // ---------- The tree: your progress ----------
  // growth 0..1 (sapling → full tree), quiet 0..1 (how long you've been away: fewer, paler leaves).
  // Each branch gets its randomness from its own path id, so the tree keeps its shape as it grows.
  function hash(str) { let h = 2166136261; for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967296; }

  function tree(growth, quiet, t) {
    const g = Math.max(0, Math.min(1, growth));
    const maxDepth = 1.2 + g * 5;               // how many levels of branches exist
    const bark = isNight(t) ? '#2a2033' : '#6b4a2e';
    const greens = isNight(t) ? ['#24453a', '#2d5446', '#1d3a31'] : ['#5f9e4f', '#77b35d', '#4b8a45'];
    const pale = isNight(t) ? '#3a4450' : '#a9b59a';
    let wood = '', leaves = '', flowers = '';

    function branch(x, y, len, ang, depth, width, id) {
      const grow = Math.max(0, Math.min(1, maxDepth - depth)); // the newest level is still growing
      if (grow <= 0) return;
      const L = len * grow;
      const ex = x + Math.cos(ang) * L, ey = y + Math.sin(ang) * L;
      const bend = (hash(id + 'b') - 0.5) * L * 0.25;
      wood += `<path d="M${x.toFixed(1)} ${y.toFixed(1)} Q${((x + ex) / 2 + bend).toFixed(1)} ${((y + ey) / 2).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" stroke="${bark}" stroke-width="${width.toFixed(1)}" stroke-linecap="round" fill="none"/>`;
      const tip = depth + 1 >= maxDepth;
      if (tip || depth >= 2) {
        // A cluster of leaves; some fall away when you've been gone a while.
        const n = tip ? 4 : 2;
        for (let i = 0; i < n; i++) {
          const k = id + 'l' + i;
          if (hash(k + 'q') < quiet * 0.65) continue;
          const lx = ex + (hash(k + 'x') - 0.5) * 18, ly = ey + (hash(k + 'y') - 0.5) * 14;
          const col = hash(k + 'p') < quiet ? pale : greens[Math.floor(hash(k + 'c') * 3)];
          leaves += `<circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="${(4 + g * 5 * grow).toFixed(1)}" fill="${col}" opacity=".92"/>`;
          // Blossoms once the tree is well grown.
          if (g > 0.55 && hash(k + 'f') < (g - 0.55) * 1.6 * (1 - quiet))
            flowers += `<circle cx="${(lx + 3).toFixed(1)}" cy="${(ly - 2).toFixed(1)}" r="2.6" fill="#ffc6d3"/><circle cx="${(lx + 3).toFixed(1)}" cy="${(ly - 2).toFixed(1)}" r="1" fill="#f58aa5"/>`;
        }
      }
      const kids = hash(id + 'n') < 0.3 ? 3 : 2;
      for (let i = 0; i < kids; i++) {
        const spread = 0.35 + hash(id + 's' + i) * 0.3;
        const a = ang + (kids === 3 ? (i - 1) * spread : (i ? spread : -spread)) + (hash(id + 'a' + i) - 0.5) * 0.2;
        branch(ex, ey, len * (0.7 + hash(id + 'm' + i) * 0.1), a, depth + 1, width * 0.66, id + '.' + i);
      }
    }

    const trunk = 22 + 66 * g;
    branch(132, 252, trunk, -Math.PI / 2 + 0.05, 0, 3 + 9 * g, 't');
    const mound = isNight(t) ? '#1d2a2a' : '#6e8b4e';
    return `<g class="tree"><ellipse cx="132" cy="250" rx="${18 + 22 * g}" ry="7" fill="${mound}"/>${wood}${leaves}${flowers}</g>`;
  }

  // ---------- Room ----------
  function room({ home, buddySvg, time = timeOfDay(), growth = null, quiet = 0, weather = 'clear' }) {
    const [top, bottom] = SKY[time];
    const n = isNight(time);
    const view = home === 'osaka' ? osaka(time) : tokyo(time);
    // Warm light falling into the room changes with the time of day.
    const wall = n ? '#3a3046' : time === 'evening' ? '#ecd2b8' : '#f1e6d2';
    return `<svg viewBox="0 0 400 284" preserveAspectRatio="xMidYMax slice" class="room" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient>
        <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8754a"/><stop offset="1" stop-color="#7c5233"/></linearGradient>
        <clipPath id="pane"><rect x="44" y="34" width="312" height="212"/></clipPath>
        <radialGradient id="glow"><stop offset="0" stop-color="#fff59a"/><stop offset="1" stop-color="#fff59a" stop-opacity="0"/></radialGradient>
        <radialGradient id="temari"><stop offset="0" stop-color="#ff7d7d"/><stop offset="1" stop-color="#c42f3c"/></radialGradient>
        <linearGradient id="shell" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a5228"/><stop offset="1" stop-color="#3b200f"/></linearGradient>
      </defs>
      <rect width="400" height="284" fill="${wall}"/>
      <!-- the view -->
      <g clip-path="url(#pane)">
        <rect x="44" y="34" width="312" height="212" fill="url(#sky)"/>
        ${weather === 'clear' ? skyBits(time) : ''}
        <rect x="44" y="34" width="312" height="212" fill="${isNight(time) ? '#0b0f22' : '#8d96a3'}" opacity="${TINT[weather]}"/>
        ${clouds(time, weather)}
        ${birds(home, time, weather)}
        ${view}
        <g id="treeLayer">${growth === null ? '' : tree(growth, quiet, time)}</g>
        ${precipitation(weather, time)}
      </g>
      <!-- glass sheen -->
      <path d="M60 40 L110 40 L60 120 Z" fill="#fff" opacity=".08"/>
      <!-- frame and mullions -->
      <rect x="36" y="26" width="328" height="228" fill="none" stroke="url(#wood)" stroke-width="16" rx="3"/>
      <rect x="196" y="34" width="8" height="212" fill="#8a5a36"/>
      <!-- half-open shoji on the right -->
      <g opacity="${n ? 0.85 : 0.95}"><rect x="290" y="34" width="66" height="212" fill="${n ? '#d9cfb8' : '#fbf6ea'}"/>
        <path d="M312 34 V246 M334 34 V246 M290 76 H356 M290 118 H356 M290 160 H356 M290 202 H356" stroke="#b88a5a" stroke-width="2"/>
        <rect x="290" y="34" width="66" height="212" fill="none" stroke="#8a5a36" stroke-width="4"/></g>
      <!-- sill -->
      <rect x="22" y="252" width="356" height="18" rx="3" fill="url(#wood)"/>
      <rect x="22" y="252" width="356" height="4" fill="#c08a5c"/>
      <!-- potted plant -->
      <g transform="translate(76 252)">
        <path d="M-16 -2 L-12 -26 H12 L16 -2 Z" fill="#c4683c"/><rect x="-14" y="-28" width="28" height="5" rx="2" fill="#a9532d"/>
        <path d="M0 -28 C-4 -46 -18 -50 -24 -46 C-16 -42 -8 -38 0 -28 M0 -28 C2 -52 14 -58 22 -54 C14 -48 6 -40 0 -28 M0 -28 C-2 -44 2 -60 6 -64 C8 -52 4 -40 0 -28" fill="#4e9a5b"/>
      </g>
      <!-- buddy -->
      <g transform="translate(236 252) scale(1.6)"><g class="buddy" id="buddyLayer">${buddySvg}</g></g>
      <!-- light from the window on the wall at night: a warm lamp instead -->
      ${n ? '<rect width="400" height="284" fill="#ffb35c" opacity=".06"/>' : ''}
    </svg>`;
  }


  // =====================================================================
  // Painted theme (themes/<name>/). Same layers and ids as the drawn room,
  // built from image parts. All room parts live on a 2000 × 1420 px canvas,
  // which is exactly 5× this SVG's 400 × 284 units, so px / 5 = units.
  // =====================================================================
  const U = px => px / 5;

  // Japan's season from Japan's date.
  function season() {
    const m = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Tokyo', month: 'numeric' }).format(new Date()));
    return m >= 3 && m <= 5 ? 'spring' : m >= 6 && m <= 8 ? 'summer' : m >= 9 && m <= 11 ? 'autumn' : 'winter';
  }

  // Painted clouds: same drift animation as the drawn ones.
  function themedClouds(T, t, weather) {
    const grey = !['clear', 'fog'].includes(weather);
    const n = { clear: 3, cloudy: 6, rain: 6, storm: 6, snow: 5, fog: 3 }[weather];
    // Tint for evening and night (the painted clouds are neutral white).
    const tint = isNight(t) ? 'brightness(.45) saturate(.6)' : t === 'evening' ? 'sepia(.35) saturate(1.4) hue-rotate(-15deg)' : 'none';
    let out = `<g style="filter:${tint}" opacity="${isNight(t) && weather === 'clear' ? 0.5 : 0.95}">`;
    for (let i = 0; i < n; i++) {
      const file = grey && i % 2 === 0 ? `view/cloud-grey-${1 + (i % 3)}.png` : `view/cloud-${1 + (i % 6)}.png`;
      const sc = 0.55 + (i % 3) * 0.25, speed = 90 + (i * 37) % 80, delay = (hash('c' + i) * speed).toFixed(1);
      out += `<g transform="translate(0 ${28 + (i * 23) % 80}) scale(${sc})"><g class="cloud" style="animation-duration:${speed}s;animation-delay:-${delay}s">
        <image href="${T}${file}" x="-60" y="-24" width="120" height="48"/></g></g>`;
    }
    return out + '</g>';
  }

  // Painted birds: 4-frame strips (96 × 64 each), stepped in CSS (.strip).
  function themedBirds(T, home, t, weather) {
    if (isNight(t) || weather === 'rain' || weather === 'storm') return '';
    const bird = (file, w) => `<svg x="${-w / 2}" y="${-w / 3}" width="${w}" height="${w * 2 / 3}" viewBox="0 0 96 64" overflow="hidden"><image class="strip" href="${T}view/${file}" width="384" height="64"/></svg>`;
    const fly = (y, dur, delay, body) => `<g transform="translate(0 ${y})"><g class="fly" style="animation-duration:${dur}s;animation-delay:-${delay}s">${body}</g></g>`;
    if (home === 'osaka') {
      return `<g transform="translate(250 70)"><g class="circle" style="animation-duration:26s"><g transform="translate(26 0)">${bird('bird-osaka-kite.png', 14)}</g></g></g>`
        + fly(200, 34, 12, bird('bird-osaka-heron.png', 18));
    }
    const flock = [0, 1, 2].map(i => `<g transform="translate(${i * 7} ${i % 2 ? 3 : 0})">${bird('bird-tokyo-sparrow.png', 7)}</g>`).join('');
    return fly(90, 28, 6, bird('bird-tokyo-crow.png', 15)) + fly(118, 40, 25, bird('bird-tokyo-crow.png', 12)) + fly(150, 22, 15, flock);
  }

  // The painted tree: the same growth rules as tree(), built from limbs.
  // Images are placed in SVG units; a limb image is drawn along its direction and rotated around its base.
  function themedTree(T, growth, quiet) {
    const g = Math.max(0, Math.min(1, growth));
    const se = season();
    const bx = 132, by = 252;                               // tree base = canvas (660, 1260)
    let wood = '', leaves = '';
    const deg = a => (a * 180 / Math.PI).toFixed(1);
    if (g < 0.04) {
      // Just a seedling.
      return `<image href="${T}tree/ground.png" x="${bx - 48}" y="${by - 8.8}" width="96" height="22"/>
        <image href="${T}tree/sprout.png" x="${bx - 12}" y="${by - 31.4}" width="24" height="32"/>`;
    }
    const maxDepth = 1.2 + g * 5;
    function limb(x, y, len, ang, depth, id) {
      const grow = Math.max(0, Math.min(1, maxDepth - depth));
      if (grow <= 0) return;
      const L = len * grow;
      const ex = x + Math.cos(ang) * L, ey = y + Math.sin(ang) * L;
      if (depth === 0) {
        // Trunk: 240 × 720 image, base anchor (50, 98).
        const h = L * 1.04, w = h / 3;
        wood += `<image href="${T}tree/trunk.png" x="${(x - w / 2).toFixed(1)}" y="${(y - h * 0.98).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" preserveAspectRatio="none"/>`;
      } else {
        // Branch (480 × 120) for thick limbs, twig (240 × 70) for thin ones. Base anchor (2, 50).
        const twig = depth >= 3;
        const file = twig ? `tree/twig-${1 + Math.floor(hash(id + 'f') * 3)}.png` : `tree/branch-${1 + Math.floor(hash(id + 'f') * 4)}.png`;
        const w = L * 1.04, h = w * (twig ? 70 / 240 : 120 / 480);
        wood += `<image href="${T}${file}" x="${(x - w * 0.02).toFixed(1)}" y="${(y - h / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" preserveAspectRatio="none" transform="rotate(${deg(ang)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
      }
      const tip = depth + 1 >= maxDepth;
      if (tip || depth >= 2) {
        const n = tip ? 3 : 1;
        for (let i = 0; i < n; i++) {
          const k = id + 'l' + i;
          const pale = hash(k + 'q') < quiet;
          if (pale && hash(k + 'z') < quiet * 0.5) continue;   // fewer leaves while quiet
          const file = pale ? `tree/leaves-pale-${se}-${1 + Math.floor(hash(k + 'c') * 3)}.png` : `tree/leaves-${se}-${1 + Math.floor(hash(k + 'c') * 6)}.png`;
          const s = (0.45 + g * 0.55) * grow;                    // leaf cluster 36 × 32 units at full size
          const lw = 36 * s, lh = 32 * s, lx = ex + (hash(k + 'x') - 0.5) * 14, ly = ey + (hash(k + 'y') - 0.5) * 10;
          leaves += `<image href="${T}${file}" x="${(lx - lw / 2).toFixed(1)}" y="${(ly - lh * 0.8).toFixed(1)}" width="${lw.toFixed(1)}" height="${lh.toFixed(1)}"/>`;
          // Spring blossoms and winter buds on a well-grown tree.
          if ((se === 'spring' || se === 'winter') && g > 0.3 && hash(k + 'b') < (g - 0.3) * (1 - quiet)) {
            const extra = se === 'spring' ? `tree/blossom-${1 + Math.floor(hash(k + 'e') * 3)}.png` : `tree/buds-${1 + Math.floor(hash(k + 'e') * 3)}.png`;
            leaves += `<image href="${T}${extra}" x="${(lx + 2).toFixed(1)}" y="${(ly - 10).toFixed(1)}" width="11" height="11"/>`;
          }
        }
      }
      const kids = hash(id + 'n') < 0.3 ? 3 : 2;
      for (let i = 0; i < kids; i++) {
        const spread = 0.35 + hash(id + 's' + i) * 0.3;
        const a = ang + (kids === 3 ? (i - 1) * spread : (i ? spread : -spread)) + (hash(id + 'a' + i) - 0.5) * 0.2;
        limb(ex, ey, len * (0.7 + hash(id + 'm' + i) * 0.1), a, depth + 1, id + '.' + i);
      }
    }
    limb(bx, by, 22 + 66 * g, -Math.PI / 2 + 0.05, 0, 't');
    const gw = 60 + 36 * g;
    return `<image href="${T}tree/ground.png" x="${bx - gw / 2}" y="${by - gw * 110 / 480 * 0.4}" width="${gw}" height="${gw * 110 / 480}"/>${wood}${leaves}`;
  }

  // A painted buddy: all four poses stacked, only one visible. Switching pose just changes which one shows,
  // so nothing reloads (replacing the image each time made it flicker).
  // Drawn 560 × 560 canvas px (112 units), feet anchor (50, 95.3%) at canvas (1180, 1262).
  const POSES = ['idle', 'blink', 'talk', 'happy'];
  function themedBuddy(T, id, pose) {
    const x = U(1180) - 56, y = U(1262) - 112 * 0.953125;
    const glow = id === 'hotaru' ? `<image class="pulse" href="${T}buddy/hotaru-glow.png" x="${x}" y="${y + 112 * 0.84 - 56}" width="112" height="112"/>` : '';
    return glow + POSES.map(p => `<image data-pose="${p}" href="${T}buddy/${id}-${p}.png" x="${x}" y="${y}" width="112" height="112" visibility="${p === pose ? 'visible' : 'hidden'}"/>`).join('');
  }
  function themedRoom({ T, home, buddy, pose = 'idle', time = timeOfDay(), growth = null, quiet = 0, weather = 'clear' }) {
    const n = isNight(time);
    const grey = !['clear', 'fog'].includes(weather);
    const sky = `view/${home}-${time}-${grey ? 'overcast' : 'sky'}.png`;
    // Grey weather dims the city a little (the painted cities are clear-weather).
    const cityDim = { clear: 0, fog: 0.15, cloudy: 0.12, snow: 0.15, rain: 0.25, storm: 0.35 }[weather];
    return `<svg viewBox="0 0 400 284" preserveAspectRatio="xMidYMax slice" class="room" aria-hidden="true">
      <defs>
        <pattern id="wallTile" patternUnits="userSpaceOnUse" width="102.4" height="102.4"><image href="${T}room/${n ? 'wall-night' : 'wall'}.png" width="102.4" height="102.4"/></pattern>
        <clipPath id="pane"><rect x="44" y="34" width="312" height="212"/></clipPath>
      </defs>
      <rect width="400" height="284" fill="url(#wallTile)"/>
      <g clip-path="url(#pane)">
        <image href="${T}${sky}" x="44" y="34" width="312" height="212" preserveAspectRatio="none"/>
        ${themedClouds(T, time, weather)}
        ${themedBirds(T, home, time, weather)}
        <image href="${T}view/${home}-${time}-city.png" x="44" y="34" width="312" height="212" preserveAspectRatio="none"/>
        <rect x="44" y="34" width="312" height="212" fill="${n ? '#0b0f22' : '#8d96a3'}" opacity="${cityDim}"/>
        <g id="treeLayer">${growth === null ? '' : themedTree(T, growth, quiet)}</g>
        ${precipitation(weather, time)}
      </g>
      <path d="M60 40 L110 40 L60 120 Z" fill="#fff" opacity=".07"/>
      <image href="${T}room/frame.png" x="${U(140)}" y="${U(90)}" width="${U(1720)}" height="${U(1220)}"/>
      <image href="${T}room/shoji.png" x="${U(1450)}" y="${U(170)}" width="${U(330)}" height="${U(1060)}"/>
      <image href="${T}room/sill.png" x="${U(110)}" y="${U(1260)}" width="${U(1780)}" height="${U(90)}"/>
      <image href="${T}room/plant.png" x="${U(380) - 20}" y="${U(1262) - 64}" width="40" height="64"/>
      <g class="buddy" id="buddyLayer">${buddy ? themedBuddy(T, buddy, pose) : ''}</g>
      ${n ? `<image href="${T}room/lamp-glow.png" width="400" height="284" opacity=".8"/>` : ''}
    </svg>`;
  }

  // ---------- Buddies ----------
  // Each: draw(stage 0..3, happy) → SVG with feet at (0,0). Adding a buddy = adding an entry.
  // Two eyes. `ink` is the eye colour; on dark bodies pass a light ink.
  const eyes = (x, y, gap, happy, r = 2.6, ink = '#1d1a16') => happy
    ? `<path d="M${x - gap - 3} ${y} q3 -4 6 0 M${x + gap - 3} ${y} q3 -4 6 0" stroke="${ink}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`
    : `<circle cx="${x - gap}" cy="${y}" r="${r}" fill="${ink}"/><circle cx="${x + gap}" cy="${y}" r="${r}" fill="${ink}"/>
       <circle cx="${x - gap + 0.9}" cy="${y - 0.9}" r="${r * 0.35}" fill="${ink === '#1d1a16' ? '#fff' : '#1d1a16'}"/><circle cx="${x + gap + 0.9}" cy="${y - 0.9}" r="${r * 0.35}" fill="${ink === '#1d1a16' ? '#fff' : '#1d1a16'}"/>`;
  const shadow = w => `<ellipse cx="0" cy="0" rx="${w}" ry="3" fill="#000" opacity=".18"/>`;

  const BUDDIES = {
    kabutomushi: {
      label: 'かぶとむし',
      draw(stage, happy) {
        if (stage === 0) return `${shadow(16)}
          <path d="M14 -8 C14 -26 -10 -30 -14 -14 C-16 -6 -8 -2 0 -4" stroke="#f3e6c8" stroke-width="13" fill="none" stroke-linecap="round"/>
          <path d="M8 -20 C2 -24 -6 -22 -9 -16" stroke="#e2d2ad" stroke-width="1.5" fill="none"/>
          <circle cx="12" cy="-8" r="7" fill="#b9733a"/>${eyes(12, -9, 2.4, happy, 1.4)}`;
        if (stage === 1) return `${shadow(14)}
          <ellipse cx="0" cy="-16" rx="13" ry="16" fill="#c88a4a"/><ellipse cx="-4" cy="-20" rx="4" ry="8" fill="#e3b27a" opacity=".7"/>
          <path d="M-12 -12 H12 M-12 -6 H11 M-10 -1 H10" stroke="#a5682f" stroke-width="1.4"/>
          <path d="M0 -32 q-2 -8 2 -12" stroke="#a5682f" stroke-width="3" stroke-linecap="round" fill="none"/>${eyes(0, -22, 4, happy, 1.8)}`;
        const big = stage === 3, s = big ? 1 : 0.8;
        return `${shadow(22 * s)}<g transform="scale(${s})">
          <path d="M-18 -6 l-10 6 M-20 -16 l-12 0 M-16 -26 l-10 -6 M18 -6 l10 6 M20 -16 l12 0 M16 -26 l10 -6" stroke="#2b170a" stroke-width="2.6" stroke-linecap="round"/>
          <ellipse cx="0" cy="-18" rx="20" ry="17" fill="url(#shell)"/>
          <path d="M0 -34 V-2" stroke="#2b170a" stroke-width="1.4"/>
          <ellipse cx="-8" cy="-24" rx="5" ry="8" fill="#fff" opacity=".22"/>
          <ellipse cx="0" cy="-36" rx="13" ry="8" fill="#2b170a"/>
          ${big ? '<path d="M0 -40 C-2 -52 4 -58 0 -68 M0 -68 l-6 -4 M0 -68 l5 -6" stroke="#2b170a" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M0 -42 q4 -6 8 -6" stroke="#2b170a" stroke-width="3" fill="none" stroke-linecap="round"/>' : '<path d="M0 -42 q-1 -6 2 -9" stroke="#2b170a" stroke-width="3.5" fill="none" stroke-linecap="round"/>'}
          ${eyes(0, -37, 5, happy, 2.2, '#fff')}
        </g>`;
      },
    },
    temari: {
      label: 'てまり',
      draw(stage, happy) {
        const r = 14 + stage * 3, cy = -r;
        let pat = '';
        if (stage >= 1) pat += `<path d="M${-r} ${cy} H${r}" stroke="#f3c94b" stroke-width="3"/>`;
        if (stage >= 2) pat += `<path d="M0 ${cy - r} L${r * 0.7} ${cy} L0 ${cy + r} L${-r * 0.7} ${cy} Z" fill="none" stroke="#fff" stroke-width="2.2"/>`;
        if (stage >= 3) pat += `<path d="M${-r * 0.7} ${cy - r * 0.7} L${r * 0.7} ${cy + r * 0.7} M${r * 0.7} ${cy - r * 0.7} L${-r * 0.7} ${cy + r * 0.7}" stroke="#2a4d8f" stroke-width="2"/>
          <circle cx="0" cy="${cy}" r="${r * 0.28}" fill="#2a4d8f"/>
          <path d="M${r * 0.6} ${cy + r * 0.8} q6 10 2 20 M${r * 0.6} ${cy + r * 0.8} q10 6 12 16" stroke="#f3c94b" stroke-width="2" fill="none"/>`;
        return `${shadow(r * 0.9)}<circle cx="0" cy="${cy}" r="${r}" fill="url(#temari)"/>${pat}
          <ellipse cx="${-r * 0.4}" cy="${cy - r * 0.45}" rx="${r * 0.25}" ry="${r * 0.15}" fill="#fff" opacity=".35"/>
          ${eyes(0, cy + r * 0.2, r * 0.3, happy, 2)}<ellipse cx="${-r * 0.5}" cy="${cy + r * 0.45}" rx="3" ry="1.6" fill="#ff9aa8" opacity=".8"/><ellipse cx="${r * 0.5}" cy="${cy + r * 0.45}" rx="3" ry="1.6" fill="#ff9aa8" opacity=".8"/>`;
      },
    },
    hotaru: {
      label: 'ほたる',
      draw(stage, happy) {
        const glow = [10, 16, 24, 34][stage];
        const body = stage === 0 ? '' : `
          ${stage >= 2 ? '<ellipse cx="-10" cy="-30" rx="12" ry="6" fill="#fff" opacity=".5" transform="rotate(-25 -10 -30)"/><ellipse cx="10" cy="-30" rx="12" ry="6" fill="#fff" opacity=".5" transform="rotate(25 10 -30)"/>' : ''}
          <ellipse cx="0" cy="-26" rx="7" ry="10" fill="#3b2b22"/><circle cx="0" cy="-38" r="6" fill="#e2473a"/>
          <path d="M-3 -43 q-4 -8 -8 -8 M3 -43 q4 -8 8 -8" stroke="#3b2b22" stroke-width="1.4" fill="none"/>`;
        const trail = stage === 3 ? '<circle cx="-24" cy="-6" r="2" fill="#fff59a" opacity=".7"/><circle cx="-34" cy="-14" r="1.4" fill="#fff59a" opacity=".5"/><circle cx="-42" cy="-24" r="1" fill="#fff59a" opacity=".35"/>' : '';
        return `${shadow(8)}<circle cx="0" cy="-12" r="${glow}" fill="url(#glow)" class="pulse"/>${trail}
          <circle cx="0" cy="-12" r="${4 + stage * 1.5}" fill="#f6ea6a"/>${body}
          ${stage === 0 ? eyes(0, -13, 2, happy, 1.2) : eyes(0, -38, 2.5, happy, 1.4, '#fff')}`;
      },
    },
  };

  return { room, tree, BUDDIES, timeOfDay, japanHour, themedRoom, themedTree, themedBuddy, season };
})();
