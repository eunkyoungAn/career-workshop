/* 3부 시작 전 점검: AI 활용 확인 문제, 나는 어떤 AI 사용 부모?
   문항 유형은 커리어캐쳐 AI 활용평가 연습실(ai-test, who)을 참고해 이 과정에 맞게 새로 만들었습니다. */
{
const CIRC=['①','②','③','④'];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);

/* ---------- A. AI 활용 확인 문제 ---------- */
const QA=[
{title:'[확인 1] AI가 만든 학습지',
 passage:'초등 2학년 아이를 둔 지수 씨는 AI에게 "받아올림이 있는 두 자리 덧셈 문제 10개와 정답지"를 요청했습니다. 문제와 정답이 깔끔한 표로 나왔고, 문장도 자연스럽습니다.',
 q:'학습지를 아이에게 주기 전에 가장 알맞은 행동은 무엇인가요?',
 opts:['표와 문장이 깔끔하니 정답지까지 그대로 출력해 준다.','아이에게 AI 정답지를 주고 스스로 채점하게 한다.','정답을 하나씩 직접 계산해 확인하고, 낱말과 난이도가 2학년에 맞는지 본다.','AI에게 "정답 맞지?"라고 한 번 더 물어 맞다고 하면 출력한다.'],
 ans:2,
 why:'AI는 자연스러운 문장으로도 계산을 틀릴 수 있습니다. 정답 확인과 연령 적합성 점검은 부모의 몫입니다.',
 trap:'①은 "깔끔함 = 정확함"이라는 착각, ④는 AI에게 AI를 검증시키는 방법이라 같은 실수를 되풀이할 수 있습니다.',
 home:'검토 체크리스트의 "정확성"과 "연령 적합성" 두 항목부터 확인하세요.'},
{title:'[확인 2] 아이가 AI를 직접 써도 될까',
 passage:'만 9세(초등 3학년) 민준이가 독후감 숙제를 하다가 "친구들은 ChatGPT로 한대"라며 혼자 써 보고 싶다고 합니다.',
 q:'연령 기준에 맞는 가장 알맞은 대응은 무엇인가요?',
 opts:['친구들도 쓰니 혼자 쓰게 하고, 다 쓴 독후감만 확인한다.','AI는 위험하니 독후감 숙제에는 아무 도움도 주지 않는다.','부모가 AI로 생각을 끌어내는 질문 몇 개를 만들어 함께 보고, 아이가 먼저 자기 생각을 말하게 한다.','아이 이름과 학교를 넣어 AI가 아이 수준에 맞게 독후감을 써 주게 한다.'],
 ans:2,
 why:'ChatGPT는 만 13세 미만이 이용 대상이 아닙니다. 만 13세 전에는 부모가 AI를 다루고, 아이는 검토된 자료로 먼저 생각합니다.',
 trap:'①은 "친구들도 쓴다"에 흔들린 보기, ②는 무조건 막는 보기, ④는 개인정보를 넣고 글까지 대신 쓰게 하는 보기입니다.',
 home:'"먼저 네 생각을 말해볼래? 막히면 엄마(아빠)가 AI한테 힌트를 하나 받아 올게."'},
{title:'[확인 3] 조건을 갖춘 요청문',
 passage:'윤아 씨는 초등 3학년 아이와 "해결 방법 두 가지 떠올리기" 활동을 하려고 합니다. 요청문에 넣을 조건은 ① 아이 학년, ② 정답(해결 방법)은 쓰지 않기, ③ 분량과 질문 개수입니다.',
 q:'세 조건을 모두 갖춘 요청문은 무엇인가요?',
 opts:['초등 3학년이 읽을 400자 이야기를 써 줘. 주인공이 친구와 다투고, 마지막에 해결 방법까지 써 줘. 그 뒤에 질문 3개를 만들어 줘.','아이가 읽을 400자 이야기를 써 줘. 주인공이 친구와 다투는 문제가 생기고, 해결 방법은 쓰지 말고 끝내 줘. 그 뒤에 질문 3개를 만들어 줘.','초등 3학년이 읽을 이야기를 써 줘. 주인공이 친구와 다투는 문제가 생기고, 해결 방법은 쓰지 말고 끝내 줘.','초등 3학년이 읽을 400자 이야기를 써 줘. 주인공이 친구와 다투는 문제가 생기고, 해결 방법은 쓰지 말고 끝내 줘. 그 뒤에 방법 두 가지를 떠올리게 하는 질문 3개를 만들어 줘.'],
 ans:3,
 why:'학년, 정답 빼기, 분량과 질문 개수를 모두 담은 것은 ④뿐입니다.',
 trap:'①은 정답을 써 버렸고, ②는 학년이, ③은 분량과 질문이 빠졌습니다. 세 보기 모두 그럴듯해서 한 줄씩 대조해야 보입니다.',
 home:'AI 결과가 아이 수준과 안 맞으면 AI를 탓하기 전에 "학년과 형식을 넣었나?"부터 봅니다.'}];

