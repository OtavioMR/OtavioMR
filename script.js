(function () {
  'use strict';
  var root = document.documentElement;
  var SVG_NS = 'http://www.w3.org/2000/svg';

  /* ---------- Tema ---------- */
  var toggle = document.querySelector('.theme-toggle');
  var metaTheme = document.querySelector('meta[name="theme-color"]');
  var THEME_COLORS = { light: '#fafaf8', dark: '#0e1116' };

  function hasSaved() {
    try { return !!localStorage.getItem('theme'); } catch (e) { return false; }
  }
  function applyTheme(t) {
    root.setAttribute('data-theme', t);
    if (toggle) toggle.setAttribute('aria-pressed', String(t === 'dark'));
    if (metaTheme) metaTheme.setAttribute('content', THEME_COLORS[t]);
  }
  applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }
  var mq = matchMedia('(prefers-color-scheme: dark)');
  var onSystemChange = function (e) { if (!hasSaved()) applyTheme(e.matches ? 'dark' : 'light'); };
  if (mq.addEventListener) mq.addEventListener('change', onSystemChange);
  else if (mq.addListener) mq.addListener(onSystemChange);

  /* ---------- Projetos ---------- */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function icon(kind) {
    var svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', '16');
    svg.setAttribute('height', '16');
    svg.setAttribute('aria-hidden', 'true');
    var p = document.createElementNS(SVG_NS, 'path');
    if (kind === 'repo') {
      svg.setAttribute('fill', 'currentColor');
      p.setAttribute('d', 'M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z');
    } else {
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '2');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
      p.setAttribute('d', 'M7 17 17 7M8 7h9v9');
    }
    svg.appendChild(p);
    return svg;
  }

  function card(p) {
    var a = el('article', 'project-card' + (p.featured ? ' project-card--featured' : ''));

    var fig = el('figure');
    var img = document.createElement('img');
    img.src = p.image;
    img.alt = p.imageAlt || p.title;
    img.width = 1280;
    img.height = 720;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.onerror = function () {
      var fb = el('div', 'img-fallback', p.title);
      fb.setAttribute('role', 'img');
      fb.setAttribute('aria-label', img.alt);
      fig.replaceChild(fb, img);
    };
    fig.appendChild(img);
    a.appendChild(fig);

    a.appendChild(el('p', 'context', p.context));
    a.appendChild(el('h3', null, p.title));
    a.appendChild(el('p', 'role', p.role));
    a.appendChild(el('p', 'summary', p.summary));

    var tags = el('ul', 'tags');
    (p.tags || []).forEach(function (t) { tags.appendChild(el('li', 'tag', t)); });
    a.appendChild(tags);

    var links = el('div', 'links');
    (p.links || []).forEach(function (l) {
      var link = el('a');
      link.href = l.url;
      link.target = '_blank';
      link.rel = 'noopener';
      if (l.kind === 'repo') link.appendChild(icon('repo'));
      link.appendChild(document.createTextNode(l.label));
      if (l.kind === 'deploy' || l.kind === 'docs') link.appendChild(icon('external'));
      links.appendChild(link);
    });
    a.appendChild(links);
    return a;
  }

  function renderProjects(list) {
    var grid = document.getElementById('projects-grid');
    if (!grid || !list) return;
    var ordered = list.filter(function (p) { return p.featured; })
      .concat(list.filter(function (p) { return !p.featured; }));
    ordered.forEach(function (p) { grid.appendChild(card(p)); });
  }
  renderProjects(window.PROJECTS);

  /* ---------- Rodapé ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Nav ativa ---------- */
  var links = document.querySelectorAll('.site-header nav a');
  var map = {};
  links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.classList.remove('is-active'); });
        var a = map[e.target.id];
        if (a) a.classList.add('is-active');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) {
      var s = document.getElementById(id);
      if (s) io.observe(s);
    });
  }
})();
