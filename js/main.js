// Renderiza projetos e animações de entrada

document.addEventListener('DOMContentLoaded', () => {
    renderProjects();
    initReveal();
    document.getElementById('year').textContent = new Date().getFullYear();
});

const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function renderProjects() {
    const list = document.getElementById('projects-list');
    if (!list || !window.projectsData) return;

    list.innerHTML = window.projectsData.map((p, i) => {
        const tags = (p.tags || []).map(t => (typeof t === 'string' ? t : t.name));
        const demo = p.link && p.link !== '#'
            ? `<a class="pill" href="${esc(p.link)}" target="_blank" rel="noopener"><i class="fas fa-up-right-from-square"></i> ${esc(p.linkLabel || 'Ver demo')}</a>` : '';
        const art = p.image
            ? `<img src="${esc(p.image)}" alt="Imagem do projeto ${esc(p.title)}" loading="lazy">`
            : (window.projectArt ? window.projectArt(p, i) : '');
        return `
        <article class="project reveal">
            <div class="project__art${p.image ? ' project__art--img' : ''}${p.fit === 'contain' ? ' project__art--contain' : ''}">${art}</div>
            <div class="project__body">
                <div class="project__tags">${tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>
                <h3>${esc(p.title)}</h3>
                <p>${esc(p.description)}</p>
                ${p.metric ? `<p class="project__metric"><i class="fas fa-chart-simple"></i>${esc(p.metric)}</p>` : ''}
                <p>
                    <a class="pill" href="${esc(p.github)}" target="_blank" rel="noopener"><i class="fab fa-github"></i> Ver no GitHub</a>
                    ${demo}
                </p>
            </div>
        </article>`;
    }).join('');
}

function initReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
        els.forEach(el => el.classList.add('is-visible'));
        return;
    }
    const io = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('is-visible');
                io.unobserve(e.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => io.observe(el));
}
