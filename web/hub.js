(() => {
  'use strict';
  const hashes = {incidents:['type','安全事件'],vulnerabilities:['type','最新漏洞'],funding:['type','融资'],products:['type','产品发布'],features:['type','功能发布'],standards:['section','行业标准'],documents:['section','技术文档']};
  for (const zone of document.querySelectorAll('[data-filter-zone]')) {
    const input = zone.querySelector('input[type=search]'), selects = [...zone.querySelectorAll('select')];
    const rows = [...zone.querySelectorAll('[data-search]')], count = zone.querySelector('[data-count]'), empty = zone.querySelector('[data-empty]');
    const topicSelect = selects.find(s => s.dataset.field === 'topic');
    const topicRoutes = JSON.parse(zone.dataset.topicRoutes || '{}');
    function topicDestination() {
      const route = topicRoutes[topicSelect?.value];
      if (!route) return null;
      const target = new URL(route, location.href);
      for (const select of selects) {
        if (select !== topicSelect && select.value) target.searchParams.set(select.dataset.field, select.value);
      }
      if (input.value.trim()) target.searchParams.set('q', input.value.trim());
      return target;
    }
    function render() {
      const q = input.value.trim().toLocaleLowerCase(); let n = 0;
      for (const row of rows) {
        const yes = (!q || row.dataset.search.toLocaleLowerCase().includes(q)) && selects.every(s => { if (!s.value) return true; const value = row.dataset[s.dataset.field] || ''; return ['company','topic','kind'].includes(s.dataset.field) ? value.split(' ').includes(s.value) : value === s.value; });
        row.hidden = !yes; if (yes) n++;
      }
      count.textContent = `${n} / ${rows.length} 条`; empty.hidden = n !== 0;
    }
    function reset() { input.value = ''; selects.forEach(s => { s.value = ''; }); }
    function applyLocation() {
      reset();
      const params = new URLSearchParams(location.search);
      for (const s of selects) if (params.has(s.dataset.field)) s.value = params.get(s.dataset.field);
      if (params.has('q')) input.value = params.get('q');
      const rule = hashes[location.hash.slice(1)];
      if (rule) { const s = selects.find(x => x.dataset.field === rule[0]); if (s) s.value = rule[1]; }
      const target = topicDestination();
      if (target) { location.replace(target); return; }
      for (const a of document.querySelectorAll('.quick-filters a')) { if (a.hash === location.hash) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }
      render();
    }
    input.addEventListener('input', render);
    selects.forEach(s => s.addEventListener('change', () => {
      const target = topicDestination();
      if (target) { topicSelect.value = ''; location.assign(target); return; }
      render();
    }));
    zone.querySelector('[data-reset]').addEventListener('click', () => { history.replaceState(null, '', location.pathname + (zone.classList.contains('topic-materials') ? '#materials' : '')); reset(); render(); input.focus(); });
    for (const a of document.querySelectorAll('.quick-filters a')) a.addEventListener('click', event => { event.preventDefault(); history.pushState(null, '', a.hash); applyLocation(); });
    window.addEventListener('hashchange', applyLocation); window.addEventListener('popstate', applyLocation); applyLocation();
  }
})();