const GAMES=[
{from:'유치원생 엄마 소연 씨',
 ask:'4살 딸에게 읽어 줄 짧은 동화를 AI로 만들고 싶어요. 뭐라고 쓰면 될까요?',
 conds:['대상: 만 4세 유아','주제: 유치원 첫날 긴장한 주인공','형식: 200단어 안팎, 반복되는 후렴 1개','참여: 아이에게 묻는 장면 2번','안전: 아이 실명 대신 캐릭터 이름, 무서운 장면 빼기'],
 checks:[
 {k:'대상',pt:15,re:/(4살|네 ?살|만 ?4세|유아|4세)/,tip:'읽을 아이의 나이(만 4세)를 넣어야 문장 길이와 낱말이 맞춰집니다.'},
 {k:'목적',pt:10,re:/(동화|이야기)/,tip:'무엇을 만드는지(읽어 줄 동화) 밝혀 주세요.'},
 {k:'핵심 내용',pt:20,re:[/유치원/,/(첫날|처음|긴장|떨)/],tip:'주제(유치원 첫날, 긴장)는 AI가 알 수 없으니 직접 넣어야 합니다.'},
 {k:'형식',pt:20,re:[/(\d+\s*(단어|자|문장|줄)|짧게|짧은)/,/(후렴|반복)/],tip:'"200단어", "반복되는 후렴"처럼 결과 모양을 정해 주세요.'},
 {k:'아이 참여',pt:20,re:/(묻|질문|고르|선택|다음엔|어떻게 될까)/,tip:'아이에게 묻는 장면을 넣어야 듣기만 하는 동화가 되지 않습니다.'},
 {k:'안전',pt:15,re:/(무서운|실명|이름 대신|캐릭터|넣지 ?마|빼 ?줘|빼고)/,tip:'"실명 대신 캐릭터 이름", "무서운 장면은 넣지 마"처럼 안전장치를 넣으세요.'}],
 sample:'4살 아이에게 읽어 줄 200단어 분량의 동화를 써 줘. 유치원 첫날 긴장한 토끼 이야기야.\n짧은 문장을 쓰고, 반복되는 후렴구를 하나 넣고, 토끼가 어떻게 해야 할지 아이에게 묻는 장면을 두 번 넣어 줘.\n주인공 이름은 \'보리\'로 하고, 무서운 장면은 넣지 마.'},
{from:'중학생 아빠 준호 씨',
 ask:'중2 아들 과학 시험 대비 퀴즈를 만들어 주고 싶어요. 답만 외우는 게 아니라 이해했는지 보고 싶어요.',
 conds:['학년·단원: 중학교 2학년 과학 "광합성"','문항: 단답형 8개 + "왜 그런지 설명하기" 2개','오답: 흔한 오개념을 바탕으로','정답지: 따로 정리','확인: 교과서와 다를 수 있는 내용은 표시'],
 checks:[
 {k:'학년·단원',pt:20,re:[/(중학|중2|중 ?2|2학년)/,/광합성/],tip:'학년과 단원을 함께 넣어야 수준이 맞습니다.'},
 {k:'문항 형식',pt:25,re:[/단답/,/(왜|설명)/],tip:'단답형과 "왜 그런지 설명하기"를 섞어야 이해했는지 보입니다.'},
 {k:'오개념',pt:20,re:/(오개념|헷갈|틀리기 쉬운|오답)/,tip:'흔한 오개념을 바탕으로 한 오답을 요청하면 진짜 이해를 확인할 수 있습니다.'},
 {k:'정답지',pt:15,re:/(정답|해설)/,tip:'정답지는 따로 정리해 달라고 하세요. 부모가 확인하기 쉬워집니다.'},
 {k:'검증',pt:20,re:/(교과서|확인|지어내|확실하지|모르면|표시)/,tip:'"교과서와 다를 수 있는 부분은 표시해 줘"처럼 검증 조건을 넣으세요.'}],
 sample:'중학교 2학년 과학 \'광합성\' 단원으로 단답형 문제 8개와 \'왜 그런지 설명하기\' 문항 2개를 만들어 줘.\n학생들이 흔히 갖는 오개념을 바탕으로 한 오답 선택지도 넣고, 정답과 해설은 따로 정리해 줘.\n교과서 내용과 다를 수 있는 부분은 [확인 필요]로 표시해 줘.'}];

