// preview-g3: 대표님이 ChatGPT에 게시한 실제 판(캡처 1-1·1-2) 모양. app.js(정의서 코드) 위에 덮어 씀.
// 원칙: 사진 위에 글·상자를 겹치지 않음(대표님 1-2 "이 사이트대로 하되 안겹치게").
let allOrg=false
const orgTabs=['부모회','주간·돌봄','복지관','거주시설','자립생활','직업재활','단체·협회','워크숍','교회']
const tripOrg=i=>orgs.findIndex(o=>o[9].includes(i))
const hasLift=s=>/특장|휠체어석/.test(s)
function header(){
 document.documentElement.style.fontSize=['100%','115%','130%'][zoom]
 document.body.classList.toggle('contrast',!!dark)
 document.body.classList.toggle('large',!!zoom)
 $('.gnav').innerHTML=`<a href="#list" data-g3="all">여행상품</a><a href="#list" data-g3="org">기관별 여행</a>${btn('g3guide','무장애 여행안내')}${btn('consult','맞춤여행 상담')}`
 $('.tools').innerHTML=`<a href="#saved" class="g3fav">${heart} 찜한 여행 <b>${favs.size}</b></a><span class="g3sep" aria-hidden="true"></span>${btn('zoom',['가+ 글자 크기','가++ 더 크게','가 기본 크기'][zoom])}${btn('dark',dark?'기본 색상':'고대비','',`aria-pressed="${dark}"`)}`
 $('.nav').innerHTML=btn('g3all','기관별 전체',(allOrg&&page!=='detail')?'sel':'',allOrg?'aria-current="true"':'')+orgTabs.map((n,i)=>btn('org:'+i,n,(!allOrg&&org===i)?'sel':'',(!allOrg&&org===i)?'aria-current="true"':'')).join('')
}
function settings(){
 const ic=['place','people','date']
 return `<div class="criteria g3crit">${[['여행지',regions,region],['함께하는 분',orgs.map(o=>o[1]),org],['여행 시기',seasons,season]].map(([name,arr,v],i)=>`<label class="field"><small>${icon(ic[i],18)} ${name}</small><div class="line"><select aria-label="${name}" data-field="${i}">${options(arr,v)}</select>${drop}</div></label>`).join('')}${btn('search',icon('search')+' 여행 찾기','button')}</div>`
}
const titleBr=s=>s.replace(', ',',<br>')
function home(){
 const ls=orgs[org][9],i=ls[slide%ls.length]
 const lead=slide===0&&org===0?'가족마다 한 방, 모두가 쉬는 사흘.<br>수국과 족욕을 즐기고, 저녁에는 가족끼리 쉬어요.':guides[i][4]
 const all=trips.map((_,k)=>k)
 return `<section class="g3hero" aria-label="추천 여행"><a class="g3ph ${photos[i]}" href="${tripUrl(i)}" aria-label="${html(trips[i][0])} 상세 보기"></a>
 <div class="wrap g3hin"><div class="g3ey">${orgs[org][1]}　/　제주 2박 3일</div>
 <h1 class="serif"><a href="${tripUrl(i)}">${titleBr(trips[i][0])}</a></h1><p>${lead}</p>
 <div class="g3ctl">${btn('prev',icon('left'),'g3round','aria-label="이전 여행"')}<span>0${slide%ls.length+1}　/　0${ls.length}</span>${btn('next',icon('right'),'g3round','aria-label="다음 여행"')}<a class="link" href="${tripUrl(i)}">${trips[i][1]} 여행 보기</a></div></div></section>
 <div class="wrap g3sbox">${settings()}</div>
 <section class="wrap g3rec"><div class="flex"><h2>계절별 추천 여행 · 제주 <small>${all.length}개</small></h2><a class="link" href="#list" data-g3="org">기관별로 보기</a></div>
 <div class="cards">${all.map(card).join('')}</div></section>`
}
function card(i){
 const [name,s,,desc]=trips[i]
 return `<article class="item"><div class="pic ${photos[i]}"><a href="${tripUrl(i)}" aria-label="${html(name)} 상세 보기"></a>${btn('fav:'+i,icon('heart',22,isSaved(i)),isSaved(i)?'ink':'',`aria-label="${html(name)} 찜" aria-pressed="${isSaved(i)}"`)}</div>
 <div class="caption">제주　·　${s}　·　2박 3일</div><h3><a href="${tripUrl(i)}">${name}</a></h3><p>${desc}</p>${page==='saved'?btn('estimate:'+i,'기초예산 만들기','outline'):''}</article>`
}
const _list=list
list=function(saved=false){
 if(saved||!allOrg)return _list(saved)
 let ids=trips.map((_,k)=>k).filter(k=>!season||season===5||trips[k][1]===seasons[season])
 if(sort)ids.sort((a,b)=>trips[a][0].localeCompare(trips[b][0],'ko'))
 return `<div class="wrap results"><div class="path"><a href="#home">홈</a>　 /　 여행상품</div>
 <div class="flex"><h1>제주 여행상품</h1>${btn('filters','여행 조건 다시 선택','link')}</div>
 <div class="topic">${seasons.slice(0,5).map((s,j)=>btn('season:'+j,j?s:'전체 '+ids.length+'개',season===j?'sel':'',`aria-pressed="${j===season}"`)).join('')}<select class="right" aria-label="정렬" id="sort">${options(['추천순','상품명순'],sort)}</select></div>
 <div class="cards">${ids.map(card).join('')}</div>
 <div class="lower flex"><div><h3>우리 기관의 여행 예산이 궁금하세요?</h3><span class="note">마음에 드는 여행을 찜하세요. 기초예산은 회원가입 후 로그인하면 확인할 수 있습니다.</span></div><a href="#saved" class="outline">${heart} 찜한 여행 보기</a></div></div>`
}
// ---------- 상세
const g3tabs=['여행 일정','접근성','숙소와 차량','포함 내역','출발 준비']
function g3places(){
 if(trip===0)return placeData.map(([n,,items])=>[n,items.filter(([k])=>!/^0[125]\./.test(k)).map(([k,v])=>`<b>${k.replace(/^0\d\.\s*/,'')}</b><br>${v}`).join('<br><br>')])
 return guides[trip][10]
}
function g3sched(){
 const rows=trip===0?days.map(d=>[d[0],d[1].replace(/ · /g,' · '),d[2].map(([t,e])=>`<span class="tim">${t}</span><div>${e}</div>`).join('')]):
  guides[trip][9].map(([n,s,v])=>[n,s.split(' / ').slice(0,4).join(' · '),s.split(' / ').map((a,j)=>`<span class="tim">${String(j+1).padStart(2,'0')}</span><div>${a}</div>`).join('')+`<span class="tim">참고</span><div>${v}</div>`])
 const pl=g3places().map(p=>p[0])
 return `<div class="flex g3ph2"><h2>일정</h2><div class="g3lnk">${btn('easy','쉬운 글 일정표','link')}</div></div><div class="g3days">${rows.map(([t,c,body],k)=>{const open=k===day
  const jp=pl.map((n,j)=>[n,j]).filter(([n])=>n.length>1&&(t+c+body).includes(n.split(' ')[0]))
  return `<div class="g3day${open?' open':''}">${btn('day:'+k,`<span class="g3n">${k+1}일차</span><span class="g3t"><b>${t}</b><small>${c}</small></span><span class="g3pm" aria-hidden="true">${open?'−':'+'}</span>`,'g3dbtn',`aria-expanded="${open}" aria-controls="g3d${k}"`)}
  <div class="schedule" id="g3d${k}" ${open?'':'hidden'}>${body}</div>${open&&jp.length?`<div class="g3jump">${jp.map(([n,j])=>btn('g3jump:'+j,n+' 이동 안내'+icon('right',16),'infolink')).join('')}</div>`:''}</div>`}).join('')}</div>
 <p class="light source">항공편과 현장 상황에 따라 첫날과 마지막 날의 일정이 달라질 수 있습니다.</p>`
}
function g3acc(){
 const pl=g3places()
 return `<h2>장소별 이동 안내</h2><p class="g3lead">${trip===0?'국립제주박물관 수치는 제주관광약자접근성안내센터 이지제주 2023년 3월 28일 조사 자료입니다. 조사 이후 시설이 달라졌을 수 있습니다.':'아래 수치는 상품 안내에 실린 자료입니다. 측정일이 표시되지 않아 실제 이용 전 재확인이 필요합니다.'}</p>
 <dl class="g3mv">${pl.map(([n,v],j)=>`<div class="${j===place?'pt':''}" id="g3p${j}" tabindex="-1"><dt>${n}</dt><dd>${v}</dd></div>`).join('')}</dl>
 <h3 class="g3h3">이동 방법을 상담할 때</h3><p>휠체어의 크기와 고정 방법, 욕실에 필요한 공간을 알려 주세요.</p>${btn('consult','맞춤여행 상담','link')}
 ${trip===0?'<p class="light source"><a href="https://easyjeju.net/pages.php?folders=tour&no=1335&p=tourist" target="_blank" rel="noopener">이지제주 원문 확인</a></p>':''}`
}
function g3inc(){
 const d=guides[trip]
 const entries=[['항공','출발 공항은 상담할 때 정합니다.'],['숙소와 차량',trip===0?'리조트 2박, 전용 차량과 특장 승합차 3일':d[3]+' / '+d[2]],['식사',trip===1?'아침 2회, 점심 2회, 저녁 2회':'아침 2회, 점심 3회, 저녁 2회'],['관람과 체험',trip===0?'박물관, 타악 공연, 농장 체험, 수국 정원, 허브 족욕, 테마 정원':short[trip]]]
 if(d[11])entries.push(['보험','여행자보험 포함'])
 const other=[['개인 경비','자유시간에 쓰는 비용과 개인 구매 비용']]
 if(!d[11])other.push(['여행자보험','기본 상품에는 포함되지 않으며 단체 가입은 상담 시 결정합니다.'])
 other.push(['트래블헬퍼','동행이 필요한 시간과 역할을 정한 후 추가 비용을 안내합니다.'])
 return `<h2>포함 내역</h2><dl class="g3mv">${entries.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl><h2 class="g3h2b">별도 준비와 상담</h2><dl class="g3mv">${other.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`
}
function g3prep(){
 const d=guides[trip]
 const qs=[trip===0?['공연 소리가 크면 어떻게 하나요?',days[0][4]]:[d[6],d[7]],[trip===0?'비가 오면 수국 정원 일정은 어떻게 바뀌나요?':'비가 오면 일정이 바뀌나요?',d.rain||'이동 경로와 대체 일정을 상담합니다.'],['여행 중에 동행을 요청할 수 있나요?','트래블헬퍼 동행은 선택입니다. 필요한 시간과 역할을 정한 뒤 추가 비용을 안내합니다.'],['전동휠체어를 가져갈 때 무엇을 준비하나요?','충전기를 챙기고 배터리 종류와 규격을 알려 주세요. 항공편이 정해지면 항공사에 운송 조건을 확인합니다.']]
 return `<h2>자주 묻는 질문</h2><div class="g3faq">${qs.map(([q,a],k)=>`${btn('question:'+k,`<span>${q}</span><span class="g3pm" aria-hidden="true">${question===k?'−':'+'}</span>`,'g3qbtn',`aria-expanded="${question===k}" aria-controls="g3q${k}"`)}<div id="g3q${k}" class="answer" ${question===k?'':'hidden'}>${a}</div>`).join('')}</div>
 <h2 class="g3h2b">출발 전 준비</h2><dl class="g3mv"><div><dt>상담할 때</dt><dd>휠체어의 크기와 고정 방법, 욕실에 필요한 공간, 식사 때 필요한 것을 알려 주세요.</dd></div><div><dt>짐을 쌀 때</dt><dd>평소 쓰는 보조기기와 충전기를 챙겨 주세요. 전동휠체어는 배터리 종류와 규격을 미리 알려 주세요.</dd></div><div><dt>만나기 전</dt><dd>집합 장소와 시간을 일행에게 공유하고, 다시 만날 장소를 정해 둡니다.</dd></div></dl>
 <p class="light">날씨나 공사로 장소가 바뀌면 새 경로의 이동 조건도 다시 확인합니다.</p><div class="g3lnk2">${btn('g3check','출발 전 확인 목록','outline')}${btn('tab:0','여행 일정으로 돌아가기','link')}</div>`
}
function details(){
 const d=guides[trip],t=trips[trip],o=tripOrg(trip)
 const rows=[['일정','제주 2박 3일'],['대상',d[1]]].concat(hasLift(d[2])?[['차량',trip===0?'휠체어 탑승용 특장 승합차':d[2]]]:[]).concat([['숙소',trip===0?'리조트 2박, 가정별 1실':d[3]]])
 return `<div class="g3d"><div class="g3dph ${photos[trip]}" role="img" aria-label="${html(t[0])} 현장 사진"></div>
 <div class="wrap g3dh"><div class="g3ey">${orgs[o>=0?o:org][1]}　/　${t[1]} 제주　/　2박 3일</div><h1 class="serif">${t[0]}</h1><p>${trip===0?'수국이 핀 정원을 거닐고 허브 족욕으로 쉬어 가요. 첫날 저녁은 숙소에서 가족과 함께 보냅니다.':d[4]}</p></div>
 <div class="wrap g3bar"><a href="#list" data-g3="org">여행 목록</a><span>${btn('g3copy',icon('copy',17)+' 링크 복사')}${btn('g3print',icon('print',17)+' 인쇄')}</span></div>
 <div class="wrap g3grid"><div class="g3main"><div role="tablist" aria-label="상품 안내" class="g3tabs">${g3tabs.map((n,k)=>btn('tab:'+k,n,k===tab?'on':'',`id="tab${k}" role="tab" aria-controls="panel${k}" aria-selected="${k===tab}" tabindex="${k===tab?0:-1}"`)).join('')}</div>
 ${g3tabs.map((_,k)=>`<div id="panel${k}" role="tabpanel" aria-labelledby="tab${k}" tabindex="0" class="g3panel" ${k===tab?'':'hidden'}>${k===tab?[g3sched,g3acc,stayPanel,g3inc,g3prep][k]():''}</div>`).join('')}</div>
 <aside class="g3side" aria-labelledby="g3si"><h2 id="g3si">여행 기본 정보</h2><dl>${rows.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
 ${btn('estimate:'+trip,icon('heart',21,isSaved(trip))+'찜하고 기초예산 만들기','mainbutton')}<p class="light">기초예산은 회원가입 후 로그인하면 확인할 수 있습니다.</p>${btn('consult','맞춤여행 상담','outline')}</aside></div></div>`
}
function panel(n,j=0){
 tab=n;place=j;question=n===4?0:-1;render()
 const t=$('#tab'+n);t&&t.focus({preventScroll:true});$('.g3tabs')?.scrollIntoView({block:'start'})
 if(n===1){const r=$('#g3p'+j);if(r&&j)r.scrollIntoView({block:'center'})}
}
const _render=render
render=function(){_render();document.body.classList.toggle('g3detail',page==='detail')}
const _route=route
route=function(){const fresh=!history.state;_route();if(fresh&&page==='detail'){day=-1;question=0;render()}}
window.addEventListener('keydown',e=>{
 if(e.target.getAttribute&&e.target.getAttribute('role')==='tab'&&['ArrowLeft','ArrowRight','ArrowDown','ArrowUp','Home','End'].includes(e.key)){
  e.preventDefault();e.stopImmediatePropagation()
  panel(e.key==='Home'?0:e.key==='End'?4:(tab+(['ArrowRight','ArrowDown'].includes(e.key)?1:4))%5)
 }
},true)
document.addEventListener('click',e=>{
 const a=e.target.closest('[data-g3]');if(a){allOrg=a.dataset.g3==='all';return}
 const b=e.target.closest('[data-act]');if(!b)return
 const [op,arg]=b.dataset.act.split(':'),i=Number(arg)
 const stop=()=>{e.stopImmediatePropagation();e.preventDefault()}
 switch(op){
  case 'org':allOrg=false;break
  case 'g3all':stop();allOrg=true;season=sort=0;go('#list');break
  case 'g3guide':stop();modal('무장애 여행안내','<p>여행을 고르기 전에 필요한 서비스를 먼저 알려 주세요.</p>'+['휠체어 탑승 차량','가족별 객실','쉬운 일정표','트래블헬퍼 동행','보조기기 대여'].map((s,j)=>btn('prep:'+j,s,'nline')).join('')+btn('consult','맞춤여행 상담','button'));break
  case 'g3copy':stop();navigator.clipboard?.writeText(location.href).then(()=>notice('링크를 복사했습니다.'),()=>notice('주소창의 링크를 복사해 주세요.'));break
  case 'g3print':stop();window.print();break
  case 'g3jump':stop();remember();history.pushState(null,'',location.href);panel(1,i);remember();break
  case 'g3check':stop();modal('출발 전 확인 목록','<p>담당자와 상의한 항목에 표시해 보세요. 체크 표시는 창을 닫으면 사라집니다.</p>'+[['차량','휠체어 수와 크기, 탑승한 채 이동할 인원, 승하차 공간과 고정 장치'],['숙소','욕실 문 안쪽 폭과 문턱, 침대 옆 공간, 샤워 의자, 조용한 층 배정 가능 여부'],['관광지','하차 위치, 통로의 가장 좁은 폭, 사용 가능한 화장실과 승강기'],['공연장','큰 소리가 나는 구간, 휠체어석과 동반석 위치, 중간 퇴장 후 만날 장소'],['식당','식탁 하부 공간, 동반자 옆자리, 알레르기와 대체 메뉴'],['농장과 정원','비가 올 때 바닥 상태, 그늘과 가까운 화장실, 체험을 쉬는 동안 머물 곳']].map(([k,v])=>`<label class="g3ck"><input type="checkbox"> <b>${k}</b><span>${v}</span></label>`).join(''));break
  case 'day':stop();day=day===i?-1:i;render();$('[data-act="day:'+i+'"]')?.focus({preventScroll:true});break
  case 'question':if(page==='detail'&&tab===4){stop();question=question===i?-1:i;render();$('[data-act="question:'+i+'"]')?.focus({preventScroll:true})}break
 }
},true)
window.addEventListener('popstate',()=>{if(!history.state&&page==='detail'){day=-1;question=0;render()}})
if(!history.state&&page==='detail'){day=-1;question=0}
render()
