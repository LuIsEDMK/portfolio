// Gráficos e efeitos do portfólio: rede de partículas, ilustrações dos projetos e painel do GitHub.
// Tudo em Canvas/SVG puro, sem bibliotecas.

const GH_USER = 'LuIsEDMK';

// Cópia dos dados públicos (dez/2026), usada só se a API do GitHub falhar (limite de requisições, offline...)
const GH_SNAPSHOT = [
    ['ai-agent-dashboard', 'Jupyter Notebook', '2026-05-20', '2026-05-20'],
    ['analise-de-temperatura', 'Jupyter Notebook', '2025-04-24', '2025-04-24'],
    ['Analises-de-dados-', 'Jupyter Notebook', '2025-10-24', '2025-10-24'],
    ['Analises-de-dados-filmes-letterbox-site', 'Java', '2026-01-14', '2026-01-14'],
    ['aulas-de-machine-learn-', 'Jupyter Notebook', '2025-04-24', '2025-04-24'],
    ['chatbot-rag-langchain', 'Python', '2026-03-06', '2026-03-06'],
    ['cv', 'HTML', '2026-03-07', '2026-03-07'],
    ['demand-forecasting-lstm', 'Python', '2026-03-06', '2026-03-06'],
    ['Estudos-de-moto-no-brasil', 'Svelte', '2026-03-03', '2026-03-05'],
    ['fraud-detection-ml', 'Python', '2026-03-06', '2026-03-06'],
    ['harpia', 'Python', '2026-03-03', '2026-03-03'],
    ['heart-disease-prediction', 'Python', '2026-03-06', '2026-03-06'],
    ['LuIsEDMK', null, '2025-11-24', '2026-05-14'],
    ['Meu-diario', 'TypeScript', '2026-06-19', '2026-06-19'],
    ['object-detection-yolo', 'Python', '2026-03-06', '2026-03-06'],
    ['olist-ecommerce-ml', 'Python', '2026-06-01', '2026-06-01'],
    ['portfolio', 'HTML', '2026-03-06', '2026-03-07'],
    ['previsao-asfalto-sao-luis', 'HTML', '2026-05-13', '2026-05-22'],
    ['SADEUWU.github.io', null, '2022-11-07', '2022-11-07'],
    ['SALARIO', 'Jupyter Notebook', '2022-10-30', '2023-04-11'],
    ['sentiment-analysis-bert', 'Python', '2026-03-06', '2026-03-06'],
    ['treino-upper-body', 'HTML', '2026-02-05', '2026-02-05'],
].map(([name, language, created_at, pushed_at]) => ({ name, language, created_at, pushed_at }));

const SVG_NS = 'http://www.w3.org/2000/svg';
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const escHTML = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function el(tag, attrs = {}, parent) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    if (parent) parent.appendChild(node);
    return node;
}

function onVisible(target, fn) {
    if (!('IntersectionObserver' in window)) return fn();
    const io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) { io.disconnect(); fn(); }
    }, { threshold: 0.25 });
    io.observe(target);
}