/* ---------- B. 나는 어떤 AI 사용 부모? ---------- */
const LV=['1레벨 · AI에게 답을 대신 받아 주는 부모','2레벨 · AI로 아이 자료를 만들고 검토하는 부모','3레벨 · 아이와 함께 AI 사용 규칙을 세우는 부모'];
const QB=[
{title:'[맞춰 보기 1] 매일 AI를 여는 수진 씨',
 passage:'수진 씨는 아이가 숙제를 물을 때마다 AI에 물어 답을 알려 줍니다. 하루에도 여러 번 쓰니 "AI는 내가 제일 잘 쓴다"고 생각합니다.',
 q:'수진 씨는 몇 레벨일까요?',opts:LV,ans:0,
 why:'아이 대신 답을 받아 주는 데서 끝나면 1레벨입니다. 숙제는 끝나지만 아이의 생각은 남지 않습니다.',
 trap:'자주 쓰는 것과 잘 쓰는 것은 다릅니다. 횟수가 많다고 레벨이 올라가지 않습니다.',
 home:'답 대신 힌트 하나를 받아 오는 것부터 바꿔 보세요.'},
{title:'[맞춰 보기 2] 학습지를 만드는 태호 씨',
 passage:'태호 씨는 AI로 초등 2학년 딸 수준에 맞는 학습지를 만들고, 정답을 직접 계산해 확인한 뒤 딸과 함께 풉니다.',
 q:'태호 씨는 몇 레벨일까요?',opts:LV,ans:1,
 why:'AI로 아이 수준의 자료를 만들고 직접 검토하면 2레벨입니다. 오늘 3부 실습이 바로 이 단계입니다.',
 trap:'아이가 아니라 부모가 AI를 다룬다고 해서 낮은 레벨이 아닙니다. 만 13세 전에는 이것이 올바른 방식입니다.',
 home:'맞춤 찾기의 예시 프롬프트로 첫 자료를 만들고, 검토 체크리스트 7항목을 확인해 보세요.'},
{title:'[맞춰 보기 3] 자료는 잘 만드는 은영 씨',
 passage:'은영 씨는 AI로 자료를 아주 잘 만듭니다. 그런데 중학생 아들이 혼자 AI를 쓸 때는 어떻게 쓰는지 묻지 않고, 사용 규칙도 정한 적이 없습니다.',
 q:'은영 씨는 몇 레벨일까요?',opts:LV,ans:1,
 why:'자료를 잘 만드는 것은 2레벨입니다. 3레벨을 가르는 것은 아이가 스스로 판단하게 돕는 규칙과 대화입니다.',
 trap:'도구를 잘 다루는 실력만으로 3레벨이 되지 않습니다. 아이가 AI를 쓰는 모습을 함께 보는지가 기준입니다.',
 home:'아이에게 "AI 어떻게 쓰는지 한번 보여 줄래?"라고 물어보는 것부터 시작해 보세요.'},
{title:'[맞춰 보기 4] 약속을 함께 만든 성민 씨',
 passage:'성민 씨는 중학생 딸과 AI 사용 약속을 함께 정했습니다. 딸은 AI 답을 교과서로 확인하고, 이상한 내용을 보면 바로 말합니다. 말해도 사용 권한을 빼앗기지 않는다는 약속도 있습니다.',
 q:'성민 씨는 몇 레벨일까요?',opts:LV,ans:2,
 why:'아이와 규칙을 함께 세우고, 아이가 스스로 확인하는 습관을 갖도록 도우면 3레벨입니다.',
 trap:'부모 혼자 규칙을 정해 통보하는 것과는 다릅니다. 아이가 약속을 만드는 데 참여하는지가 핵심입니다.',
 home:'2회기에서 연령별 "우리 집 AI 사용 약속 카드"를 아이와 함께 써 봅니다.'}];
