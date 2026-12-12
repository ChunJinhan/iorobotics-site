
{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cases=[
 ["img/c05.jpg","2018","E사 틸트소터","틸트소터 전장 · 제어반 · 시운전",["틸트소터","제어반"]],
 ["img/c24.jpg","2022","S사 여주센터","틸트소터 라인 전장 · PLC · 시운전",["틸트소터","PLC"]],
 ["img/c25.jpg","2023","S사 1센터 4층","틸트소터 증설 — 투입부 표시기 · PLC · 시운전",["틸트소터","증설"]],
 ["img/c20.jpg","2022","Y사 자동분류라인","제어반 · 운영 PC 랙 · 모니터링 프로그램",["제어반","SMS"]],
 ["img/c21.jpg","2023","P사 물류센터","제어반 · 서버 랙 · 라인 운영 화면",["제어반","SMS"]],
 ["img/c22.jpg","2023","P사 PLC I/O 판넬","I/O 모듈 · 선번 · 라벨링 — 유지보수를 위한 배선",["PLC","결선"]],
 ["img/c26.jpg","2021","S사 1센터 솔레노이드 판넬","리모트 I/O · 릴레이 · 슈트별 라벨링",["Remote I/O","결선"]],
 ["img/c23.jpg","2022","S사 여주 MCC 판넬","MC · 과부하 계전기 · PLC 판넬 내부",["MCC","PLC"]],
 ["img/c27.jpg","2023","S사 1센터 4층 판넬","현장 분산 판넬 · 차단기 · SMPS · I/O",["제어반","전장"]],
 ["img/c02.jpg","2020 ~ 2022","S사 2센터","틸트소터 · 주문출고 라인 제어",["틸트소터","출고"]],
 ["img/c16.jpg","2025","B사 작업라인","작업라인 수동 조작 HMI · 제어 프로그램",["HMI","PLC"]],
 ["img/c07.jpg","2019","S사","방면소터 PLC (Beckhoff TwinCAT)",["방면소터","TwinCAT"]],
];
if(document.getElementById('caseGrid'))document.getElementById('caseGrid').innerHTML=cases.map(c=>`<article class="case"><img src="${esc(c[0])}" alt="${esc(c[2])} 현장 사진"><div class="t"><div class="y">${esc(c[1])}</div><h3>${esc(c[2])}</h3><p>${esc(c[3])}</p><div class="tags">${c[4].map(t=>`<span>${esc(t)}</span>`).join('')}</div></div></article>`).join('');
const rows=[
 ["2026","C사","메자닌 컨베어 전기도면 설계"],
 ["2026","G사","제어반 프로그램·비상정지 배선 개선"],
 ["2023 ~ 2026","H사","검수라인 구축·이설 전기 작업, PLC 수정"],
 ["2025","B사 · S사","컨베어 전기도면·프로그램"],
 ["2024","S사 1센터 1층","오토스캐너 프로그램"],
 ["2024","L사","전기도면·프로그램"],
 ["2022","F사","소터·컨베어 전기도면·프로그램·설치"],
 ["2022","D사 · P사 · B사","물류 라인 전기도면·프로그램"],
 ["2022","H사","레이아웃·전기도면"],
 ["2020 ~ 2021","L사 터미널","암소터(LS PLC)·트윈소터 제어"],
 ["2018","B사 · P사 · L사","컨베어 제어·판넬 설계"],
];
if(document.getElementById('caseRows'))document.getElementById('caseRows').innerHTML=rows.map(r=>`<tr><td>${esc(r[0])}</td><td><b>${esc(r[1])}</b></td><td>${esc(r[2])}</td></tr>`).join('');
for(const tr of document.querySelectorAll('#caseRows tr')){['연도','현장','내용'].forEach((l,i)=>tr.cells[i].dataset.l=l)}
const b=document.getElementById('copy');
if(b)b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('iorobo100@gmail.com');b.textContent='복사됨'}catch(e){b.textContent='직접 복사해 주세요'}setTimeout(()=>b.textContent='주소 복사',2000)});
}

// ===== effects =====
(()=>{
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
// reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv,.biz,.case,.drow,.shw,.sv,.prom div,.tl-y,.ov a,.stat').forEach(el=>{el.classList.add('rv');io.observe(el)});
if(rm)return;
// 3D tilt + glare
document.querySelectorAll('.tilt,.biz,.case,.ov a,.sv figure,.shw figure,.stat').forEach(el=>{
  el.classList.add('tilt');
  if(!el.querySelector(':scope > .glare')){const g=document.createElement('i');g.className='glare';el.appendChild(g)}
  el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    el.style.setProperty('--rx',((.5-y)*10).toFixed(2)+'deg');el.style.setProperty('--ry',((x-.5)*12).toFixed(2)+'deg');
    el.style.setProperty('--gx',(x*100)+'%');el.style.setProperty('--gy',(y*100)+'%')});
  el.addEventListener('pointerleave',()=>{el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg')});
});
// hero parallax
const hi=document.querySelector('.hero img');
if(hi)addEventListener('scroll',()=>{hi.style.transform='translateY('+(scrollY*0.25)+'px) scale(1.06)'},{passive:true});
// cursor halo
const h=document.createElement('div');h.className='halo';document.body.appendChild(h);
addEventListener('pointermove',e=>{h.style.transform=`translate(${e.clientX-300}px,${e.clientY-300}px)`},{passive:true});
})();

(function(){var h=document.querySelector('header.nav'),b=h&&h.querySelector('.mtog');if(!b)return;
b.addEventListener('click',function(){var o=h.classList.toggle('open');b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'메뉴 닫기':'메뉴 열기');});
h.querySelectorAll('nav a').forEach(function(a){a.addEventListener('click',function(){h.classList.remove('open');b.setAttribute('aria-expanded','false');});});})();