function mulberry32(a) {
    return () => {
        a |= 0; a = a + 0x6D2B79F5 | 0;
        let t = Math.imul(a ^ a >>> 15, 1 | a);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
}

// ---------- tooltip compartilhado ----------
const tip = document.createElement('div');
tip.className = 'tip';
tip.hidden = true;
document.addEventListener('DOMContentLoaded', () => document.body.appendChild(tip));

function moveTip(e) {
    const pad = 14;
    const r = tip.getBoundingClientRect();
    let x = e.clientX + pad, y = e.clientY + pad;
    if (x + r.width > innerWidth - 8) x = e.clientX - r.width - pad;
    if (y + r.height > innerHeight - 8) y = e.clientY - r.height - pad;
    tip.style.transform = `translate(${x}px, ${y}px)`;
}
function bindTip(node, html) {
    node.addEventListener('pointerenter', e => { tip.innerHTML = html; tip.hidden = false; moveTip(e); });
    node.addEventListener('pointermove', moveTip);
    node.addEventListener('pointerleave', () => { tip.hidden = true; });
}

// ==========================================================
// 1. REDE DE PARTÍCULAS (hero e contato)
// ==========================================================
function initParticles(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const host = canvas.parentElement;
    const LINK = 130, MOUSE = 170;
    const mouse = { x: -9999, y: -9999 };
    let w = 0, h = 0, pts = [], raf = null;

    function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = canvas.clientWidth; h = canvas.clientHeight;
        canvas.width = w * dpr; canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const n = Math.round(Math.min(120, (w * h) / 10000));
        pts = Array.from({ length: n }, () => ({
            x: Math.random() * w, y: Math.random() * h,
            vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4,
            r: Math.random() * 1.6 + 1,
        }));
    }

    function draw() {
        ctx.clearRect(0, 0, w, h);
        for (const p of pts) {
            p.x += p.vx; p.y += p.vy;
            if (p.x < 0 || p.x > w) p.vx *= -1;
            if (p.y < 0 || p.y > h) p.vy *= -1;
        }
        ctx.lineWidth = 1;
        for (let i = 0; i < pts.length; i++) {
            const a = pts[i];
            for (let j = i + 1; j < pts.length; j++) {
                const b = pts[j];
                const d = Math.hypot(a.x - b.x, a.y - b.y);
                if (d < LINK) {
                    ctx.strokeStyle = `rgba(255,255,255,${(1 - d / LINK) * .35})`;
                    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
                }
            }
            const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
            if (dm < MOUSE) {
                ctx.strokeStyle = `rgba(255,255,255,${(1 - dm / MOUSE) * .7})`;
                ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
            }
        }
        ctx.fillStyle = 'rgba(255,255,255,.75)';
        for (const p of pts) { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill(); }
    }

    function loop() { draw(); raf = requestAnimationFrame(loop); }
    function start() { if (!raf && !reduceMotion) loop(); }
    function stop() { cancelAnimationFrame(raf); raf = null; }

    resize();
    draw();
    let t;
    window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => { resize(); draw(); }, 150); });
    host.addEventListener('pointermove', e => {
        const r = canvas.getBoundingClientRect();
        mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
        if (reduceMotion) draw();
    });
    host.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; if (reduceMotion) draw(); });

    // só anima quando está na tela (economiza bateria)
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop())).observe(host);
    } else start();
}