const ME=[
{title:'[내 모습 1] 아이가 숙제를 물어볼 때',q:'평소 내 모습과 가장 가까운 것은?',
 opts:['AI를 거의 쓰지 않아 직접 답하거나 넘어간다.','AI에 물어 나온 답을 알려 준다.','AI로 힌트나 질문을 만들어 아이가 먼저 생각하게 한다.','아이와 AI 답을 함께 확인하고, 아이가 자기 말로 설명하게 한다.']},
{title:'[내 모습 2] AI가 만든 자료를 받았을 때',q:'평소 내 모습과 가장 가까운 것은?',
 opts:['AI로 자료를 만들어 본 적이 없다.','읽어 보고 괜찮으면 그대로 쓴다.','정답, 난이도, 그림을 직접 확인하고 고쳐서 쓴다.','확인 기준을 정해 두고, 아이와 함께 틀린 곳을 찾아본다.']},
{title:'[내 모습 3] 아이의 AI 사용 규칙',q:'우리 집은 어디에 가까운가요?',
 opts:['따로 생각해 본 적이 없다.','필요할 때마다 그때그때 허락하거나 막는다.','나이와 시간에 맞는 규칙을 부모가 정해 두었다.','아이와 함께 약속을 정하고, 때때로 다시 이야기한다.']},
{title:'[내 모습 4] AI에 아이 이야기를 쓸 때',q:'평소 내 모습과 가장 가까운 것은?',
 opts:['AI에 아이 이야기를 써 본 적이 없다.','아이 이름과 학교를 그대로 넣는다.','실명 대신 캐릭터 이름을 쓰고, 사진과 학교는 넣지 않는다.','개인정보를 넣지 않는 이유를 아이에게도 설명하고 함께 지킨다.']}];
const RES=[
['아직 시작 전','오늘이 첫걸음입니다. 1회기 실습을 따라 하면 아이를 위한 자료를 처음 만들어 보게 됩니다.','맞춤 찾기에서 우리 아이 나이를 고르고, 예시 프롬프트 하나를 그대로 넣어 보세요.'],
[LV[0],'많은 부모가 여기서 시작합니다. 오늘은 "답 받아 주기"에서 "자료 만들고 검토하기"로 넘어가는 연습입니다.','아래 설계 문장과 검토 체크리스트로 첫 자료를 만들어 보세요.'],
[LV[1],'아이 수준에 맞는 자료를 만들고 검토하는 단계입니다. 이제 아이가 스스로 판단하는 힘을 키울 차례입니다.','관찰 기준을 "아이가 스스로 확인하는 행동"으로 써 보고, 2회기 약속 카드로 이어 가세요.'],
[LV[2],'아이와 함께 규칙을 세우고 확인 습관을 만드는 단계입니다.','오늘 만든 활동에 "아이가 AI 답을 확인하는 단계"를 넣고, 가족 약속을 다시 점검해 보세요.']];

