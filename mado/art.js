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


  // The pixel-art room, derived from Joe's approved handheld mockup (2026-12-19).
  // This IS the product art. The old picturebook presentation is abandoned:
  // do not revive it as the live identity (see AGENTS.md).
  const PIXEL_ROOM = 'data:image/webp;base64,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';
  const GREEN_PERSON = `<g transform="translate(118 196) scale(0.62)" stroke="#37c93a" stroke-linecap="round" fill="none">
    <ellipse cx="50" cy="92" rx="20" ry="5" fill="#000" opacity=".25" stroke="none"/>
    <circle cx="50" cy="24" r="13" fill="#37c93a" stroke="none"/>
    <path d="M50 38 L50 64" stroke-width="13"/>
    <path d="M50 46 L34 62 M50 46 L66 62" stroke-width="10"/>
    <path d="M50 64 L38 90 M50 64 L62 90" stroke-width="11"/></g>`;

  // ---------- Room ----------
  function room({ home, buddySvg, time = timeOfDay(), growth = null, quiet = 0, weather = 'clear' }) {
    const n = isNight(time);
    return `<svg viewBox="0 0 400 284" preserveAspectRatio="xMidYMid slice" class="room" aria-hidden="true">
      <image href="${PIXEL_ROOM}" x="0" y="0" width="400" height="284" preserveAspectRatio="xMidYMid slice" style="image-rendering:pixelated"/>
      ${GREEN_PERSON}
      <g transform="translate(300 262) scale(1.1)"><g class="buddy" id="buddyLayer">${buddySvg}</g></g>
      ${n ? '<rect width="400" height="284" fill="#16204d" opacity=".28"/>' : ''}
      ${time === 'evening' ? '<rect width="400" height="284" fill="#ff9a4d" opacity=".12"/>' : ''}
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