// ==========================================================
// 2. ILUSTRAÇÕES DOS PROJETOS (decorativas, 400×260)
// ==========================================================
function projectArt(p, index) {
    const k = [p.title, p.tech, ...(p.tags || []).map(t => (typeof t === 'string' ? t : t.name))].join(' ').toLowerCase();
    const type = p.art
        || (/time series|forecast|lstm|previs/.test(k) ? 'line'
        : /classif|xgboost|fraud|forest|health|risco/.test(k) ? 'roc'
        : /nlp|bert|sentiment/.test(k) ? 'bars'
        : /vision|yolo|detec/.test(k) ? 'boxes'
        : 'clusters');
    const r = mulberry32(index + 7);
    const grid = [70, 120, 170, 220].map(y => `<line class="art-grid" x1="30" x2="370" y1="${y}" y2="${y}"/>`).join('');
    let body;

    if (type === 'line') {
        // série histórica + previsão com faixa de incerteza
        const hist = [];
        let y = 170;
        for (let i = 0; i <= 23; i++) {
            const x = 30 + i * 10;
            y += (r() - .5) * 18 - 1.4;
            hist.push([x, y + Math.sin(i / 2) * 14]);
        }
        const [lx, ly] = hist[hist.length - 1];
        const fc = [], up = [], lo = [];
        for (let i = 0; i <= 12; i++) {
            const x = lx + i * 10, yy = ly - i * 2.2 + Math.sin((i + 24) / 2) * 14, s = 4 + i * 3.2;
            fc.push([x, yy]); up.push([x, yy - s]); lo.push([x, yy + s]);
        }
        const pts = a => a.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
        body = `${grid}
            <polygon class="art-band" points="${pts(up)} ${pts(lo.reverse())}"/>
            <line class="art-dash" x1="${lx}" x2="${lx}" y1="40" y2="235"/>
            <polyline class="art-line" points="${pts(hist)}"/>
            <polyline class="art-dash" points="${pts(fc)}"/>
            <text class="art-label" x="${lx + 8}" y="52">PREVISÃO</text>`;
    } else if (type === 'roc') {
        // curva ROC (formato varia por projeto)
        const curve = `M60,230 C${(64 + r() * 30).toFixed(0)},${(70 + r() * 70).toFixed(0)} ${(110 + r() * 80).toFixed(0)},${(42 + r() * 25).toFixed(0)} 360,40`;
        body = `${grid}
            <path class="art-band" d="${curve} L360,230 Z"/>
            <line class="art-dash" x1="60" y1="230" x2="360" y2="40"/>
            <path class="art-line" d="${curve}"/>
            <polyline class="art-grid" points="60,30 60,230 370,230" style="stroke:rgba(255,255,255,.5)"/>
            <text class="art-label" x="250" y="200">CURVA ROC</text>`;
    } else if (type === 'hist') {
        // histograma + curva de densidade (Weibull k=2)
        const n = 16, x0 = 40, x1 = 360, base = 225, bw = (x1 - x0) / n;
        const pdf = x => 2 * x * Math.exp(-x * x);
        const scale = 165 / pdf(Math.SQRT1_2);
        const barsSvg = Array.from({ length: n }, (_, i) => {
            const xm = ((i + .5) / n) * 2.8;
            const hgt = Math.max(3, pdf(xm) * scale * (0.82 + r() * 0.36));
            return `<rect class="art-soft" x="${(x0 + i * bw + 1.5).toFixed(1)}" y="${(base - hgt).toFixed(1)}" width="${(bw - 3).toFixed(1)}" height="${hgt.toFixed(1)}" rx="3"/>`;
        }).join('');
        const curve = Array.from({ length: 57 }, (_, i) => {
            const x = (i / 56) * 2.8;
            return `${(x0 + (x / 2.8) * (x1 - x0)).toFixed(1)},${(base - pdf(x) * scale).toFixed(1)}`;
        }).join(' ');
        body = `${grid}${barsSvg}
            <polyline class="art-line" points="${curve}"/>
            <line class="art-grid" x1="30" x2="370" y1="${base}" y2="${base}" style="stroke:rgba(255,255,255,.5)"/>
            <text class="art-label" x="250" y="62">WEIBULL</text>`;
    } else if (type === 'heat') {
        // heatmap (ex.: nota média por gênero × década)
        const cols = 8, rows = 5, cw = 40, ch = 38, ox = 40, oy = 34;
        body = Array.from({ length: rows * cols }, (_, i) => {
            const c = i % cols, rr = Math.floor(i / cols);
            const v = Math.min(1, Math.max(.08, .25 + (c / cols) * .4 + (r() - .5) * .5 - rr * .04));
            return `<rect x="${ox + c * cw}" y="${oy + rr * ch}" width="${cw - 4}" height="${ch - 4}" rx="4" fill="rgba(255,255,255,${v.toFixed(2)})"/>`;
        }).join('') + `<text class="art-label" x="${ox}" y="${oy + rows * ch + 16}">DÉCADA →</text>`;
    } else if (type === 'network') {
        // grafo do agente + rastro (trace) das etapas
        const center = [200, 100];
        const nodes = [[90, 50, 'LLM'], [310, 50, 'TOOLS'], [80, 150, 'MEMÓRIA'], [320, 150, 'POSTGRES']];
        const edges = nodes.map(([x, y]) => `<line class="art-dash" x1="${center[0]}" y1="${center[1]}" x2="${x}" y2="${y}"/>`).join('');
        const nodeSvg = nodes.map(([x, y, l]) => `
            <circle class="art-soft" cx="${x}" cy="${y}" r="22"/>
            <circle class="art-dot" cx="${x}" cy="${y}" r="6"/>
            <text class="art-label" x="${x}" y="${y + 38}" text-anchor="middle">${l}</text>`).join('');
        const spans = [[60, 120], [100, 70], [175, 95], [275, 65]].map(([x, w], i) =>
            `<rect class="${i === 2 ? 'art-fill' : 'art-soft'}" x="${x}" y="${208 + (i % 2) * 14}" width="${w}" height="10" rx="3"/>`).join('');
        body = `${edges}${nodeSvg}
            <circle class="art-fill" cx="${center[0]}" cy="${center[1]}" r="30"/>
            <text class="art-label" x="${center[0]}" y="${center[1] + 4}" text-anchor="middle" style="fill:#4a1349">AGENTE</text>
            <line class="art-grid" x1="40" x2="360" y1="200" y2="200" style="stroke:rgba(255,255,255,.35)"/>
            ${spans}`;
    } else if (type === 'bars') {
        // barras horizontais (scores / atenção)
        body = Array.from({ length: 7 }, (_, i) => {
            const wdt = 60 + r() * 250, hi = i === 2;
            return `<rect class="${hi ? 'art-fill' : 'art-soft'}" x="40" y="${36 + i * 28}" width="${wdt.toFixed(0)}" height="16" rx="4"/>`;
        }).join('');
    } else if (type === 'boxes') {
        // nuvem de pontos com caixas de detecção
        const dots = Array.from({ length: 70 }, () =>
            `<circle class="art-dot-soft" cx="${(20 + r() * 360).toFixed(0)}" cy="${(20 + r() * 220).toFixed(0)}" r="${(1.5 + r() * 2).toFixed(1)}"/>`).join('');
        const box = (x, y, w, h, lbl) => `
            <rect class="art-box" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/>
            <rect class="art-fill" x="${x}" y="${y - 18}" width="${lbl.length * 8 + 12}" height="18" rx="3"/>
            <text class="art-label" x="${x + 6}" y="${y - 5}" style="fill:#4a1349">${lbl}</text>`;
        body = dots + box(50, 70, 120, 110, 'OBJ 1') + box(220, 110, 110, 90, 'OBJ 2');
    } else {
        // clusters (dispersão)
        const centers = [[120, 100], [270, 90], [200, 190]];
        body = grid + centers.map(([cx, cy], c) => Array.from({ length: 26 }, () => {
            const a = r() * Math.PI * 2, d = Math.sqrt(r()) * 50;
            return `<circle class="${c === 0 ? 'art-dot' : 'art-dot-soft'}" cx="${(cx + Math.cos(a) * d).toFixed(0)}" cy="${(cy + Math.sin(a) * d * .8).toFixed(0)}" r="4"/>`;
        }).join('')).join('');
    }
    return `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${body}</svg>`;
}