/* ---------- 공통 엔진 ---------- */
function mcq(box,list,st,label,onEnd){
 const q=list[st.i];
 box.innerHTML=`<p class="qz-step">${label} ${st.i+1} / ${list.length}</p><h4>${q.title}</h4><p class="qz-pass">${q.passage}</p><p class="qz-q">${q.q}</p>
 <div class="qz-opts">${q.opts.map((o,i)=>`<button type="button" class="qz-opt" data-i="${i}"><b>${CIRC[i]}</b> ${o}</button>`).join('')}</div>
 <div class="row"><button type="button" class="btn qz-sub" disabled>정답 확인</button></div><div class="qz-exp" aria-live="polite"></div>`;
 let pick=null;const opts=[...box.querySelectorAll('.qz-opt')],sub=box.querySelector('.qz-sub');
 opts.forEach(b=>b.onclick=()=>{if(sub.hidden)return;pick=+b.dataset.i;opts.forEach(x=>x.classList.toggle('sel',x===b));sub.disabled=false});
 sub.onclick=()=>{const ok=pick===q.ans;if(ok)st.right++;sub.hidden=true;
  opts.forEach((b,i)=>{b.disabled=true;if(i===q.ans)b.classList.add('right');else if(i===pick)b.classList.add('wrong')});
  const last=st.i===list.length-1;
  box.querySelector('.qz-exp').innerHTML=`<p class="qz-res ${ok?'ok':'no'}">${ok?'정답입니다':'아쉬워요'} · 정답 ${CIRC[q.ans]}</p>
  <dl><dt>정답 이유</dt><dd>${q.why}</dd><dt>헷갈리는 점</dt><dd>${q.trap}</dd><dt>우리 집에서는</dt><dd>${q.home}</dd></dl>
  <div class="row"><button type="button" class="btn qz-next">${last?'다음 단계로':'다음 문제'}</button></div>`;
  box.querySelector('.qz-next').onclick=()=>{if(last)onEnd();else{st.i++;mcq(box,list,st,label,onEnd)}}};
}
function grade(g,t){t=t.replace(/\s+/g,' ');return g.checks.map(c=>{if(Array.isArray(c.re)){const h=c.re.filter(r=>r.test(t)).length;return{...c,got:Math.round(c.pt*h/c.re.length)}}return{...c,got:c.re.test(t)?c.pt:0}})}

