/* Mathematics Hub V13.6.1 — isolated report printing with the Class DEV math renderer and emblem.
 * Adapter only. Test privately; no scoring or backend changes.
 */
(function () {
  'use strict';
  if (window.__MH_V1361_PRINT_INSTALLED__) return;
  window.__MH_V1361_PRINT_INSTALLED__ = true;

  const MATHJAX_URL = 'https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-mml-chtml.js';
  const REPORT_RENDERER_URL = 'https://cdn.jsdelivr.net/gh/debasishsahoolive-design/src@0cc9e127fa4333fd82cc71ea8cd631712166b6c4/quizapp/dev-pdf/mathjax-3.2.2-svg.js.gz.b64';
  const REPORT_RENDERER_SHA256 = '6ed35cdc9c03bfbf4baaa68fdb7707dcaeb6e4a786059ad10a9d70247bb4d5e3';
  const REPORT_EMBLEM = 'data:image/png;base64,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';
  let reportRendererScript;
  const CSS = `
    @page { size:A4; margin:12mm; }
    html,body { background:#fff!important; color:#172033!important; margin:0!important; padding:0!important; font:14px/1.55 Arial,'Segoe UI',sans-serif; }
    *,*::before,*::after {box-sizing:border-box}
    .mh-print-toolbar {padding:10px;background:#eef6ff;border:1px solid #bfdbfe;margin-bottom:12px}
    .mh-print-toolbar button {background:#075985;color:#fff;padding:8px 12px;border:0;cursor:pointer}
    .mh-print-panel {display:block!important;visibility:visible!important;width:100%!important;max-width:100%!important;margin:0 0 16px!important;padding:0!important;background:#fff!important;color:#172033!important;box-shadow:none!important}
    .dh-report-brand-header {display:flex!important;align-items:center!important;gap:12px!important}
    .dh-report-ds-logo,.dh-report-brand-header img {width:48px!important;height:48px!important;max-width:48px!important;max-height:48px!important;object-fit:contain!important;flex:0 0 48px!important;margin:0!important}
    /* V13.5: long review cards must be allowed to continue onto the next page.
       Avoiding a whole card causes excessive gaps and unpredictable pagination. */
    .dh-report-card-review {break-inside:auto!important;page-break-inside:auto!important;margin-bottom:12px!important;background:#fff!important;color:#172033!important}
    /* Keep short units together, but allow oversized matrices/content to flow. */
    .dh-report-card-review > :first-child {break-after:avoid-page;page-break-after:avoid}
    .dh-report-card-review .q-text {break-inside:avoid-page;page-break-inside:avoid}
    .dh-report-card-review mjx-container {break-inside:avoid-page;page-break-inside:avoid}
    .dh-report-card-review mjx-container[display='true'] {break-inside:avoid-page;page-break-inside:avoid}
    .dh-report-card-review li, .dh-report-card-review .option, .dh-report-card-review .quiz-option,
    .dh-report-card-review .dh-option, .dh-report-card-review .dh-report-option {
      break-inside:avoid-page;page-break-inside:avoid;
    }
    .dh-report-card-review h1,.dh-report-card-review h2,.dh-report-card-review h3,
    .dh-report-card-review h4 {break-after:avoid-page;page-break-after:avoid}
    .dh-report-card-review .explanation,.dh-report-card-review .dh-explanation,
    .dh-report-card-review .solution {break-inside:avoid-page;page-break-inside:avoid}
    .dh-report-card-review table tr {break-inside:avoid-page;page-break-inside:avoid}
    /* Avoid leaving the review section title alone at the bottom of a page. */
    #dh-full-review-report-panel > h1,#dh-full-review-report-panel > h2,
    #dh-full-review-report-panel > h3 {break-after:avoid-page;page-break-after:avoid}

    /* V13.6: print-only summary typography and two-table layout. */
    .mh-summary-print {font-size:12px!important;line-height:1.3!important}
    .mh-summary-print .dh-report-brand-header {margin-bottom:5px!important}
    .mh-summary-print h1,.mh-summary-print h2,.mh-summary-print h3 {margin:5px 0!important;line-height:1.2!important}
    .mh-summary-print p {margin:3px 0!important}
    .mh-summary-print table {width:100%!important;border-collapse:collapse!important;table-layout:fixed!important;font-size:10.5px!important;line-height:1.2!important}
    .mh-summary-print th,.mh-summary-print td {padding:3px 4px!important;vertical-align:middle!important;overflow-wrap:anywhere}
    .mh-summary-print tr {break-inside:avoid-page!important;page-break-inside:avoid!important}
    .mh-summary-print .mh-summary-pair {display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;gap:9px!important;align-items:start!important;width:100%!important}
    .mh-summary-print .mh-summary-pair table {min-width:0!important;font-size:9.5px!important}
    .mh-summary-print .mh-summary-pair th:nth-child(1),.mh-summary-print .mh-summary-pair td:nth-child(1){width:14%!important}
    .mh-summary-print .mh-summary-pair th:nth-child(2),.mh-summary-print .mh-summary-pair td:nth-child(2){width:23%!important}
    .mh-summary-print .mh-summary-pair th:nth-child(3),.mh-summary-print .mh-summary-pair td:nth-child(3){width:19%!important}
    .mh-summary-print .mh-summary-pair th:nth-child(4),.mh-summary-print .mh-summary-pair td:nth-child(4){width:44%!important}
    .mh-summary-print .mh-summary-pair th,.mh-summary-print .mh-summary-pair td {padding:3px 2px!important}
    .mh-review-print {break-before:page!important;page-break-before:always!important}
    @media print {.mh-review-print {break-before:page!important;page-break-before:always!important}}
    .q-text {overflow-wrap:break-word;min-width:0}
    img {max-width:100%;height:auto}
    mjx-container {color:#111827!important;visibility:visible!important}
    mjx-container[display='true'] {display:block!important;max-width:100%;overflow:visible!important}
    .mh-math-overflow {overflow:visible!important}
    .dh-print-actions,.print-hide,button,[onclick*='printSummaryOnly'],[onclick*='printFullReview'],[onclick*='location.reload'] {display:none!important}
    @media print {.mh-print-toolbar{display:none!important} table{border-collapse:collapse;max-width:100%} tr{break-inside:avoid} *{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
  `;
  function safePart(value) {return String(value || 'Unknown').trim().replace(/[^\w\- ]+/g,'_').replace(/\s+/g,'_').slice(0,75)}
  function filename(kind) {
    const chapter=localStorage.getItem('dh_chapter')||document.getElementById('dh-chapter-select')?.value||'Chapter';
    const set=localStorage.getItem('dh_set')||document.getElementById('dh-set-select')?.value||'Set';
    const student=localStorage.getItem('dh_student_name')||document.getElementById('dh-student-name')?.value||'Student';
    const d=new Date();const stamp=`${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}_${[d.getHours(),d.getMinutes(),d.getSeconds()].map(x=>String(x).padStart(2,'0')).join('')}`;
    return [kind,safePart(chapter),safePart(set),safePart(student),stamp].join('_');
  }
  function mathItems() {const list=window.MathJax?.startup?.document?.math;return list?Array.from(list):[]}
  function sourceFor(container,items) {
    const item=items.find(it=>it.typesetRoot===container||it.typesetRoot?.contains?.(container));
    if(item && typeof item.math==='string' && item.math.trim()) {
      return {tex:item.math, display:Boolean(item.display)};
    }
    // MathJax CHTML normally includes accessible MathML. The MathML input
    // component is part of tex-mml-chtml.js, so it can be typeset independently.
    const mml=container.querySelector('mjx-assistive-mml math');
    if(mml) return {mathml:new XMLSerializer().serializeToString(mml)};
    return null;
  }
  function removeActions(panel) {
    panel.querySelectorAll('button,.dh-print-actions,.print-hide,[onclick*="print"],[onclick*="reload"]').forEach(el=>el.remove());
  }
  function topLevelMath(root) {
    return Array.from(root.querySelectorAll('mjx-container')).filter(el => !el.parentElement?.closest('mjx-container'));
  }
  function insertOriginalMath(source,clone,items) {
    // MathJax can contain nested containers. Count only top-level expressions.
    const from=topLevelMath(source);
    const to=topLevelMath(clone);
    if(from.length!==to.length) throw Error('MathJax element counts differ between source and report.');
    for(let i=0;i<from.length;i++) {
      const raw=sourceFor(from[i],items);
      if(!raw) throw Error(`Original mathematics unavailable for expression ${i+1}.`);
      // Text node prevents accidental HTML injection from source TeX.
      const slot=clone.ownerDocument.createElement('span');
      slot.className='mh-math-slot';
      slot.dataset.mhMathIndex=String(i+1);
      if(raw.mathml) slot.textContent=raw.mathml;
      else {
        slot.classList.add('tex2jax_ignore');
        slot.dataset.mhTex=raw.tex;
        slot.dataset.mhDisplay=String(raw.display);
      }
      to[i].replaceWith(slot);
    }
    return from.length;
  }

  // Only transform a recognizable four-column question-result table. Other
  // tables (scores, student metadata, etc.) are left entirely untouched.
  function adaptSummaryTable(panel) {
    panel.classList.add('mh-summary-print');
    const tables=Array.from(panel.querySelectorAll('table'));
    const candidates=tables.map(table=>{
      const rows=Array.from(table.rows);
      if(rows.length<2) return null;
      const first=rows[0];
      if(first.cells.length!==4) return null;
      const headings=Array.from(first.cells).map(c=>c.textContent.trim().toLowerCase());
      const headingText=headings.join(' ');
      if(!/(?:question|display|q\.?\s*(?:no|number)?|q\s*#)/i.test(headings[0])) return null;
      if(!/(?:answer|choice|response|selected|your)/.test(headingText)) return null;
      if(!/(?:key|correct|official)/.test(headingText)) return null;
      if(!/(?:status|result)/.test(headingText)) return null;
      const bodyRows=rows.slice(1).filter(r=>r.cells.length===4 && /^\s*(?:q(?:uestion)?\s*[.:-]?\s*)?\d{1,2}\s*[.):]?\s*$/i.test(r.cells[0].textContent));
      if(bodyRows.length!==rows.length-1) return null;
      return {table,rows,bodyRows};
    }).filter(Boolean);
    if(candidates.length!==1) {
      console.info('MH V13.6.1: summary table structure not recognized; preserving original layout.');
      return;
    }
    const {table,rows,bodyRows}=candidates[0];
    const count=bodyRows.length;
    if(count<=15 || count>30) return;
    const doc=panel.ownerDocument;
    const wrap=doc.createElement('div');wrap.className='mh-summary-pair';
    const middle=Math.ceil(count/2);
    for(const section of [bodyRows.slice(0,middle),bodyRows.slice(middle)]) {
      const half=doc.createElement('table');
      const head=doc.createElement('thead');head.appendChild(rows[0].cloneNode(true));half.appendChild(head);
      const body=doc.createElement('tbody');
      section.forEach(row=>body.appendChild(row.cloneNode(true)));
      half.appendChild(body);wrap.appendChild(half);
    }
    table.replaceWith(wrap);
    console.info(`MH V13.6.1: summary arranged into two tables (${middle} + ${count-middle}).`);
  }

  async function waitForAssets(doc) {
    await Promise.all(Array.from(doc.images).map(img=>img.complete?Promise.resolve():new Promise(resolve=>{img.onload=resolve;img.onerror=resolve;setTimeout(resolve,5000)})));
    if(doc.fonts?.ready) await Promise.race([doc.fonts.ready,new Promise(resolve=>setTimeout(resolve,7000))]);
  }
  async function fetchReportRenderer() {
    const response = await fetch(REPORT_RENDERER_URL, {signal:AbortSignal.timeout(15000)});
    if (!response.ok) throw Error('The PDF math renderer could not be downloaded.');
    const encoded = await response.text();
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(encoded));
    const hex = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
    if (hex !== REPORT_RENDERER_SHA256) throw Error('The PDF math renderer failed its integrity check.');
    const compressed = Uint8Array.from(atob(encoded), character => character.charCodeAt(0));
    return new Response(new Blob([compressed]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
  }

  async function loadReportRenderer(popup, doc) {
    if (!reportRendererScript) {
      reportRendererScript = fetchReportRenderer().catch(error => {
        reportRendererScript = undefined;
        throw error;
      });
    }
    const code = await reportRendererScript;
    const url = popup.URL.createObjectURL(new popup.Blob([code], {type:'text/javascript'}));
    try {
      await new Promise((resolve, reject) => {
        const script = doc.createElement('script');
        script.src = url;
        script.onload = resolve;
        script.onerror = () => reject(Error('The PDF math renderer could not be started.'));
        doc.head.appendChild(script);
      });
      if (typeof popup.MHReportMathJax?.render !== 'function') throw Error('The PDF math renderer is unavailable.');
      return popup.MHReportMathJax.render;
    } finally {
      popup.URL.revokeObjectURL(url);
    }
  }

  function renderReportTex(slot, render) {
    const formula = slot.dataset.mhTex.replace(/\\(cosec|arccosec|arcsec|arccot)(?![A-Za-z])/g, (_, name) => '\\operatorname{' + name + '}');
    const isDisplay = slot.dataset.mhDisplay === 'true';
    const rendered = render(formula, isDisplay);
    const width = Math.min(rendered.width, 650);
    const ratio = width / rendered.width;
    const svg = new DOMParser().parseFromString(rendered.svg, 'image/svg+xml').documentElement;
    if (svg.localName !== 'svg') throw Error('The PDF math renderer returned an invalid SVG.');
    svg.setAttribute('width', width.toFixed(2) + 'px');
    svg.setAttribute('height', (rendered.height * ratio).toFixed(2) + 'px');
    svg.setAttribute('style', 'display:block');
    slot.setAttribute('role', 'img');
    slot.setAttribute('aria-label', 'Mathematical expression');
    slot.style.cssText = (isDisplay ? 'display:block;margin:7px auto;' :
      'display:inline-block;vertical-align:' + (rendered.baseline * ratio).toFixed(2) + 'px;margin:0 1px;') + 'max-width:100%';
    slot.replaceChildren(slot.ownerDocument.importNode(svg, true));
  }

  async function loadMathJax(popup,doc) {
    // Keep the same TeX macros and delimiter conventions as the Blogger theme.
    popup.MathJax={
      tex:{inlineMath:[['$','$'],['\\(','\\)']],displayMath:[['$$','$$'],['\\[','\\]']],processEscapes:true,macros:{textbf:['\\mathbf{#1}',1],bm:['\\mathbf{#1}',1]}},
      options:{processHtmlClass:'tex2jax_process'},
      startup:{typeset:false}
    };
    await new Promise((resolve,reject)=>{
      const script=doc.createElement('script');script.src=MATHJAX_URL;
      const timeout=setTimeout(()=>reject(Error('MathJax did not load within 20 seconds.')),20000);
      script.onload=()=>{clearTimeout(timeout);resolve()};
      script.onerror=()=>{clearTimeout(timeout);reject(Error('MathJax library failed to load in the report window.'))};
      doc.head.appendChild(script);
    });
    if(!popup.MathJax?.typesetPromise) throw Error('MathJax CHTML typesetting is unavailable in the report window.');
    if(popup.MathJax.startup?.promise) await popup.MathJax.startup.promise;
  }
  async function openPrint(kind,ids) {
    const panels=ids.map(id=>document.getElementById(id));
    if(panels.some(p=>!p)){alert('Report not ready. Submit the assessment first.');return}
    const popup=window.open('','_blank');
    if(!popup){alert('Allow pop-ups for Mathematics Hub to print the report.');return}
    const doc=popup.document;
    doc.open();doc.write('<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Preparing report</title></head><body><p id="mh-progress">Preparing mathematical report…</p></body></html>');doc.close();
    try {
      if(window.MathJax?.startup?.promise) await window.MathJax.startup.promise;
      if(window.MathJax?.typesetPromise) await window.MathJax.typesetPromise(panels);
      if(popup.closed)return;
      doc.title=filename(kind);
      const items=mathItems();
      const copies=[];let expected=0;
      for(const panel of panels){
        const clone=doc.importNode(panel,true);clone.removeAttribute('id');clone.classList.add('mh-print-panel','tex2jax_process');removeActions(clone);
        expected+=insertOriginalMath(panel,clone,items);
        for(const image of clone.querySelectorAll('.dh-report-ds-logo,.dh-report-brand-header img')) image.src=REPORT_EMBLEM;
        if(panel.id==='dh-summary-report-card-panel') adaptSummaryTable(clone);
        if(panel.id==='dh-full-review-report-panel') clone.classList.add('mh-review-print');
        copies.push(clone);
      }
      doc.body.replaceChildren();
      const style=doc.createElement('style');style.textContent=CSS;doc.head.appendChild(style);
      const toolbar=doc.createElement('div');toolbar.className='mh-print-toolbar';toolbar.append('Report ready. Select Save as PDF in the browser print dialog. ');
      const btn=doc.createElement('button');btn.textContent='Print / Save PDF';btn.addEventListener('click',()=>popup.print());toolbar.appendChild(btn);doc.body.appendChild(toolbar);
      copies.forEach(c=>doc.body.appendChild(c));
      if(expected) {
        const slots=Array.from(doc.querySelectorAll('.mh-print-panel .mh-math-slot'));
        const texSlots=slots.filter(slot => slot.hasAttribute('data-mh-tex'));
        const mathmlSlots=slots.filter(slot => !slot.hasAttribute('data-mh-tex'));
        if(texSlots.length){
          const render=await loadReportRenderer(popup,doc);
          texSlots.forEach(slot => renderReportTex(slot,render));
        }
        if(mathmlSlots.length){
          await loadMathJax(popup,doc);
          await popup.MathJax.typesetPromise(mathmlSlots);
        }
        const rendered=texSlots.filter(slot => slot.firstElementChild?.localName === 'svg').length +
          mathmlSlots.filter(slot => topLevelMath(slot).length === 1 && !slot.querySelector('mjx-merror')).length;
        if(slots.length!==expected || rendered!==expected) throw Error(`MathJax rendering incomplete: expected ${expected}, found ${rendered} (slots ${slots.length}).`);
      }
      await waitForAssets(doc);
      if(!popup.closed){popup.focus();popup.print()}
    }catch(err){
      console.error('MH V13.6.1 print error:',err);
      if(!popup.closed){const msg=doc.createElement('p');msg.style.cssText='color:#b91c1c;font:600 15px/1.5 Arial;padding:16px;border:1px solid #fca5a5;';msg.textContent=`PDF printing stopped to prevent an incomplete mathematics report: ${err.message}`;doc.body.prepend(msg)}
    }
  }
  window.printSummaryOnly=()=>openPrint('Summary',['dh-summary-report-card-panel']);
  window.printFullReview=()=>document.getElementById('dh-quiz-result')?.dataset.mhFullReviewPdf === 'summary'
    ? window.printSummaryOnly()
    : openPrint('FullReview',['dh-summary-report-card-panel','dh-full-review-report-panel']);
})();
