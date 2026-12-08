'use strict';
const esc = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const id = new URLSearchParams(location.search).get('id') || 'cyera';
const report = window.INDUSTRY_REPORTS.find(r=>r.id===id);
if (report?.mergedInto) {
 const target = new URL(report.mergedInto, location.href);
 const oldChapter = /^#section-(\d+)$/.exec(location.hash);
 target.hash = oldChapter ? (report.sectionAnchors?.[Number(oldChapter[1])-1] || '') : location.hash;
 location.replace(target);
} else if (!report) {
 document.querySelector('#reading').innerHTML='<h1>未找到该资料</h1><p>请从研究资料库重新选择。</p><a href="industry.html#library">返回资料库 →</a>';
} else {
 document.title=report.title+' · 行业分析详细解读';
 document.querySelector('#toc').innerHTML=report.sections.map((s,i)=>`<a href="#section-${i+1}">${String(i+1).padStart(2,'0')} <span>${esc(s.title)}</span></a>`).join('');
 const local = report.localLinks ? report.localLinks.map(l=>`<a href="${esc(l.url)}">${esc(l.title)} ↗</a>`).join('') : report.org.includes('Exaforce') ? '<a href="exaforce.html">Exaforce 产品与视频专题 ↗</a>' : report.org.includes('Zenity') ? '<a href="zenity.html">Zenity 产品与视频专题 ↗</a>' : report.id.startsWith('armadin') ? '<a href="armadin.html">Armadin 产品与 20 条视频专题 ↗</a>' : report.id==='cyera' ? '<a href="../资料库/Cyera/AI时代的数据安全成熟度模型-英文原版.pdf" target="_blank" rel="noopener">英文原版 PDF ↗</a><a href="reading/cyera-translation.html" target="_blank" rel="noopener">完整中文正文译稿 ↗</a><a href="cyera.html">Cyera 产品与视频专题 ↗</a>' : '';
 const related = window.INDUSTRY_REPORTS.filter(r=>r.id!==id&&r.topic===report.topic).slice(0,3);
 document.querySelector('#reading').innerHTML=`<div class="eyebrow">${esc(report.topic)} / ${esc(report.kind)}</div><h1>${esc(report.title)}</h1><p class="report-en">${esc(report.en)}</p><div class="reading-meta"><span>${esc(report.org)}</span><span>${esc(report.date)}</span><span>${report.sections.length} 个章节 · 约 ${Math.ceil(report.wordCount/100)*100} 字</span></div><div class="reading-actions"><a href="${esc(report.url)}" target="_blank" rel="noopener">官方来源 ↗</a>${local}${report.noteUrl?`<a href="${esc(report.noteUrl)}">中文笔记网页阅读 ↗</a>`:''}<a href="../资料库/行业分析/详细解读/${report.id}.md" download>下载阅读笔记 ↓</a></div><div class="reading-notice"><p><b>已取得资料：</b>${esc(report.status)}</p><p><b>解读范围：</b>${esc(report.readingScope)}。“来源／原文解读”说明资料内容；“研究分析”和“验证建议”为本项目判断，不归于原作者。</p><p><b>证据边界：</b>${esc(report.limit)}</p></div>${report.sections.map((s,i)=>`<section id="section-${i+1}"><div class="section-label ${['研究分析','验证建议'].includes(s.label)?'analysis':''}">${String(i+1).padStart(2,'0')} / ${esc(s.label)}</div><h2>${esc(s.title)}</h2>${s.paragraphs.map(p=>`<p>${esc(p)}</p>`).join('')}${s.sourceLinks?.length?`<div class="source-end">本节来源：${s.sourceLinks.map(l=>`<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.title)} ↗</a>`).join(' · ')}</div>`:''}</section>`).join('')}<div class="source-end">以上笔记基于本资料库已标注的阅读范围整理。未取得全文的报告，本文不替代原报告，也不补写未经核实的章节与评测结论。<br>来源：<a href="${esc(report.url)}" target="_blank" rel="noopener">${esc(report.en)} ↗</a></div>${related.length?`<div class="read-next">继续阅读 · ${esc(report.topic)}${related.map(r=>`<a href="${esc(r.readingUrl || `industry-report.html?id=${r.id}`)}">${esc(r.title)} →</a>`).join('')}</div>`:''}`;
}
