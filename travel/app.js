/* AI활용 여행콘텐츠 기획실무 교안 사이트 공통 스크립트
   입력 내용은 이 브라우저의 로컬 저장 공간에만 저장하며, 어디로도 전송하지 않습니다. */
(() => {
const KEY = 'travel-course-v1';
const PAGE = document.body.dataset.page || 'p';
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
let store = {};
try { store = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { store = {}; }
store.v = store.v || {}; store.done = store.done || {};
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} };

/* 안내 메시지 */
const toast = document.createElement('div');
toast.className = 'toast'; toast.setAttribute('role', 'status'); toast.setAttribute('aria-live', 'polite');
document.body.append(toast);
let tt;
const say = (m) => { toast.textContent = m; toast.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('on'), 1800); };

/* 복사 */
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; }
  catch (e) {
    const t = document.createElement('textarea'); t.value = text; t.style.position = 'fixed'; t.style.opacity = '0';
    document.body.append(t); t.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (_) {}
    t.remove(); return ok;
  }
}
document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-copy]'); if (!b) return;
  const pre = b.closest('.prompt').querySelector('pre');
  const ok = await copyText(pre.innerText.replace(/\n$/, ''));
  say(ok ? '복사했습니다. AI 입력창에 붙여 넣으세요.' : '복사하지 못했습니다. 글을 직접 선택해 복사해 주세요.');
});

/* 입력값 저장과 프롬프트 채우기 */
const fields = $$('[data-b]');
const labels = { from: '출발지', dest: '여행지', dates: '날짜·기간', people: '인원·동행자', budget: '전체 예산', purpose: '여행 목적·취향', must: '꼭 하고 싶은 것', avoid: '피하고 싶은 것', cond: '숙소·이동·체력 조건' };
fields.forEach((f) => {
  labels[f.dataset.b] = f.dataset.label || f.closest('label')?.firstChild?.textContent.trim() || f.dataset.b;
  if (store.v[f.dataset.b] == null && f.dataset.def != null) store.v[f.dataset.b] = f.dataset.def;
  if (store.v[f.dataset.b] != null) f.value = store.v[f.dataset.b];
});
const tpls = $$('pre[data-tpl]');
tpls.forEach((p) => { p.dataset.src = p.textContent; });
function fill() {
  tpls.forEach((p) => {
    p.innerHTML = esc(p.dataset.src).replace(/\{\{(\w+)\}\}/g, (_, k) => {
      const v = (store.v[k] || '').trim();
      return v ? '<mark>' + esc(v) + '</mark>' : '[' + esc(labels[k] || k) + ']';
    });
  });
}
let st;
fields.forEach((f) => f.addEventListener('input', () => {
  store.v[f.dataset.b] = f.value; save(); fill();
  const s = f.closest('form')?.querySelector('.saved');
  if (s) { s.textContent = '이 브라우저에 저장했습니다.'; clearTimeout(st); st = setTimeout(() => (s.textContent = ''), 1500); }
}));
$$('[data-reset]').forEach((b) => b.addEventListener('click', () => {
  const form = document.getElementById(b.dataset.reset);
  $$('[data-b]', form).forEach((f) => { f.value = f.dataset.def || ''; store.v[f.dataset.b] = f.value; });
  save(); fill(); say('예시 내용으로 되돌렸습니다.');
}));
$$('[data-clear]').forEach((b) => b.addEventListener('click', () => {
  const form = document.getElementById(b.dataset.clear);
  $$('[data-b]', form).forEach((f) => { f.value = ''; store.v[f.dataset.b] = ''; });
  save(); fill(); say('입력 내용을 지웠습니다.');
}));
save(); fill();

/* 실습 완료 표시와 진행률 */
const labs = $$('details.lab');
const prog = document.getElementById('prog');
function progress() {
  const n = labs.filter((d) => d.classList.contains('done')).length;
  if (prog) prog.textContent = labs.length ? '실습 ' + n + '/' + labs.length + ' 완료' : '';
}
labs.forEach((d) => {
  const id = PAGE + ':' + d.id;
  const cb = d.querySelector('.donebox input');
  if (store.done[id]) { d.classList.add('done'); if (cb) cb.checked = true; }
  if (cb) cb.addEventListener('change', () => {
    d.classList.toggle('done', cb.checked); store.done[id] = cb.checked; save(); progress();
    if (cb.checked) say('완료로 표시했습니다.');
  });
});
progress();
if (location.hash) { const t = document.querySelector(location.hash); if (t && t.tagName === 'DETAILS') t.open = true; }
window.addEventListener('beforeprint', () => labs.forEach((d) => { d.dataset.wasOpen = d.open; d.open = true; }));
window.addEventListener('afterprint', () => labs.forEach((d) => { d.open = d.dataset.wasOpen === 'true'; }));

/* 확인 문제 */
$$('.qa').forEach((q) => {
  const ans = Number(q.dataset.ans);
  const fb = q.querySelector('.fb');
  $$('.opts button', q).forEach((b, i) => b.addEventListener('click', () => {
    $$('.opts button', q).forEach((x) => x.classList.remove('right', 'wrong'));
    b.classList.add(i === ans ? 'right' : 'wrong');
    fb.innerHTML = (i === ans ? '<b>맞습니다.</b> ' : '<b>다시 생각해 보세요.</b> ') + q.dataset.why;
  }));
});

/* 좁은 화면 표의 칸 이름 */
$$('table.stack').forEach((t) => {
  const h = $$('thead th', t).map((th) => th.textContent);
  $$('tbody tr', t).forEach((tr) => $$('td', tr).forEach((td, i) => { if (h[i]) td.dataset.l = h[i]; }));
});

/* 세그먼트 버튼으로 내용 바꾸기 (MCP 예시, API 비교 등) */
$$('.seg[data-show]').forEach((seg) => {
  const data = window[seg.dataset.show];
  const out = document.getElementById(seg.dataset.out);
  const render = (k) => {
    const d = data[k];
    $$('button', seg).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.k === k)));
    Object.entries(d.nodes || {}).forEach(([id, html]) => { const n = document.getElementById(id); if (n) n.innerHTML = html; });
    if (out) out.innerHTML = d.html;
  };
  $$('button', seg).forEach((b) => b.addEventListener('click', () => render(b.dataset.k)));
  render(seg.querySelector('button').dataset.k);
});

/* 실습 코드 불러오기 */
$$('.prompt.code[data-src]').forEach(async (box) => {
  const pre = box.querySelector('pre');
  try {
    const r = await fetch(box.dataset.src, { cache: 'no-cache' });
    if (!r.ok) throw new Error(r.status);
    pre.textContent = await r.text();
  } catch (e) {
    pre.textContent = '코드를 불러오지 못했습니다. 아래 [파일로 받기] 링크를 눌러 주세요.';
  }
});
})();