window.projectArt = projectArt;

// ==========================================================
// 3. PAINEL DO GITHUB (dados ao vivo da API pública)
// ==========================================================
async function loadRepos() {
    try {
        const r = await fetch(`https://api.github.com/users/${GH_USER}/repos?per_page=100`);
        if (!r.ok) throw new Error(r.status);
        const data = await r.json();
        return { repos: data.filter(x => !x.fork), live: true };
    } catch {
        return { repos: GH_SNAPSHOT, live: false };
    }
}

async function renderGitHub() {
    const tiles = document.getElementById('gh-tiles');
    if (!tiles) return;
    const { repos, live } = await loadRepos();
    const now = new Date();

    // --- números
    const langs = new Map();
    repos.forEach(r => { if (r.language) langs.set(r.language, (langs.get(r.language) || 0) + 1); });
    const active = repos.filter(r => (now - new Date(r.pushed_at)) / 864e5 <= 180).length;
    const lastPush = repos.map(r => new Date(r.pushed_at)).sort((x, y) => y - x)[0];
    const days = Math.max(0, Math.round((now - lastPush) / 864e5));

    tiles.innerHTML = [
        [repos.length, 'repositórios públicos'],
        [langs.size, 'linguagens'],
        [active, 'ativos nos últimos 6 meses'],
        [days === 0 ? 'hoje' : `${days}d`, 'desde o último push'],
    ].map(([v, l]) => `<div class="tile"><span class="tile__n">${v}</span><span class="tile__l">${l}</span></div>`).join('');

    // --- barras por linguagem
    const bars = document.getElementById('lang-bars');
    const sorted = [...langs.entries()].sort((x, y) => y[1] - x[1]);
    const max = sorted[0]?.[1] || 1;
    bars.innerHTML = sorted.map(([lang, count]) => `
        <div class="bar-row" data-lang="${escHTML(lang)}">
            <span class="bar-row__label">${escHTML(lang)}</span>
            <span class="bar-row__track"><span class="bar-row__fill" style="--w:${(count / max) * 100}%"></span></span>
            <span class="bar-row__val">${count}</span>
        </div>`).join('');
    bars.querySelectorAll('.bar-row').forEach(row => {
        const lang = row.dataset.lang;
        const names = repos.filter(r => r.language === lang).map(r => r.name);
        bindTip(row, `<b>${escHTML(lang)} · ${names.length}</b><br>${names.slice(0, 8).map(escHTML).join('<br>')}${names.length > 8 ? `<br>+${names.length - 8}` : ''}`);
    });
    onVisible(bars, () => bars.classList.add('is-drawn'));
    const noLang = repos.filter(r => !r.language).length;
    document.getElementById('lang-note').textContent =
        noLang ? `${noLang} repositório${noLang > 1 ? 's' : ''} sem linguagem detectada não aparece${noLang > 1 ? 'm' : ''}.` : '';

    // --- linha do tempo por trimestre
    const timeline = document.getElementById('timeline');
    const draw = () => renderTimeline(timeline, repos, now);
    draw();
    let t;
    window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(draw, 150); });
    onVisible(timeline, () => timeline.classList.add('is-drawn'));

    document.getElementById('gh-source').textContent = live
        ? `Fonte: API pública do GitHub, consultada agora (${now.toLocaleDateString('pt-BR')}).`
        : 'Fonte: cópia dos dados públicos do GitHub (dez/2026). A API não respondeu.';
}

