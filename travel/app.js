/* AI활용 여행콘텐츠 기획실무 교안 사이트 공통 스크립트
   입력 내용은 이 브라우저의 로컬 저장 공간에만 저장하며, 어디로도 전송하지 않습니다. */
(() => {
const KEY = document.body.dataset.store || 'travel-course-v1';
const PAGE = document.body.dataset.page || 'p';
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
let store = {};
try { store = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { store = {}; }
store.v = store.v || {}; store.done = store.done || {};
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} };

/* 하늘 장식: 비행기·구름 그림을 한 번 정의하고 머리말에 띄웁니다. (꾸밈용, 스크린리더에서 숨김) */
const defs = document.createElement('div');
defs.innerHTML = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
  '<symbol id="plane" viewBox="0 0 160 80">' +
  '<path d="M44 33 L24 6 H40 L64 33Z" fill="#ff5a36" stroke="#12233d" stroke-width="3" stroke-linejoin="round"/>' +
  '<path d="M22 46 Q22 32 42 32 H118 Q146 32 154 44 Q146 56 120 56 H42 Q22 56 22 46Z" fill="#fff" stroke="#12233d" stroke-width="3"/>' +
  '<path d="M132 36 Q144 38 150 44 H134Z" fill="#2f9be0"/>' +
  '<path d="M40 50 H140" stroke="#ff5a36" stroke-width="3" stroke-linecap="round"/>' +
  '<g fill="#2f9be0"><circle cx="66" cy="42" r="3.6"/><circle cx="80" cy="42" r="3.6"/><circle cx="94" cy="42" r="3.6"/><circle cx="108" cy="42" r="3.6"/><circle cx="122" cy="42" r="3.6"/></g>' +
  '<path d="M84 48 L62 76 H78 L110 48Z" fill="#cfe9fb" stroke="#12233d" stroke-width="3" stroke-linejoin="round"/>' +
  '<path d="M34 46 L18 62 H28 L46 48Z" fill="#cfe9fb" stroke="#12233d" stroke-width="2.5" stroke-linejoin="round"/>' +
  '</symbol>' +
  '<symbol id="cloud" viewBox="0 0 120 60"><path d="M22 54 a16 16 0 0 1 2-31 a24 24 0 0 1 44-8 a18 18 0 0 1 30 14 a13 13 0 0 1 -2 25z" fill="#fff"/></symbol>' +
  '</defs></svg>';
document.body.prepend(defs.firstChild);
const hero = document.querySelector('.hero');
if (hero) {
  const sky = document.createElement('div');
  sky.className = 'sky'; sky.setAttribute('aria-hidden', 'true');
  sky.innerHTML = '<svg class="cl k1"><use href="#cloud"/></svg><svg class="cl k2"><use href="#cloud"/></svg><svg class="cl k3"><use href="#cloud"/></svg>' +
    '<svg class="pl p1"><use href="#plane"/></svg><svg class="pl p2"><use href="#plane"/></svg><svg class="pl p3"><use href="#plane"/></svg>';
  hero.prepend(sky);
}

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
const labels = { from: '출발지', dest: '여행지', dates: '날짜·기간', people: '인원·동행자', budget: '전체 예산', purpose: '여행 목적·취향', must: '꼭 하고 싶은 것', avoid: '피하고 싶은 것', cond: '숙소·이동·체력 조건',
  t_area: '분야', t_name: '서비스 이름', t_prob: '해결할 문제', t_user: '사용자', t_when: '사용 상황', f1: '핵심 기능 1', f2: '핵심 기능 2', f3: '핵심 기능 3', io_in: '입력', io_proc: '처리', io_out: '출력', flow: '사용자 흐름', screen: '화면 구성', look: '디자인 느낌', fb1: '고칠 점 1', fb2: '고칠 점 2', fb3: '고칠 점 3' };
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
  const s = d.querySelector('summary');
  if (s && !s.querySelector('.cb')) { const c = document.createElement('span'); c.className = 'cb'; c.setAttribute('aria-hidden', 'true'); s.prepend(c); }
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

/* 도구 버전 전환: ChatGPT(유료) / Gemini(무료)
   data-v="gpt" 또는 data-v="gem"이 붙은 요소는 고른 버전에서만 보입니다.
   주소 뒤에 ?tool=gemini 또는 ?tool=chatgpt를 붙이면 그 버전으로 열립니다. */
const VKEY = 'travel-tool';
const okVer = (v) => v === 'gpt' || v === 'gem';
let ver = ({ gemini: 'gem', chatgpt: 'gpt' })[new URLSearchParams(location.search).get('tool')] || '';
if (!okVer(ver)) { try { ver = localStorage.getItem(VKEY); } catch (e) {} }
if (!okVer(ver)) ver = 'gpt';
const setVer = (v, keep) => {
  ver = v; document.body.dataset.ver = v;
  if (keep) { try { localStorage.setItem(VKEY, v); } catch (e) {} }
  $$('.ver button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.ver === v)));
  document.dispatchEvent(new Event('verchange'));
};
$$('.ver button').forEach((b) => b.addEventListener('click', () => setVer(b.dataset.ver, true)));
setVer(ver, false);

/* 세그먼트 버튼으로 내용 바꾸기 (MCP 예시, API 비교 등)
   window[이름_gpt], window[이름_gem]이 있으면 고른 버전의 내용을 씁니다. */
$$('.seg[data-show]').forEach((seg) => {
  const name = seg.dataset.show;
  const out = document.getElementById(seg.dataset.out);
  let cur = seg.querySelector('button').dataset.k;
  const render = (k) => {
    cur = k;
    const data = window[name + '_' + ver] || window[name];
    const d = data[k];
    $$('button', seg).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.k === k)));
    Object.entries(d.nodes || {}).forEach(([id, html]) => { const n = document.getElementById(id); if (n) n.innerHTML = html; });
    if (out) out.innerHTML = d.html;
  };
  $$('button', seg).forEach((b) => b.addEventListener('click', () => render(b.dataset.k)));
  render(cur);
  document.addEventListener('verchange', () => render(cur));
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