/* ---------- A 진행 ---------- */
function runA(box){
 const st={i:0,right:0,gi:0,scores:[]};
 const intro=()=>{box.innerHTML=`<h4>AI 활용 확인 문제</h4><ol class="qz-list"><li><b>확인 문제 ${QA.length}개</b>: 우리 집 상황을 읽고 알맞은 답을 고릅니다. 정답과 해설이 바로 열립니다.</li><li><b>요청문 직접 쓰기 ${GAMES.length}개</b>: 다른 부모의 부탁을 보고 AI에게 보낼 요청문을 써 봅니다. 조건별로 점검해 드립니다.</li><li><b>결과</b>: 내 요청문 습관과 고칠 점을 확인합니다.</li></ol><div class="row"><button type="button" class="btn qz-go">시작하기</button></div>`;
  box.querySelector('.qz-go').onclick=()=>{st.i=0;st.right=0;st.gi=0;st.scores=[];mcq(box,QA,st,'확인 문제',bridge)}};
 const bridge=()=>{box.innerHTML=`<p class="qz-step">확인 문제 결과</p><h4>${QA.length}문제 중 ${st.right}문제 정답</h4><p>세 문제의 공통점은 <b>AI 결과를 그대로 믿지 않고, 아이 나이와 조건을 먼저 본다</b>는 것이었습니다.</p><p>이제 반대로 해 봅니다. 다른 부모의 부탁을 보고, AI에게 보낼 요청문을 직접 써 주세요.</p><div class="row"><button type="button" class="btn qz-go">요청문 쓰기 시작</button></div>`;
  box.querySelector('.qz-go').onclick=game};
 const game=()=>{const g=GAMES[st.gi];
  box.innerHTML=`<p class="qz-step">요청문 직접 쓰기 ${st.gi+1} / ${GAMES.length}</p><div class="qz-ask"><b>${g.from}</b><p>"${g.ask}"</p></div>
  <p class="qz-q">꼭 넣을 조건</p><ul class="qz-conds">${g.conds.map(c=>`<li>${c}</li>`).join('')}</ul>
  <label class="qz-lab">AI에게 보낼 요청문<textarea class="qz-ta" rows="5" placeholder="여기에 요청문을 써 보세요. 아이 실명은 쓰지 마세요."></textarea></label>
  <div class="row"><button type="button" class="btn qz-sub" disabled>점검하기</button></div><div class="qz-exp" aria-live="polite"></div>`;
  const ta=box.querySelector('.qz-ta'),sub=box.querySelector('.qz-sub');
  ta.oninput=()=>sub.disabled=ta.value.trim().length<10;
  sub.onclick=()=>{const r=grade(g,ta.value),sc=r.reduce((a,c)=>a+c.got,0);st.scores[st.gi]=sc;sub.hidden=true;ta.readOnly=true;const last=st.gi===GAMES.length-1;
   box.querySelector('.qz-exp').innerHTML=`<p class="qz-res ${sc>=80?'ok':sc>=50?'mid':'no'}">${sc}점 / 100점</p>
   <div class="qz-bars">${r.map(c=>`<div class="qz-bar"><span>${c.k}</span><i><b style="width:${c.got/c.pt*100}%"></b></i><em>${c.got}/${c.pt}</em></div>`).join('')}</div>
   ${r.filter(c=>c.got<c.pt).length?`<p class="qz-q">고쳐 볼 점</p><ul>${r.filter(c=>c.got<c.pt).map(c=>`<li><b>${c.k}</b>: ${c.tip}</li>`).join('')}</ul>`:'<p>모든 조건을 담았습니다.</p>'}
   <p class="qz-q">예시 요청문</p><pre class="qz-sample">${esc(g.sample)}</pre>
   <p class="ok">점검은 낱말을 찾는 간단한 방식이라 표현에 따라 점수가 달라질 수 있습니다. 참고용으로 보세요.</p>
   <div class="row"><button type="button" class="btn qz-next">${last?'결과 보기':'다음 부탁'}</button></div>`;
   box.querySelector('.qz-next').onclick=()=>{if(last)result();else{st.gi++;game()}}}};
 const result=()=>{const avg=Math.round(st.scores.reduce((a,c)=>a+c,0)/st.scores.length);
  const lv=avg>=80?['상','조건을 고루 담는 요청문 습관이 있습니다.','오늘 만든 자료도 검토 체크리스트로 한 번 더 확인해 보세요.']:avg>=50?['중','핵심은 담았지만 빠지는 조건이 있습니다.','아이 나이, 형식, 안전장치 세 가지를 요청문 끝에 꼭 확인하세요.']:['하','AI가 알 수 없는 정보를 더 넣어야 합니다.','맞춤 찾기의 예시 프롬프트를 그대로 넣고 한 군데만 바꿔 보는 것부터 시작하세요.'];
  box.innerHTML=`<p class="qz-step">결과</p><h4>내 요청문 습관: ${lv[0]}</h4><p>확인 문제 ${QA.length}개 중 ${st.right}개 정답 · 요청문 평균 ${avg}점</p><p>${lv[1]}</p><p><b>다음에 할 일</b>: ${lv[2]}</p>
  <p class="qz-q">기억할 세 가지</p><ol><li>AI가 만든 자료는 아이에게 주기 전에 부모가 확인합니다.</li><li>만 13세 전에는 부모가 AI를 다루고, 아이는 먼저 생각합니다.</li><li>요청문에는 아이 나이, 형식, 안전장치를 넣습니다.</li></ol>
  <div class="row"><button type="button" class="btn qz-go">처음부터 다시</button></div>`;
  box.querySelector('.qz-go').onclick=intro};
 intro();
}