function renderTimeline(svg, repos, now) {
    const W = Math.max(260, svg.parentElement.clientWidth);
    const H = 220, m = { l: 28, r: 8, t: 16, b: 30 };
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('height', H);
    svg.innerHTML = '';

    const q = d => d.getFullYear() * 4 + Math.floor(d.getMonth() / 3);
    const first = Math.min(...repos.map(r => q(new Date(r.created_at))));
    const last = q(now);
    const buckets = Array.from({ length: last - first + 1 }, (_, i) => ({ key: first + i, repos: [] }));
    repos.forEach(r => buckets[q(new Date(r.created_at)) - first].repos.push(r.name));

    const max = Math.max(...buckets.map(b => b.repos.length));
    const top = Math.max(4, Math.ceil(max / 4) * 4);
    const band = (W - m.l - m.r) / buckets.length;
    const bw = Math.max(4, Math.min(28, band - 2));
    const sy = v => H - m.b - (v / top) * (H - m.t - m.b);

    for (let v = 0; v <= top; v += top / 4) {
        el('line', { x1: m.l, x2: W - m.r, y1: sy(v), y2: sy(v), class: v === 0 ? 'axis' : 'grid' }, svg);
        el('text', { x: m.l - 6, y: sy(v) + 4, class: 'tick', 'text-anchor': 'end' }, svg).textContent = v;
    }

    let lastLabelX = -Infinity;
    buckets.forEach((b, i) => {
        const year = Math.floor(b.key / 4), qt = (b.key % 4) + 1;
        const cx = m.l + band * i + band / 2;
        if ((qt === 1 || i === 0) && cx - lastLabelX >= 40) {
            el('text', { x: cx, y: H - m.b + 18, class: 'tick', 'text-anchor': 'middle' }, svg).textContent = year;
            lastLabelX = cx;
        }
        const n = b.repos.length;
        if (n) {
            const x = cx - bw / 2, y0 = sy(0), y1 = sy(n), r = Math.min(4, bw / 2, y0 - y1);
            el('path', {
                d: `M${x},${y0} V${y1 + r} Q${x},${y1} ${x + r},${y1} H${x + bw - r} Q${x + bw},${y1} ${x + bw},${y1 + r} V${y0} Z`,
                class: 'col',
            }, svg).style.setProperty('--d', `${i * 30}ms`);
        }
        const hit = el('rect', { x: m.l + band * i, y: m.t, width: band, height: H - m.t - m.b, class: 'hit' }, svg);
        const names = b.repos;
        bindTip(hit, `<b>${qt}º tri ${year} · ${n} repo${n === 1 ? '' : 's'}</b>${names.length ? '<br>' + names.slice(0, 8).map(escHTML).join('<br>') : ''}${names.length > 8 ? `<br>+${names.length - 8}` : ''}`);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initParticles(document.getElementById('particles'));
    initParticles(document.getElementById('particles-2'));
    renderGitHub();
});
