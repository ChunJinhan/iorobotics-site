
{
const EN=document.documentElement.lang==='en',PX=EN?'../':'';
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
 ["img/c28.jpg","2019","H사 기흥센터 제어반","MCC · 인버터 · PLC 메인 판넬 — 틸트소터 · 컨베어",["제어반","MCC"]],
 ["img/c29.jpg","2019","H사 기흥센터","틸트소터 · 컨베어 라인 PLC(TwinCAT) · 현장 제어함",["틸트소터","TwinCAT"]],
 ["img/c16.jpg","2025","B사 작업라인","작업라인 수동 조작 HMI · 제어 프로그램",["HMI","PLC"]],
 ["img/c07.jpg?v=2","2019","S사","방면소터 PLC (Beckhoff TwinCAT)",["방면소터","TwinCAT"]],
];
const casesEn={"img/c05.jpg":["Customer E · Tilt-tray sorter","Sorter electrical · control panels · commissioning",["Tilt-tray","Panels"]],
"img/c24.jpg":["Customer S · Yeoju center","Tilt-tray line electrical · PLC · commissioning",["Tilt-tray","PLC"]],
"img/c25.jpg":["Customer S · Center 1, 4F","Tilt-tray expansion — induction display · PLC · commissioning",["Tilt-tray","Expansion"]],
"img/c20.jpg":["Customer Y · Auto-sort line","Control panel · operations PC rack · monitoring software",["Panels","SMS"]],
"img/c21.jpg":["Customer P · Fulfillment center","Control panel · server rack · line operation screens",["Panels","SMS"]],
"img/c22.jpg":["Customer P · PLC I/O panel","I/O modules · wire numbers · labeling for maintenance",["PLC","Wiring"]],
"img/c26.jpg":["Customer S · Solenoid panel","Remote I/O · relays · per-chute labeling",["Remote I/O","Wiring"]],
"img/c23.jpg":["Customer S · Yeoju MCC panel","Contactors · overload relays · PLC panel interior",["MCC","PLC"]],
"img/c28.jpg":["Customer H · Giheung center panel","MCC · inverters · PLC main panel for sorter and conveyors",["Panels","MCC"]],
"img/c29.jpg":["Customer H · Giheung center","Tilt-tray sorter and conveyor PLC (TwinCAT) · field control boxes",["Tilt-tray","TwinCAT"]],
"img/c16.jpg":["Customer B · Work line","Manual-operation HMI · control program",["HMI","PLC"]],
"img/c07.jpg?v=2":["Customer S","Pop-up sorter PLC (Beckhoff TwinCAT)",["Pop-up sorter","TwinCAT"]]};
if(EN)cases.forEach(c=>{const e=casesEn[c[0]];if(e){c[2]=e[0];c[3]=e[1];c[4]=e[2]}});
if(document.getElementById('caseGrid'))document.getElementById('caseGrid').innerHTML=cases.map(c=>`<article class="case"><img src="${esc(PX+c[0])}" alt="${esc(c[2])}${EN?' site photo':' 현장 사진'}"><div class="t"><div class="y">${esc(c[1])}</div><h3>${esc(c[2])}</h3><p>${esc(c[3])}</p><div class="tags">${c[4].map(t=>`<span>${esc(t)}</span>`).join('')}</div></div></article>`).join('');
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
const rowsEn=[["2026","Customer C","Mezzanine conveyor electrical drawings"],["2026","Customer G","Control-panel program and e-stop wiring upgrade"],["2023 ~ 2026","Customer H","Inspection-line build and relocation electrical work, PLC changes"],["2025","Customers B · S","Conveyor electrical drawings and programs"],["2024","Customer S · Center 1, 1F","Auto-scanner program"],["2024","Customer L","Electrical drawings and programs"],["2022","Customer F","Sorter and conveyor drawings, programs and installation"],["2022","Customers D · P · B","Logistics-line drawings and programs"],["2022","Customer H","Layout and electrical drawings"],["2020 ~ 2021","Customer L terminal","Arm sorter (LS PLC) and twin sorter control"],["2018","Customers B · P · L","Conveyor control and panel design"]];
if(EN)rows.splice(0,rows.length,...rowsEn);
if(document.getElementById('caseRows'))document.getElementById('caseRows').innerHTML=rows.map(r=>`<tr><td>${esc(r[0])}</td><td><b>${esc(r[1])}</b></td><td>${esc(r[2])}</td></tr>`).join('');
for(const tr of document.querySelectorAll('#caseRows tr')){(EN?['Year','Site','Scope']:['연도','현장','내용']).forEach((l,i)=>tr.cells[i].dataset.l=l)}
const b=document.getElementById('copy');
if(b)b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('iorobo100@gmail.com');b.textContent=EN?'Copied':'복사됨'}catch(e){b.textContent=EN?'Please copy manually':'직접 복사해 주세요'}setTimeout(()=>b.textContent=EN?'Copy email':'메일 주소 복사',2000)});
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
b.addEventListener('click',function(){var o=h.classList.toggle('open');b.setAttribute('aria-expanded',o);var en=document.documentElement.lang==='en';b.setAttribute('aria-label',o?(en?'Close menu':'메뉴 닫기'):(en?'Open menu':'메뉴 열기'));});
h.querySelectorAll('nav a').forEach(function(a){a.addEventListener('click',function(){h.classList.remove('open');b.setAttribute('aria-expanded','false');});});})();
