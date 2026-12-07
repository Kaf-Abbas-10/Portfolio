(() => {
  'use strict';
  const D = window.PORTFOLIO, P = D.profile;
  const $ = s => document.querySelector(s);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const safe = v => /^(https?:\/\/|mailto:|assets\/)/i.test(v || '') ? v : '#';
  const pad2 = n => String(n).padStart(2, '0');
  const ACC = '#ff4f12', INK = '#0b0b0a';
  const STATIC = location.search.includes('static') || matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (STATIC) document.documentElement.classList.add('static');

  /* ---------- Profile bits ---------- */
  document.title = `${P.name} — ${P.role}`;
  const mail = `mailto:${P.email}`;
  $('#cta-mail').href = mail;
  $('#email-link').href = mail;
  $('#email-link').textContent = P.email;
  document.querySelectorAll('.resume-link').forEach(a => { a.href = safe(P.resume); });
  $('#socials').innerHTML = [['GitHub', P.github], ['LinkedIn', P.linkedin], ['LeetCode', P.leetcode], ['Email', mail]]
    .filter(([, u]) => u)
    .map(([l, u]) => `<li><a href="${esc(safe(u))}"${u.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${l}</a></li>`).join('');
  $('#copyright').textContent = `©${new Date().getFullYear()} ${P.name}. All rights reserved.`;
  $('#place').textContent = P.location;

  /* ---------- Marquee ---------- */
  const mItems = D.marquee.map((t, i) => `<span class="marquee-item mi-${i % 4}">${esc(t)}</span>`).join('');
  $('#marquee').innerHTML = mItems + mItems; // doubled for a seamless loop

  /* ---------- Iso helpers for SVG art ---------- */
  // x runs along the right wall, y along the left wall, z is up. Origin = back floor corner.
  const mkIso = (ox, oy, k = 2, kz = 1) => (x, y, z = 0) => [ox + (x - y) * k, oy + (x + y) * (k / 2) - z * kz];
  const pts = arr => arr.map(p => p.map(n => n.toFixed(1)).join(',')).join(' ');
  const box = (iso, x, y, z, w, d, h, top, side1, side2, stroke = INK) => {
    const A = iso(x + w, y, z), B = iso(x + w, y + d, z), C = iso(x, y + d, z);
    const T0 = iso(x, y, z + h), TA = iso(x + w, y, z + h), TB = iso(x + w, y + d, z + h), TC = iso(x, y + d, z + h);
    return `<g stroke="${stroke}" stroke-width="1.3" stroke-linejoin="round">
      <polygon points="${pts([A, B, TB, TA])}" fill="${side1}"/>
      <polygon points="${pts([C, B, TB, TC])}" fill="${side2}"/>
      <polygon points="${pts([T0, TA, TB, TC])}" fill="${top}"/></g>`;
  };
  const wire = (iso, x, y, z, w, d, h) => {
    const c = [[x, y], [x + w, y], [x + w, y + d], [x, y + d]].map(([a, b]) => [iso(a, b, z), iso(a, b, z + h)]);
    let s = '';
    for (let i = 0; i < 4; i++) {
      const [b1, t1] = c[i], [b2, t2] = c[(i + 1) % 4];
      s += `<line x1="${b1[0]}" y1="${b1[1]}" x2="${b2[0]}" y2="${b2[1]}"/><line x1="${t1[0]}" y1="${t1[1]}" x2="${t2[0]}" y2="${t2[1]}"/><line x1="${b1[0]}" y1="${b1[1]}" x2="${t1[0]}" y2="${t1[1]}"/>`;
      s += `<circle cx="${t1[0]}" cy="${t1[1]}" r="2.4"/><circle cx="${b1[0]}" cy="${b1[1]}" r="2.4"/>`;
    }
    return s;
  };
  const chipLabel = (x, y, text, dark) => `<g font-family="JetBrains Mono, monospace" font-size="12"><rect x="${x}" y="${y}" width="${text.length * 7.3 + 18}" height="24" rx="12" fill="${dark ? INK : '#fff'}" stroke="${INK}" stroke-width="1.2"/><text x="${x + 9}" y="${y + 16}" fill="${dark ? '#fff' : INK}">${text}</text></g>`;
  const seg = (a, b) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`;

  /* ---------- StageAI visuals ---------- */
  const roomSVG = () => {
    const iso = mkIso(400, 250, 2, 1.6);
    let floorLines = '';
    for (let y = 10.5; y < 105; y += 10.5) floorLines += seg(iso(0, y), iso(105, y));
    const wallR = [iso(0, 0, 0), iso(105, 0, 0), iso(105, 0, 105), iso(0, 0, 105)];
    const wallL = [iso(0, 0, 0), iso(0, 105, 0), iso(0, 105, 105), iso(0, 0, 105)];
    const floor = [iso(0, 0), iso(105, 0), iso(105, 105), iso(0, 105)];
    const win = [iso(52, 0, 42), iso(88, 0, 42), iso(88, 0, 86), iso(52, 0, 86)];
    const art = [iso(0, 30, 52), iso(0, 56, 52), iso(0, 56, 80), iso(0, 30, 80)];
    const rug = [iso(22, 30), iso(84, 30), iso(84, 82), iso(22, 82)];
    const sel = [iso(24, 42), iso(78, 42), iso(78, 68), iso(24, 68)];
    const c = iso(51, 55, 0), up = iso(51, 55, 70), ax = iso(90, 55), ay = iso(51, 94);
    const lampTop = iso(91, 17, 60);
    const plant = iso(14, 92, 30);
    return `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="bgA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6efe9"/><stop offset="1" stop-color="#ebe3dc"/></linearGradient>
        <linearGradient id="wallR" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f8f4ee"/><stop offset="1" stop-color="#efe7de"/></linearGradient>
        <linearGradient id="wallL" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#efe8e0"/><stop offset="1" stop-color="#e4dbd1"/></linearGradient>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe0ef"/><stop offset="1" stop-color="#f6e2d3"/></linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#bgA)"/>
      <g stroke="${INK}" stroke-width="1.3" stroke-linejoin="round">
        <polygon points="${pts(wallL)}" fill="url(#wallL)"/>
        <polygon points="${pts(wallR)}" fill="url(#wallR)"/>
        <polygon points="${pts(floor)}" fill="#fbf8f3"/>
        <g stroke="#e2d9ce" stroke-width="1">${floorLines}</g>
        <polygon points="${pts(win)}" fill="url(#sky)"/>
        ${seg(iso(70, 0, 42), iso(70, 0, 86))}${seg(iso(52, 0, 64), iso(88, 0, 64))}
        <polygon points="${pts(art)}" fill="${ACC}" opacity=".9"/>
        <polygon points="${pts(rug)}" fill="#f3d6c8" stroke="none"/>
      </g>
      ${box(iso, 86, 12, 0, 10, 10, 12, '#fff', '#f1ece6', '#e6dfd6')}
      <g stroke="${INK}" stroke-width="1.3">${seg(iso(91, 17, 12), lampTop)}<ellipse cx="${lampTop[0]}" cy="${lampTop[1]}" rx="20" ry="9" fill="#fff"/></g>
      ${box(iso, 26, 44, 0, 50, 6, 30, '#ff7a45', ACC, '#d8400c')}
      ${box(iso, 26, 50, 0, 50, 16, 14, '#ff8a5a', ACC, '#d8400c')}
      ${box(iso, 26, 44, 0, 6, 22, 21, '#ff7a45', ACC, '#c83a08')}
      ${box(iso, 70, 44, 0, 6, 22, 21, '#ff7a45', ACC, '#c83a08')}
      ${box(iso, 8, 86, 0, 12, 12, 16, '#e9e2d9', '#d9cfc3', '#cbbfb1')}
      <g fill="#9bb08f" stroke="${INK}" stroke-width="1.2"><circle cx="${plant[0] - 10}" cy="${plant[1]}" r="13"/><circle cx="${plant[0] + 8}" cy="${plant[1] - 12}" r="15"/><circle cx="${plant[0]}" cy="${plant[1] - 30}" r="12"/></g>
      <polygon points="${pts(sel)}" fill="none" stroke="${ACC}" stroke-width="2" stroke-dasharray="7 5"/>
      <g stroke-width="2.4" stroke-linecap="round">
        <line x1="${c[0]}" y1="${c[1]}" x2="${ax[0]}" y2="${ax[1]}" stroke="${ACC}"/>
        <line x1="${c[0]}" y1="${c[1]}" x2="${ay[0]}" y2="${ay[1]}" stroke="${INK}"/>
        <line x1="${c[0]}" y1="${c[1]}" x2="${up[0]}" y2="${up[1]}" stroke="#5f6f9a"/>
      </g>
      <circle cx="${ax[0]}" cy="${ax[1]}" r="5" fill="${ACC}"/><circle cx="${ay[0]}" cy="${ay[1]}" r="5" fill="${INK}"/><circle cx="${up[0]}" cy="${up[1]}" r="5" fill="#5f6f9a"/>
      ${chipLabel(30, 56, 'depth · MoGe-2')}
      ${chipLabel(30, 88, 'segment · UperNet', true)}
      <g transform="translate(736 150)">
        <rect x="0" y="0" width="44" height="200" rx="10" fill="#fff" stroke="#e2ddd5"/>
        <g font-size="18" text-anchor="middle" font-family="Inter Tight, sans-serif" fill="${INK}">
          <rect x="6" y="8" width="32" height="32" rx="7" fill="${INK}"/><text x="22" y="30" fill="#fff">✥</text>
          <text x="22" y="70">⟳</text><text x="22" y="108">⤢</text><text x="22" y="146">↶</text><text x="22" y="184">↷</text>
        </g>
      </g>
    </svg>`;
  };

  const img3dSVG = () => {
    const iso = mkIso(560, 170, 2.4, 2);
    const parts = [[0, 0, 0, 40, 36, 14], [0, 0, 14, 40, 6, 36], [0, 0, 14, 6, 36, 18], [34, 0, 14, 6, 36, 18]];
    return `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="photo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9cfc4"/><stop offset="1" stop-color="#b9ab9c"/></linearGradient>
        <radialGradient id="glow" cx=".7" cy=".3" r=".7"><stop offset="0" stop-color="#ffe3d6"/><stop offset="1" stop-color="#f4f3ef"/></radialGradient>
      </defs>
      <rect width="800" height="500" fill="url(#glow)"/>
      <g transform="translate(70 90) rotate(-4)">
        <rect width="230" height="250" rx="6" fill="#fff" stroke="#e2ddd5"/>
        <rect x="12" y="12" width="206" height="190" rx="3" fill="url(#photo)"/>
        <path d="M60 170v-46c0-14 10-24 24-24h62c14 0 24 10 24 24v46Z" fill="#7d8f73"/>
        <rect x="48" y="132" width="134" height="34" rx="10" fill="#8ea383"/>
        <rect x="44" y="120" width="20" height="56" rx="8" fill="#6f8165"/><rect x="166" y="120" width="20" height="56" rx="8" fill="#6f8165"/>
        <path d="M62 176l-6 20M168 176l6 20" stroke="#4a3b2f" stroke-width="4" stroke-linecap="round"/>
        <text x="16" y="230" font-family="JetBrains Mono, monospace" font-size="12" fill="#8a8780">armchair.jpg</text>
      </g>
      <path d="M330 215h90" stroke="${ACC}" stroke-width="2.2" fill="none" stroke-dasharray="6 6"/>
      <path d="M414 207l12 8-12 8" fill="none" stroke="${ACC}" stroke-width="2.2"/>
      <g stroke="${ACC}" stroke-width="1.6" fill="${ACC}">${parts.map(p => wire(iso, ...p)).join('')}</g>
    </svg>`;
  };

  /* ---------- EZ-Drive visuals ---------- */
  const roadScene = glare => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="night${glare}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1020"/><stop offset=".45" stop-color="#1a1c2a"/><stop offset="1" stop-color="#0b0b0e"/></linearGradient>
        <radialGradient id="bloom${glare}"><stop offset="0" stop-color="#fffbe8"/><stop offset=".25" stop-color="#fff2c2" stop-opacity=".95"/><stop offset=".6" stop-color="#ffd27a" stop-opacity=".35"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="800" height="500" fill="url(#night${glare})"/>
      <path d="M0 250 120 228 250 240 380 214 520 236 660 220 800 240V260H0Z" fill="#14151c"/>
      <path d="M330 250h140l330 250H0Z" fill="#202229"/>
      <path d="M400 256v14M400 290v24M400 340v36M400 410v60" stroke="#e8e3d2" stroke-width="5" stroke-linecap="round" opacity=".8"/>
      <path d="M330 250 0 500M470 250 800 500" stroke="#3a3c46" stroke-width="3"/>
      <g transform="translate(518 286)"><circle cx="0" cy="-34" r="7" fill="#d6d2c4"/><path d="M0 -26v22M0 -14l-10 10M0 -14l10 6M0 -4l-8 18M0 -4l8 18" stroke="#d6d2c4" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="-12" cy="16" r="10" fill="none" stroke="#d6d2c4" stroke-width="3"/><circle cx="14" cy="16" r="10" fill="none" stroke="#d6d2c4" stroke-width="3"/></g>
      <rect x="408" y="236" width="70" height="30" rx="8" fill="#2b2d36"/>
      <circle cx="420" cy="256" r="5" fill="#fffbe8"/><circle cx="466" cy="256" r="5" fill="#fffbe8"/>
      ${glare === 'B'
        ? `<circle cx="443" cy="256" r="190" fill="url(#bloomB)"/><circle cx="420" cy="256" r="60" fill="url(#bloomB)"/><circle cx="466" cy="256" r="60" fill="url(#bloomB)"/><path d="M120 256H760" stroke="#fff6d8" stroke-width="3" opacity=".55"/>`
        : `<circle cx="443" cy="256" r="46" fill="url(#bloomA)" opacity=".7"/><rect x="380" y="214" width="126" height="84" rx="6" fill="#0b0b0e" opacity=".55" stroke="${ACC}" stroke-width="2.4" stroke-dasharray="8 6"/><rect x="380" y="190" width="100" height="20" rx="4" fill="${ACC}"/><text x="430" y="204" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#fff">GLARE · DIMMED</text><rect x="494" y="236" width="48" height="74" rx="4" fill="none" stroke="#8fe3b0" stroke-width="2"/><text x="518" y="326" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#8fe3b0">VISIBLE</text>`}
      <text x="776" y="34" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="11" fill="#8a8780">FRAME 0142</text>
    </svg>`;

  const pipelineSVG = () => {
    const steps = ['Capture', 'Detect', 'Mask', 'Dim'];
    const nodes = steps.map((s, i) => {
      const x = 70 + i * 175, hot = i === 3;
      return `<g><rect x="${x}" y="110" width="140" height="70" rx="8" fill="${hot ? ACC : '#fff'}" stroke="${INK}" stroke-width="1.3"/>
        <text x="${x + 14}" y="136" font-family="JetBrains Mono, monospace" font-size="11" fill="${hot ? '#fff' : '#8a8780'}">0${i + 1}</text>
        <text x="${x + 14}" y="164" font-family="Inter Tight, sans-serif" font-weight="650" font-size="22" letter-spacing="-1" fill="${hot ? '#fff' : INK}">${s}</text></g>`;
    }).join('');
    const links = [0, 1, 2].map(i => `<path d="M${210 + i * 175} 145h35" stroke="${INK}" stroke-width="1.3"/>`).join('');
    const lane = (y, label, n, color) => {
      let bars = '';
      const w = 590 / n;
      for (let i = 0; i < n; i++) bars += `<rect class="thread" x="${(150 + i * w).toFixed(1)}" y="${y}" width="${(w - 4).toFixed(1)}" height="26" rx="3" fill="${color}" style="animation-delay:${((i * 0.13) % 1.2).toFixed(2)}s"/>`;
      return `<text x="70" y="${y + 18}" font-family="JetBrains Mono, monospace" font-size="11" fill="${INK}">${label}</text>${bars}`;
    };
    return `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="800" height="500" fill="#f4f3ef"/>
      <g stroke="#e2ded6">${Array.from({ length: 9 }, (_, i) => `<line x1="${i * 100}" y1="0" x2="${i * 100}" y2="500"/>`).join('')}</g>
      ${links}${nodes}
      <path d="M140 205H665" stroke="${ACC}" stroke-width="1.2" stroke-dasharray="3 5"/>
      <circle r="6" fill="${ACC}"><animateMotion dur="2.6s" repeatCount="indefinite" path="M140 205 H 665"/></circle>
      ${lane(250, 'CUDA', 24, ACC)}
      ${lane(296, 'OPENMP', 8, INK)}
      <text x="70" y="392" font-family="Inter Tight, sans-serif" font-weight="650" font-size="32" letter-spacing="-1.5" fill="${INK}">Every frame, split across</text>
      <text x="70" y="430" font-family="Inter Tight, sans-serif" font-weight="650" font-size="32" letter-spacing="-1.5" fill="#8a8780">GPU threads and CPU cores.</text>
    </svg>`;
  };

  /* ---------- Projects ---------- */
  const projIcon = id => id === 'stageai'
    ? '<svg viewBox="0 0 12 12"><path d="M6 1 11 3.5v5L6 11 1 8.5v-5Z" fill="none" stroke="#fff" stroke-width="1.4"/></svg>'
    : '<svg viewBox="0 0 12 12"><circle cx="4" cy="6" r="2" fill="#fff"/><circle cx="8.5" cy="6" r="2" fill="#ff4f12"/></svg>';

  const cards = {
    stageai: () => `
      <div class="vcard halftone reveal">${roomSVG()}<span class="vlabel">01 · Photo → 3D room</span></div>
      <div class="vcard reveal" style="background:linear-gradient(135deg,#f4f3ef,#f6e6dd)"><span class="vlabel">02 · AI furniture designer</span>
        <div class="chat">
          <div class="bubble me">A walnut sofa, mid-century, about 2 m wide.</div>
          <div class="bubble ai">Added <b>Sofa · Walnut</b>, 200 × 90 × 80 cm. Place it by the window?</div>
          <div class="bubble me">Yes, and rotate it 90°.</div>
          <div class="bubble ai"><span class="typing"><i></i><i></i><i></i></span></div>
        </div></div>
      <div class="vcard reveal">${img3dSVG()}<span class="vlabel">03 · Image → 3D furniture</span>
        <div class="progress-mock"><div class="top"><span>generating textured mesh</span><span>GLB</span></div><div class="track"><div class="fill"></div></div></div></div>`,
    ezdrive: () => `
      <div class="vcard dark compare reveal" id="compare">
        <div class="layer before">${roadScene('B')}</div>
        <div class="layer after">${roadScene('A')}</div>
        <div class="handle"></div>
        <span class="vlabel">01 · Drag to compare</span>
        <span class="tagL">Raw frame</span><span class="tagR">EZ-Drive</span>
      </div>
      <div class="vcard reveal">${pipelineSVG()}<span class="vlabel">02 · Real-time pipeline</span></div>`
  };

  const projects = D.projects.filter(p => p.visible !== false);
  $('#projects').innerHTML = projects.map(p => `
    <article class="project" id="${esc(p.id)}">
      <div class="p-left">
        <div class="p-brand reveal"><span class="p-icon">${projIcon(p.id)}</span>${esc(p.title)}<span class="pill sm">${esc(p.dates)}</span></div>
        <div class="reveal">
          <h3 class="p-title">${esc(p.title)}</h3>
          <p class="p-kicker">${esc(p.kicker)}</p>
          <p class="p-desc">${esc(p.summary)}</p>
          <ul class="p-points">${p.points.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
          <div class="p-tags">${p.tags.map(t => `<span class="pill sm">${esc(t)}</span>`).join('')}</div>
          ${p.links?.length ? `<div class="p-tags">${p.links.map(l => `<a class="btn-chip" href="${esc(safe(l.url))}" target="_blank" rel="noopener noreferrer">${esc(l.label)} <span class="odot"></span></a>`).join('')}</div>` : ''}
        </div>
        ${p.stats?.length ? `<div class="p-stats reveal">${p.stats.map(s => `<div class="stat"><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join('')}</div>` : ''}
      </div>
      <div class="p-right">${cards[p.visual] ? cards[p.visual]() : ''}</div>
    </article>`).join('');

  /* ---------- More projects (clips) ---------- */
  const thumb = {
    face: () => {
      let dots = '';
      for (let a = 0; a < 360; a += 15) { const r = a * Math.PI / 180; dots += `<circle cx="${(150 + Math.cos(r) * 39).toFixed(1)}" cy="${(54 + Math.sin(r) * 44).toFixed(1)}" r="1.8"/>`; }
      return `<svg viewBox="0 0 300 104" preserveAspectRatio="xMidYMid meet"><rect width="300" height="104" fill="#16161a"/><g fill="${ACC}">${dots}<circle cx="136" cy="44" r="3"/><circle cx="164" cy="44" r="3"/><circle cx="150" cy="60" r="2.4"/></g><path d="M138 74q12 9 24 0" stroke="${ACC}" stroke-width="2" fill="none"/><path d="M122 14l10-10 6 9 12-11 12 11 6-9 10 10" fill="none" stroke="#fff" stroke-width="2"/></svg>`;
    },
    grid: () => {
      const seven = ['11111', '00001', '00010', '00100', '00100', '01000', '01000'];
      let px = '';
      seven.forEach((row, r) => [...row].forEach((v, c) => { px += `<rect x="${118 + c * 13}" y="${6 + r * 13}" width="11" height="11" rx="1" fill="${v === '1' ? ACC : '#2a2a30'}"/>`; }));
      return `<svg viewBox="0 0 300 104" preserveAspectRatio="xMidYMid meet"><rect width="300" height="104" fill="#16161a"/>${px}<text x="12" y="96" font-family="JetBrains Mono, monospace" font-size="10" fill="#8a8780">pred: 7</text></svg>`;
    },
    tensor: () => {
      const iso = mkIso(150, 12, 1.6, 1.3);
      let s = '';
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) s += box(iso, i * 12, j * 12, 0, 10, 10, (i + j) % 2 ? 14 : 24, (i + j) % 2 ? '#2a2a30' : ACC, '#1f1f24', '#26262c', '#555');
      return `<svg viewBox="0 0 300 104" preserveAspectRatio="xMidYMid meet"><rect width="300" height="104" fill="#16161a"/><g transform="translate(0 26)">${s}</g></svg>`;
    }
  };
  $('#more').innerHTML = D.more.filter(m => m.visible !== false).map(m => {
    const tag = m.url ? 'a' : 'div', href = m.url ? ` href="${esc(safe(m.url))}" target="_blank" rel="noopener noreferrer"` : '';
    return `<${tag} class="clip reveal"${href}>
      <div class="clip-title"><span>${esc(m.title)} - ${esc(m.file)}</span>${m.url ? '<span class="arrow-up">↗</span>' : ''}</div>
      <div class="clip-body"><div class="clip-thumb">${(thumb[m.art] || thumb.grid)()}</div></div>
      <div class="clip-sub">${esc(m.text)}</div></${tag}>`;
  }).join('');

  /* ---------- Experience ruler ---------- */
  const START = 2023, YEARS = 4, MONTHS = YEARS * 12;
  const toM = ym => { const [y, m] = ym.split('-').map(Number); return (y - START) * 12 + (m - 1); };
  const pct = m => `${(m / MONTHS * 100).toFixed(3)}%`;
  let ticks = '';
  for (let m = 0; m <= MONTHS; m++) {
    const major = m % 12 === 0;
    ticks += `<span class="tick${major ? ' major' : ''}" style="left:${pct(m)}"></span>`;
    if (major && m < MONTHS) ticks += `<span class="tick-label" style="left:${pct(m)}">${START + m / 12}</span>`;
  }
  const chrono = D.experience.map((e, i) => ({ ...e, i })).sort((a, b) => a.start.localeCompare(b.start));
  const lanes = chrono.map(e => {
    const s = toM(e.start), end = e.end ? toM(e.end) + 1 : s + 7;
    return `<div class="lane"><button class="bar${e.end ? '' : ' open-end'}" data-i="${e.i}" style="left:${pct(s)};width:${pct(end - s)}">
      <span><span class="b-co">${esc(e.company)}</span><br><span class="b-role">${esc(e.role)}</span></span>
      <span class="b-dates">${esc(e.dates)}</span></button></div>`;
  }).join('');
  $('#ruler').innerHTML = `<div class="ticks">${ticks}</div><div class="lanes">${lanes}</div>`;
  $('#exp-count').textContent = `(${pad2(D.experience.length)})`;
  $('#roles').innerHTML = D.experience.map((e, i) => `
    <li class="role reveal" id="role-${i}">
      <h3 class="role-co">${esc(e.company)}</h3>
      <div class="role-meta"><p class="r-title">${esc(e.role)}</p><span class="r-dates">${esc(e.dates)} · Remote</span></div>
      <ul class="role-points">${e.points.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
    </li>`).join('');
  document.querySelectorAll('.bar').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.bar').forEach(x => x.classList.toggle('active', x === b));
    const row = $(`#role-${b.dataset.i}`);
    row.scrollIntoView({ behavior: STATIC ? 'auto' : 'smooth', block: 'center' });
    row.classList.remove('flash'); void row.offsetWidth; row.classList.add('flash');
  }));

  /* ---------- Skills ---------- */
  const shape = ['0001000', '0101010', '0011100', '1111111', '0011100', '0101010', '0001000'];
  const dots = $('#dots');
  dots.innerHTML = shape.join('').split('').map(v => `<i class="${v === '1' ? 'on' : ''}"></i>`).join('');
  if (!STATIC) {
    const on = [...dots.children].filter(d => d.classList.contains('on'));
    setInterval(() => { on.forEach(d => d.classList.remove('hot')); for (let k = 0; k < 3; k++) on[Math.floor(Math.random() * on.length)].classList.add('hot'); }, 700);
  }
  const total = D.skills.length + 1;
  const ed = P.education;
  $('#carousel').innerHTML = D.skills.map((g, i) => `
    <article class="scard">
      <div class="scard-top"><span class="pill sm">${esc(g.group)}</span><span class="scard-n">${pad2(i + 1)}/${pad2(total)}</span></div>
      <h3>${g.items.map(t => `<span>${esc(t)}</span>`).join(', ')}.</h3>
      <div class="scard-foot"><div class="lbl">${esc(g.group)}<small>${g.items.length} skills</small></div><div class="block"><span>${pad2(g.items.length)}</span></div></div>
    </article>`).join('') + `
    <article class="scard">
      <div class="scard-top"><span class="pill sm">Education</span><span class="scard-n">${pad2(total)}/${pad2(total)}</span></div>
      <h3><span>${esc(ed.degree)}</span> at <span>${esc(ed.school)}</span>, ${esc(ed.place)}.</h3>
      <div class="scard-foot"><div class="lbl">Education<small>${esc(ed.dates)}</small></div><div class="block edu-block"><span>BSCS</span></div></div>
    </article>`;
  const car = $('#carousel'), bar = $('#progress-bar');
  const step = () => (car.querySelector('.scard')?.offsetWidth || 400) + 16;
  $('#prev').addEventListener('click', () => car.scrollBy({ left: -step() }));
  $('#next').addEventListener('click', () => car.scrollBy({ left: step() }));
  const updBar = () => { bar.style.width = `${car.clientWidth / car.scrollWidth * 100}%`; bar.style.left = `${car.scrollLeft / car.scrollWidth * 100}%`; };
  car.addEventListener('scroll', updBar, { passive: true }); addEventListener('resize', updBar); updBar();

  /* ---------- Compare slider ---------- */
  const cmp = $('#compare');
  if (cmp) {
    const set = x => { const r = cmp.getBoundingClientRect(); cmp.style.setProperty('--x', `${Math.min(96, Math.max(4, (x - r.left) / r.width * 100))}%`); };
    let drag = false;
    cmp.addEventListener('pointerdown', ev => { drag = true; cmp.setPointerCapture(ev.pointerId); set(ev.clientX); });
    cmp.addEventListener('pointermove', ev => { if (drag) set(ev.clientX); });
    cmp.addEventListener('pointerup', () => { drag = false; });
    cmp.addEventListener('pointercancel', () => { drag = false; });
  }

  /* ---------- Clock (Kaf's local time) ---------- */
  $('#ticks').innerHTML = Array.from({ length: 12 }, (_, i) => { const a = i * 30 * Math.PI / 180; return `<circle cx="${(35 + Math.sin(a) * 28).toFixed(1)}" cy="${(35 - Math.cos(a) * 28).toFixed(1)}" r="1" fill="#b9b6af"/>`; }).join('');
  const fParts = new Intl.DateTimeFormat('en-US', { timeZone: P.timezone, hour: 'numeric', minute: 'numeric', second: 'numeric', hourCycle: 'h23' });
  const fShow = new Intl.DateTimeFormat('en-US', { timeZone: P.timezone, hour: 'numeric', minute: '2-digit', weekday: 'long', month: 'short', day: 'numeric', timeZoneName: 'short' });
  const rot = (id, deg) => $(id).setAttribute('transform', `rotate(${deg.toFixed(1)} 35 35)`);
  const tick = () => {
    const now = new Date();
    const t = Object.fromEntries(fParts.formatToParts(now).map(p => [p.type, Number(p.value)]));
    rot('#hh', ((t.hour % 12) + t.minute / 60) * 30); rot('#mh', t.minute * 6); rot('#sh', t.second * 6);
    const s = Object.fromEntries(fShow.formatToParts(now).map(p => [p.type, p.value]));
    $('#time').textContent = `${s.hour}:${s.minute} ${s.dayPeriod} ${s.weekday}, ${s.month} ${s.day} (${s.timeZoneName})`;
  };
  tick(); setInterval(tick, 1000);

  /* ---------- Copy email ---------- */
  $('#copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(P.email); $('#copied').textContent = 'Copied!'; }
    catch { $('#copied').textContent = 'Select and copy above'; }
    setTimeout(() => { $('#copied').textContent = ''; }, 2200);
  });

  /* ---------- Nav ---------- */
  const nav = $('#nav'), menuBtn = $('#menu-btn'), links = $('#nav-links');
  const onScroll = () => nav.classList.toggle('solid', scrollY > 20);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const closeMenu = () => { links.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.textContent = 'Menu'; };
  menuBtn.addEventListener('click', () => { const o = links.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', String(o)); menuBtn.textContent = o ? 'Close' : 'Menu'; });
  links.addEventListener('click', ev => { if (ev.target.closest('a')) closeMenu(); });

  /* ---------- Motion: intro + reveal on scroll ---------- */
  const watched = document.querySelectorAll('.reveal, .vcard, .ruler-scroll');
  if (STATIC || !('IntersectionObserver' in window)) {
    document.documentElement.classList.add('loaded');
    watched.forEach(el => el.classList.add('in-view'));
  } else {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in-view'); io.unobserve(en.target); } }), { threshold: 0.15 });
    watched.forEach(el => io.observe(el));
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => requestAnimationFrame(() => document.documentElement.classList.add('loaded')));
  }
})();