/* ---------- B 진행 ---------- */
function runB(box){
 const st={i:0,right:0,mi:0,mine:[]};
 const note='<p class="ok">레벨 기준은 이 과정을 위해 임의로 정한 것입니다. 공인된 기준이나 표준화된 검사가 아니므로 참고용으로만 보세요.</p>';
 const intro=()=>{box.innerHTML=`<h4>나는 어떤 AI 사용 부모?</h4><ol class="qz-list"><li><b>맞춰 보기 ${QB.length}문제</b>: 다른 부모의 이야기를 읽고 몇 레벨인지 맞힙니다.</li><li><b>내 모습 고르기 ${ME.length}문제</b>: 정답이 없습니다. 평소 내 모습에 가장 가까운 것을 고릅니다.</li><li><b>나의 레벨</b>: 내 레벨과 오늘 실습에서 이어 갈 일을 확인합니다.</li></ol>
  <dl class="qz-lv">${LV.map(l=>{const [a,b]=l.split(' · ');return`<dt>${a}</dt><dd>${b}</dd>`}).join('')}</dl>${note}<div class="row"><button type="button" class="btn qz-go">맞춰 보기 시작</button></div>`;
  box.querySelector('.qz-go').onclick=()=>{st.i=0;st.right=0;st.mi=0;st.mine=[];mcq(box,QB,st,'맞춰 보기',bridge)}};
 const bridge=()=>{box.innerHTML=`<p class="qz-step">맞춰 보기 결과</p><h4>${QB.length}문제 중 ${st.right}문제 정답</h4><p>레벨을 가르는 것은 <b>얼마나 자주 쓰느냐가 아니라, 아이에게 무엇을 남기느냐</b>였습니다.</p><p>이번에는 여러분 자신이 주인공입니다. 정답은 없으니 솔직하게 골라 주세요.</p><div class="row"><button type="button" class="btn qz-go">내 모습 고르기 시작</button></div>`;
  box.querySelector('.qz-go').onclick=me};
 const me=()=>{const q=ME[st.mi];let pick=null;
  box.innerHTML=`<p class="qz-step">내 모습 고르기 ${st.mi+1} / ${ME.length} · 정답 없음</p><h4>${q.title}</h4><p class="qz-q">${q.q}</p><div class="qz-opts">${q.opts.map((o,i)=>`<button type="button" class="qz-opt" data-i="${i}"><b>${CIRC[i]}</b> ${o}</button>`).join('')}</div><div class="row"><button type="button" class="btn qz-next" disabled>${st.mi===ME.length-1?'나의 레벨 보기':'다음'}</button></div>`;
  const opts=[...box.querySelectorAll('.qz-opt')],nx=box.querySelector('.qz-next');
  opts.forEach(b=>b.onclick=()=>{pick=+b.dataset.i;opts.forEach(x=>x.classList.toggle('sel',x===b));nx.disabled=false});
  nx.onclick=()=>{st.mine[st.mi]=pick;if(st.mi===ME.length-1)result();else{st.mi++;me()}}};
 const result=()=>{const lv=Math.round(st.mine.reduce((a,c)=>a+c,0)/ME.length),r=RES[lv];
  box.innerHTML=`<p class="qz-step">나의 레벨</p><div class="qz-meter">${['시작 전','1레벨','2레벨','3레벨'].map((l,i)=>`<span class="${i===lv?'on':''}">${l}</span>`).join('')}</div><h4>${r[0]}</h4><p>${r[1]}</p><p><b>오늘 실습에서는</b>: ${r[2]}</p>
  <p class="ok">맞춰 보기 ${st.right}/${QB.length} 정답 · 내 모습 응답 ${st.mine.join(' · ')}(보기마다 0~3점, 평균을 반올림해 레벨로 표시)</p>${note}
  <p class="qz-q">기억할 세 가지</p><ol><li>자주 쓰는 것과 잘 쓰는 것은 다릅니다.</li><li>아이 대신 답을 받아 주기보다, 아이가 먼저 생각할 자료를 만듭니다.</li><li>규칙은 아이와 함께 정할 때 지켜집니다.</li></ol>
  <div class="row"><button type="button" class="btn qz-go">처음부터 다시</button></div>`;
  box.querySelector('.qz-go').onclick=intro};
 intro();
}

const A=document.getElementById('chkA'),Bx=document.getElementById('chkB'),seg=document.getElementById('chkSeg');
if(A&&Bx&&seg){runA(A);runB(Bx);
 seg.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const t=b.dataset.t;
  seg.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));A.hidden=t!=='A';Bx.hidden=t!=='B'});}
}
