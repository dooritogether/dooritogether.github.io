'use strict';
const glyphs={heart:'M20.5 4.8a5.5 5.5 0 0 0-7.8 0L12 5.5l-.7-.7a5.5 5.5 0 0 0-7.8 7.8L12 21l8.5-8.4a5.5 5.5 0 0 0 0-7.8Z',search:'M20.8 21l-5-5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0',place:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',people:'M15 21v-2a6 6 0 0 0-12 0v2M12.5 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0M16 4a3.5 3.5 0 0 1 0 7M17 14q5 1 5 7',date:'M3 5h18v16H3zM7 3v4M17 3v4M3 10h18M7 14h2M13 14h2M7 17h2',left:'m15 5-7 7 7 7',right:'m9 5 7 7-7 7',copy:'M8 8h13v13H8zM16 5V3H3v13h2',print:'M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM17 11h1'};
const icon=(id,s=20,fill=false)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${fill?'currentColor':'none'}" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${glyphs[id]}"/></svg>`;

const heart=icon('heart',21),drop='<svg width="20" height="20" viewBox="0 0 20 20"><path d="M3 7L10 14L17 7" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>'

const block=(h,body)=>`<div class="insection"><h2>${h}</h2><div>${body}</div></div>`
const infoSix=a=>`<div class="info">${a.map(([k,v])=>`<b>${k}</b><div>${v}</div>`).join('')}</div>`

// 화면 상태와 공통 동작
const $=s=>document.querySelector(s), main=$('main'), popup=$('dialog')
const html=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
function read(k,b){try{return JSON.parse(localStorage.getItem('bf-'+k))??b}catch{return b}}
function save(k,v){try{localStorage.setItem('bf-'+k,JSON.stringify(v))}catch{notice('이 브라우저에서는 새로고침하면 선택이 사라집니다.')}}
let timer
function notice(s){clearTimeout(timer);$('#notice').textContent=s;timer=setTimeout(()=>$('#notice').textContent='',2700)}
const btn=(a,t,cls='',ext='')=>`<button type="button" data-act="${a}" class="${cls}" ${ext}>${t}</button>`
const options=(ls,v)=>ls.map((s,i)=>`<option value="${i}" ${i===v?'selected':''}>${s}</option>`).join('')
const orgNames=['부모회','주간·돌봄','복지관','거주시설','자립생활','직업재활','단체·협회','워크숍','교회']
const regions=['제주','국내 내륙','해외','워크숍·연수'], seasons=['모든 계절','봄','여름','가을','겨울','일정 미정']
const imageFiles=['../img/sea-deck-sunshine.jpg','../img/coast-walkway-wave.jpg','../img/herb-garden-pinkmuhly-wide.jpg','../img/forest-deck.jpg','../img/hallasan-tangerine-wall.jpg','../img/canola-riding-walk.jpg','../img/stonepark-group-pose.jpg','../img/camellia-pink-tree.jpg']
const photos=['g0','g1','g2','g3','g4','g5','g6','g7']
const tabNames=['여행 일정','장소별 접근성','숙소와 차량','포함 내역과 준비물']
const short=['박물관 · 농장 체험 · 수국 정원','이호테우 · 데이지 꽃밭 · 올레길','숲속 기차 · 산방산 유람선 · 허브 족욕','숲길 산책 · 미디어아트','동백꽃 · 감귤 체험 · 회의','애월 산책 · 목장 체험 · 케이크 만들기','성 이시돌 목장 · 중문 바다','감귤 따기 · 공연 · 동백꽃']
const intro=['부모도 여행자가 되는<br>제주의 사흘','내가 고른 체험으로<br>채우는 제주 여행','꽃밭과 바다 사이,<br>휠체어로 만나는 제주','익숙한 하루의 속도로<br>제주를 둘러봅니다','내가 고른 길로<br>떠나는 제주 여행','한 해를 함께한 동료와<br>떠나는 제주','함께 이야기하고<br>함께 쉬는 제주','회의가 끝나면<br>제주의 숲으로','함께 걷고 노래하는<br>제주의 사흘']
let org=0,region=0,season=0,sort=0,slide=0,trip=0,tab=0,place=0,day=0,question=0,page='home'
let zoom=read('size',0),dark=read('contrast',false)
let apiOn=false,member=false,favs=new Set(read('saved',[])),pending=null,draft=null,oldTrigger
const isSaved=i=>favs.has(trips[i][4])
const tripUrl=i=>'#trip-'+trips[i][4]
function header(){
 document.documentElement.style.fontSize=['100%','115%','130%'][zoom]
 document.body.classList.toggle('contrast',!!dark)
 document.body.classList.toggle('large',!!zoom)
 $('.nav').innerHTML=orgNames.map((n,i)=>btn('org:'+i,n,org===i?'sel':'',org===i?'aria-current="true"':'')).join('')+btn('consult','기타 문의')
 $('.tools').innerHTML=btn('gallery','포토갤러리')+btn('help','고객센터')+`<a href="#saved">${heart} 찜한 여행${favs.size?' '+favs.size:''}</a>`+btn(member?'logout':'account',member?'로그아웃':'로그인')+btn('zoom',['글자 크게','더 크게','기본 크기'][zoom])+btn('dark',dark?'기본 색상':'고대비','',`aria-pressed="${dark}"`)
}
function modal(title,body,top=''){
 if(!popup.open)oldTrigger=document.activeElement
 $('#inside').innerHTML=`${top}<h2 id="title" tabindex="-1">${title}</h2>${body}`
 if(!popup.open)popup.showModal()
 popup.scrollTop=0;$('#title').focus({preventScroll:true})
}
popup.onclose=()=>{popup.classList.remove('easyread');document.body.classList.remove('printeasy');if(!popup.open){$('#inside').innerHTML='';oldTrigger?.focus({preventScroll:true})}}
function settings(){
 return `<div class="criteria">${[['여행지',regions,region],['함께하는 분',orgs.map(o=>o[1]),org],['여행 시기',seasons,season]].map(([name,arr,v],i)=>`<label class="field"><small>${name}</small><div class="line"><select aria-label="${name}" data-field="${i}">${options(arr,v)}</select>${drop}</div></label>`).join('')}${btn('search',icon('search')+' 여행 찾기','button')}</div>`
}
function home(){
 const i=orgs[org][9][slide%orgs[org][9].length]
 const first=slide===0
 const lead=first?(org?orgs[org][2]:'낮에는 수국 정원을 함께 걷고,<br>저녁에는 가족마다 한 방에서 편히 쉬어요.'):short[i]
 return `<div class="hero ${photos[i]}"><div class="wrap"><div class="kicker">${orgs[org][1]} ${org===0?'가족여행':'여행'}</div>
 <h1 class="serif"><a href="${tripUrl(i)}">${first?intro[org]:trips[i][0]}</a></h1><p>${lead}</p>
 <div class="controls">0${slide+1}<span style="background:linear-gradient(90deg,white ${(slide+1)*100/orgs[org][9].length}%,#fff6 0)"></span>0${orgs[org][9].length}
 ${btn('prev',icon('left'),'','aria-label="이전 여행"')}${btn('next',icon('right'),'','aria-label="다음 여행"')}</div></div></div>
 <div class="wrap search"><div class="flex"><h2>어떤 여행을 찾으세요?</h2>${btn('consult',org?'우리 기관에 맞는 일정 상담':'우리 가족에게 맞는 일정 상담','link')}</div>
 ${settings()}<div class="quick flexstart"><b class="ink">여행 준비 안내</b>${['휠체어 탑승 차량','가족별 객실','쉬운 일정표','트래블헬퍼 동행','보조기기 대여'].map((s,j)=>btn('prep:'+j,s,'note')).join('')}</div></div>`
}
function card(i){
 const [name,s]=trips[i],d=guides[i]
 return `<article class="item"><div class="pic ${photos[i]}"><a href="${tripUrl(i)}" aria-label="${name} 상세 보기"></a>${btn('fav:'+i,icon('heart',22,isSaved(i)),isSaved(i)?'ink':'',`aria-label="${name} 찜" aria-pressed="${isSaved(i)}"`)}</div>
 <div class="caption">${s} 제주　·　2박 3일</div><h3><a href="${tripUrl(i)}">${name}</a></h3><p>${short[i]}<br>${i===0?'특장 승합차　 /　 가정별 1실':d[2]+'　/　'+d[3]}</p>${page==='saved'?btn('estimate:'+i,'기초예산 받기','outline'):''}</article>`
}
function list(saved=false){
 let ids=saved?trips.map((_,i)=>i).filter(isSaved):region?[]:[...orgs[org][9]].filter(i=>!season||season===5||trips[i][1]===seasons[season])
 if(!saved&&org===0&&!sort)ids.sort((a,b)=>[2,0,5].indexOf(a)-[2,0,5].indexOf(b))
 if(!saved&&sort)ids.sort((a,b)=>trips[a][0].localeCompare(trips[b][0],'ko'))
 const title=saved?'찜한 여행':orgs[org][1]+' '+regions[region]+'여행'
 return `<div class="wrap results"><div class="path"><a href="#home">홈</a>　 /　 ${saved?'찜한 여행':'기관별 여행　 /　'+orgs[org][1]}</div>
 <div class="flex"><h1>${title}</h1>${saved?'<a class="link" href="#list">여행 찾기</a>':btn('filters','여행 조건 다시 선택','link')}</div>
 ${saved?'':`<div class="topic">${seasons.slice(0,5).map((s,j)=>btn('season:'+j,j?s:'추천 여행 '+ids.length+'개',season===j?'sel':'',`aria-pressed="${j===season}"`)).join('')}<select class="right" aria-label="정렬" id="sort">${options(['추천순','상품명순'],sort)}</select></div>`}
 ${ids.length?`<div class="cards">${ids.map(card).join('')}</div>`:`<div class="empty"><h3>${saved?'찜한 여행이 없습니다.':'선택하신 조건에 맞는 여행상품이 없습니다.'}</h3>${saved?'':'<p>원하시는 여행 일정과 이동 방법을 알려주시면<br>맞춤여행을 준비해 드립니다.</p>'}${saved?'<a class="link" href="#list">여행 찾기</a>':btn('reset','조건 초기화','outline')+btn('consult','맞춤여행 상담','button')}</div>`}
 <div class="lower flex"><div><h3>우리 기관의 여행 예산이 궁금하세요?</h3><span class="note">마음에 드는 여행을 찜하세요. 기초예산은 회원가입 후 로그인하면 확인할 수 있습니다.</span></div>${saved?btn('consult','맞춤여행 상담','outline'):`<a href="#saved" class="outline">${heart} 찜한 여행 보기</a>`}</div></div>`
}


// 상품 상세 화면 03~07
const placeData=[
 ['국립제주박물관','제주시 일주동로 17　·　064-720-8000<br><a class="link" href="https://jeju.museum.go.kr" target="_blank" rel="noopener">공식 홈페이지</a>　<a class="link" href="https://map.kakao.com/?q=%EA%B5%AD%EB%A6%BD%EC%A0%9C%EC%A3%BC%EB%B0%95%EB%AC%BC%EA%B4%80" target="_blank" rel="noopener">지도 보기</a>',[
 ['01. 추천 관람 코스','<span class="light">아직 현장 확인 자료가 없습니다. 방문 전 확인해 안내합니다.</span>'],['02. 주차와 차량 하차','<span class="light">아직 현장 확인 자료가 없습니다. 방문 전 확인해 안내합니다.</span>'],
 ['03. 입구에서 전시실까지','상설전시관으로 가는 길에는 약 4° 경사로가 있습니다. 출입문 바로 앞에는 길이 3.2m, 경사 6°의 경사로가 있습니다. 인도에서 오는 길은 점자블록이 끊기는 구간이 있습니다.'],
 ['04. 장애인 화장실 · 어린이박물관 지하층',`화장실에 들어가려면 문을 두 번 지나야 해요.<br>휠체어 폭을 비교할 때는 <b>먼저 지나는 바깥문</b>을 기준으로 보세요.
 <div class="dimensions"><div><b class="ink">82 cm</b><p>바깥문 · 여닫이문</p></div><span aria-hidden="true">⟶</span><div><b>90 cm</b><p>안쪽 문 · 자동문</p></div></div>
 <p class="light">문 앞에서 휠체어를 돌릴 공간과 동행인이 함께 들어갈 자리는 별도 확인이 필요합니다.</p>`],
 ['05. 장애 유형별 관람 안내','<span class="light">아직 현장 확인 자료가 없습니다. 방문 전 확인해 안내합니다.</span>'],
 ['06. 관람 중 휴식 · 어두운 영상실','화면 움직임이나 어두운 환경이 불편하면 상설전시 관람을 선택할 수 있도록 미리 의논합니다. 중간 퇴장과 자막 제공 여부는 회차별로 문의해 주세요.'],
 ['07. 현장 사진과 확인 정보','<span class="light">현장 사진은 두리함께가 다시 방문한 뒤 올립니다. 아래 수치는 공공기관 조사자료입니다.</span>']]],
 ['타악 공연장','공연 전 확인할 사항',[['공연장 소리와 좌석',days[0][4]],['휠체어석과 동반인','휠체어석 옆의 동반석과 중간에 이용할 출구를 미리 확인합니다.']]],
 ['바나나 농장','체험 전 확인할 사항',[['체험대와 온실','온실 문턱과 통로 폭, 앉은 자리에서 손이 닿는 높이인지 확인합니다.'],['동물 먹이 주기','동물과 거리를 두고 지켜볼 수 있는 장소를 농장에 문의합니다.']]],
 ['수국 정원','산책 전 확인할 사항',[['산책로와 화장실','비포장 구간과 우회로, 가까운 장애인 화장실과 그늘에서 쉴 자리를 확인합니다.'],['비가 오면',guides[0].rain]]],
 ['허브 족욕장','체험 전 확인할 사항',[['휠체어에서 옮겨 앉을 때','좌석 높이와 손잡이, 바닥의 물기, 가족과 함께 기다릴 공간을 살펴봅니다.']]],
 ['돌 고양이 정원','관람 전 확인할 사항',[['짧은 산책로','경사 구간과 중간에 돌아나올 수 있는 길을 확인합니다. 귀가 항공편에 맞춰 출발 시간을 정합니다.']]]
]
const locations=()=>trip===0?placeData:guides[trip][10].map(([n,v])=>[n,'예약 전 확인할 사항',[['이동과 이용 안내',v]]])
function accordion(items){
 return items.map(([k,v],i)=>`${btn('question:'+i,k+drop,'nline '+(question===i?'active':''),`aria-controls="answer${i}" aria-expanded="${i===question}"`)}<div id="answer${i}" class="answer" ${i===question?'':'hidden'}>${v}</div>`).join('')
}
function accessPanel(){
 const all=locations(),[name,address,items]=all[place]
 return `<div class="midgrid"><div><h2>방문 장소</h2><div class="sidemenu">${all.map(([s],i)=>btn('place:'+i,s+(i===place?'　'+icon('right',16):''),i===place?'selected':'',`aria-pressed="${i===place}"`)).join('')}</div><select class="mobile" id="location" aria-label="장소 선택">${options(all.map(x=>x[0]),place)}</select></div>
 <div><h2 id="placeName" tabindex="-1">${name}</h2><div class="address light">${address}</div>${accordion(items)}
 <p class="source light">${trip===0&&place===0?'<a href="https://easyjeju.net/pages.php?folders=tour&no=1335&p=tourist" target="_blank" rel="noopener">제주관광약자접근성안내센터 이지제주</a>　·　2023년 3월 28일 조사<br>조사 이후 시설이 달라졌을 수 있습니다. 방문 전에 현재 상태를 확인해 주세요.':'방문 전 확인 필요　·　시설과 체험 조건은 날짜에 따라 달라질 수 있습니다.'}</p></div></div>`
}
function schedulePanel(){
 const data=trip===0?days.map((a,n)=>[['국립제주박물관과 타악 공연','바나나 농장 체험과 수국 축제, 허브 족욕','돌 고양이 정원 산책과 고기국수'][n],a[2].filter(x=>x[0]!=='숙박')]):guides[trip][9].map(([n,s,v])=>[n,[...s.split(' / ').map((a,j)=>[String(j+1).padStart(2,'0'),a]),['참고',v]]])
 const jumps={ '0-2':[0,'휠체어 이동 경로'],'0-3':[1,'공연장 소리와 좌석'],'1-1':[2,'농장 체험 안내'],'1-3':[3,'산책로 확인'],'1-4':[4,'족욕 좌석 안내'],'2-1':[5,'이동 안내']}
 return `<div class="flex top"><h2>제주에서 보내는 사흘</h2><div class="flex g2tools">${btn('easy','쉬운 글 일정표 보기','link')}${btn('print',icon('print',18)+' 일정표 인쇄','link')}</div></div><div class="route">${data.map(([name,rows],i)=>{
 const open=i===day
 return btn('day:'+i,`<span class="ordinal">${i+1}일차</span><span class="dayname">${name}</span>${drop}`,'date '+(open?'':'closed'),`aria-expanded="${open}" aria-controls="agenda${i}"`)+
 `<div class="schedule" id="agenda${i}" ${open?'':'hidden'}>${rows.map(([time,event],j)=>{
 const jump=!trip&&jumps[i+'-'+j]
 return `<span class="tim">${time}</span><div>${event}${jump?btn('jump:'+jump[0],jump[1]+icon('right',16),'infolink'):''}</div>`
 }).join('')}</div>`}).join('')}</div><p class="light source">항공편과 현장 상황에 따라 첫날과 마지막 날의 일정이 달라질 수 있습니다.</p>`
}
function stayPanel(){
 const d=guides[trip]
 return block(trip===0?'가족별 객실':'숙소',`<h3>${trip===0?'한 가족이 한 방에서 이틀을 보냅니다.':d[3]}</h3><p>객실별 인원과 필요한 침대 수를 알려 주세요.<br>휠체어를 사용하는 분은 욕실과 침대 옆 공간도 함께 확인합니다.</p>
 ${accordion([['욕실 문턱과 샤워 의자 확인하기','욕실 문 폭과 문턱 높이, 변기 옆 손잡이와 샤워 의자 제공 여부를 숙소에 문의합니다. 침대 옆에 휠체어를 둘 공간도 함께 확인합니다.']])}`)+
 block('차량 탑승',`<h3>휠체어에 앉은 채 이동하는 분이 계신가요?</h3><p>${trip===0?'전용 차량과 휠체어 탑승용 특장 승합차를 이용합니다.':'차량 구성　·　'+d[2]}<br>특장차가 필요하면 두 가지를 알려 주세요.</p>${infoSix([['탑승 인원','휠체어에서 차량 좌석으로 옮겨 앉지 않는 분의 수'],['휠체어 크기','발판과 바퀴를 포함한 전체 길이와 폭']])}`)+
 block('여행 동행 서비스',infoSix([['무장애여행 코디네이터','별도 상담'],['트래블헬퍼','선택 가능'],['보조기사','별도 상담'],['수어통역','별도 상담'],['화면해설','별도 상담'],['이동보조기기 대여','이용 가능 여부 확인 필요'],['휴대용 경사로','이용 가능 여부 확인 필요'],['목욕의자','이용 가능 여부 확인 필요']])+'<p class="light">추가 서비스의 금액은 회원 기초예산에서 안내합니다.</p>')+
 block('예약 전 확인','숙소명과 객실은 여행 인원 및 예약 상황에 따라 확정됩니다. 필요한 편의객실과 욕실 조건은 예약 전에 확인해 드립니다.<br>편의객실 수와 차량의 휠체어 고정 좌석 수는 예약 전에 확인합니다.')
}
function prepPanel(){
 const d=guides[trip]
 const entries=[['항공','출발 공항은 상담할 때 정합니다.'],['숙소와 차량',trip===0?'리조트 2박, 전용 차량과 특장 승합차 3일':d[3]+' / '+d[2]],['식사',trip===1?'아침 2회, 점심 2회, 저녁 2회':'아침 2회, 점심 3회, 저녁 2회'],['관람과 체험',trip===0?'박물관, 타악 공연, 농장 체험, 수국 정원, 허브 족욕, 테마 정원':short[trip]]]
 if(d[11])entries.push(['보험','여행자보험 포함'])
 const other=[['개인 경비','자유시간에 쓰는 비용과 개인 구매 비용']]
 if(!d[11])other.push(['여행자보험','기본 상품에는 포함되지 않으며 단체 가입은 상담 시 결정합니다.'])
 other.push(['트래블헬퍼','동행이 필요한 시간과 역할을 정한 후 추가 비용을 안내합니다.'])
 return block('포함 내역',infoSix(entries))+block('별도 준비와 상담',infoSix(other))+block('출발 준비',accordion([
 ['전동휠체어를 가져갈 때 무엇을 준비하나요?','충전기를 챙기고 배터리 종류와 규격을 알려 주세요.<br>이용할 항공편이 정해지면 항공사에 운송 조건을 확인합니다.'],
 trip===0?['공연 중 잠깐 쉬고 싶을 때는 어떻게 하나요?',days[0][4]]:[d[6],d[7]],
 [trip===0?'비가 오면 수국 정원 일정은 어떻게 바뀌나요?':'비가 오면 어떻게 되나요?',d.rain||'이동 경로와 대체 일정을 상담합니다.'],
 ['일정이 너무 바쁘지는 않나요?','가족과 참여자의 이동 속도에 맞춰 관람 시간과 휴식 시간을 조정할 수 있습니다.'],
 ['보조 인력이 필요한 경우 어떻게 하나요?','기관의 인솔자와 활동지원사, 두리함께의 동행 인력이 각각 어떤 역할을 맡을지 여행 전에 협의합니다.'],
 ['복용 중인 약은 어떻게 준비하나요?','여행 기간에 필요한 약은 평소 복용 방법에 맞춰 준비해 주세요. 복약 시간에 일정 조정이 필요하면 상담 시 알려 주세요.']]))
}
function details(){
 const d=guides[trip],t=trips[trip]
 return `<div class="six"><div class="wrap twoparts"><div role="img" aria-label="${trip===0?'제주의 수국길을 산책하는 가족':t[1]+' 제주 풍경'}" class="cover ${photos[trip]}"></div><div>
 <div class="label">${orgs[org][1]} ${trip===0?'가족여행':t[2]}　·　2박 3일</div>
 <h1 class="serif">${t[0].replace(', ', ',<br>')}</h1><p class="lead">${trip===0?'수국이 핀 정원을 거닐고 허브 족욕으로 쉬어 가요.<br>첫날 저녁은 숙소에서 가족과 함께 보냅니다.':d[4]}</p>
 <div class="facts"><span>대상</span>${d[1]}<span>숙소</span>${trip?' '+d[3]:'리조트 2박, 가정별 1실'}<span>이동</span>${trip?d[2]:'전용 차량과 휠체어 탑승용 특장 승합차'}</div>
 ${btn('estimate:'+trip,icon('heart',21,isSaved(trip))+(isSaved(trip)?'기초예산 받기':'찜하고 기초예산 받기'),'mainbutton')}<p class="light center">${member?'여행 조건을 입력해 주세요.':'예상 금액은 회원가입 후 로그인하면 확인할 수 있어요.'}</p></div></div>
 <div class="anchor"><div class="wrap chap"><div role="tablist" aria-label="상품 안내">${tabNames.map((n,i)=>btn('tab:'+i,n,i===tab?'focus':'',`id="tab${i}" role="tab" aria-controls="panel${i}" aria-selected="${i===tab}" tabindex="${i===tab?0:-1}"`)).join('')}</div>${btn('consult','맞춤여행 상담　'+icon('right',17),'ink')}</div></div>
 <div class="page">${tabNames.map((_,i)=>`<div id="panel${i}" role="tabpanel" aria-labelledby="tab${i}" tabindex="0" ${i===tab?'':'hidden'}>${i===tab?[schedulePanel,accessPanel,stayPanel,prepPanel][i]():''}</div>`).join('')}<div class="endlinks flex"><a class="link" href="#list">상품 목록</a>${btn('top','위로 ↑')}</div></div></div>`
}


// 가격 정보는 회원 전용 서버 응답에만 존재합니다.
async function api(action,data={}){
 const res=await fetch('/api/'+action,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),cache:'no-store'})
 const value=await res.json()
 if(res.status===401&&member){member=false;favs=new Set();header();draft=null}
 if(!res.ok)throw Error(value.error||'연결을 확인한 후 다시 시도해 주세요.')
 return value
}
async function favorite(i,keep=false){
 const id=trips[i][4],add=keep||!favs.has(id)
 if(member){const a=await api('favorite',{id,add});favs=new Set(a.saved)}
 else{if(add)favs.add(id);else favs.delete(id);save('saved',[...favs])}
 return add
}
function login(join=false){
 if(!apiOn){
 modal('로그인 없이 둘러보기',`<p>시험본이라 회원가입과 금액 조회는 아직 연결하지 않았습니다. 실제 운영 때 회원 서버와 연결합니다.</p>${pending!==null?btn('demo','금액 없이 견적 입력 화면 보기','button'):''}${btn('close','여행 계속 보기','outline')}`)
 return
 }
 modal(join?'회원가입':'기존 회원 로그인',`<form id="login"><p>이 PC에서 실행한 예시 서버의 전용 계정입니다. 실제 홈페이지 비밀번호는 입력하지 마세요.</p>
 <label>이메일<input name="email" type="email" required maxlength="180"></label>
 <label>비밀번호 (10자 이상)<input name="password" type="password" minlength="10" maxlength="128" autocomplete="${join?'new-password':'current-password'}" required></label>
 <input type="hidden" name="mode" value="${join?'join':'login'}"><p class="err" role="alert"></p>
 <button class="button">${join?'가입하고 계속하기':'로그인'}</button></form>${btn(join?'login':'join',join?'기존 회원 로그인':'회원가입','link')}`)
}
function estimate(i){
 pending=i;draft=null
 if(member)return quote()
 modal(trips[i][0],`<p>회원가입 후 여행 시기와 인원을 선택하면<br>우리 기관의 예상 여행비를 확인할 수 있어요.</p>${btn('join','회원가입하고 기초예산 받기','button')}${btn('login','이미 회원이라면 로그인','link')}${!apiOn?btn('demo','금액 없이 입력 화면 미리보기','text'):''}`,`<b class="ink">${icon('heart',18,true)}　찜한 여행 ${favs.size}개</b>`)
}
const today=()=>new Date(Date.now()+32400000).toISOString().slice(0,10)
function quote(){
 const d=draft||{},label=(key,n,def,min=0)=>`<label>${n}<input type="number" min="${min}" max="9999" step="1" required name="${key}" value="${html(d[key]??def)}"></label>`
 modal('여행 조건 입력',`<p>${trips[pending][0]}</p><form id="quote">
 <label>출발 공항<select name="airport">${['김포','김해','청주','대구','광주','여수','사천','기타','미정'].map(n=>`<option ${n===d.airport?'selected':''}>${n}</option>`).join('')}</select></label>
 <label>여행 시기<select name="when" id="when">${['날짜 지정','봄','여름','가을','겨울','미정'].map(n=>`<option ${n===d.when?'selected':''}>${n}</option>`).join('')}</select></label>
 <label>출발일<input name="date" type="date" min="${today()}" value="${html(d.date)}"></label>
 <div class="duo">${label('total','총인원 (인솔자 포함)','',1)}${pending===0?label('families','가족 수','',1):''}${label('wheel','휠체어 이용 인원',0)}${label('ride','휠체어에 앉아 탑승',0)}</div>
 <p class="err" role="alert"></p><button class="button">${member?'기초예산 확인':'금액 없이 조건 확인'}</button></form>`)
 toggleFields()
}
function toggleFields(){
 const f=$('#quote');if(!f)return
 for(const [k,hide] of [['ride',!Number(f.elements.wheel.value)],['date',f.elements.when.value!=='날짜 지정']]){
 const input=f.elements[k];input.required=!hide;input.parentNode.hidden=hide;input.disabled=hide
 if(hide)input.value=k==='ride'?'0':''
 }
}
function condition(){
 if(!draft)return ''
 const a=draft
 return `${html(a.airport)} 출발 · ${html(a.date||a.when)} · 총 ${a.total}명${a.families?' · '+a.families+'가정':''}<br>휠체어 이용 ${a.wheel}명 · 휠체어에 앉아 탑승 ${a.ride}명`
}
function result(r){
 modal('기초예산',`<h3>${trips[pending][0]}</h3><p>${condition()}</p>
 ${member&&r.totalWon?`<h3 class="ink">총 예상 금액 ${Number(r.totalWon).toLocaleString('ko-KR')}원</h3><p>산정 기준일 ${html(r.asOf)} · 확정 예약 전 예상 금액입니다.</p>`:`<p>${member?'이 조건은 담당자 확인이 필요합니다.':'미리보기에서는 금액을 제공하지 않습니다.'}</p>`}
 <details><summary>포함·별도 내역</summary><p>${guides[pending][3]} · ${guides[pending][2]}<br>여행자보험 ${guides[pending][11]?'포함':'별도 협의'} · 개인 경비 별도</p></details>${btn('edit','조건 수정','outline')}${btn('inquire','맞춤여행 상담','button')}`)
}
function consult(withQuote=false){
 const desc=withQuote?trips[pending][0]+'<br>'+condition():page==='detail'?trips[trip][0]:orgs[org][1]+' · '+regions[region]+' · '+seasons[season]
 modal('맞춤여행 상담',`<p>${desc}</p><label>가장 중요한 요청사항<textarea rows="3" placeholder="필요한 이동 방법이나 쉬는 시간을 알려 주세요."></textarea></label>
 <p>아래 버튼으로 상담 내용을 복사한 다음 두리함께에 전달해 주세요. 자동으로 전송되지 않습니다.</p>
 ${btn('copy','상담 내용 복사','button')}<a class="outline" href="tel:0647420078">전화 상담　064-742-0078</a><p role="status" id="copied"></p>`)
}
document.addEventListener('submit',async e=>{
 e.preventDefault()
 const f=e.target,send=f.querySelector('button'),a=Object.fromEntries(new FormData(f))
 if(send.disabled)return
 send.disabled=true
 try{
 if(f.id==='login'){
 const r=await api(a.mode,{...a,saved:[...favs]})
 member=true;favs=new Set(r.saved);save('saved',[]);render()
 if(pending!==null)quote();else popup.close()
 }else if(f.id==='quote'){
 for(const k of ['total','families','wheel','ride'])a[k]=Number(a[k]||0)
 for(const [k,max] of [['families','total'],['wheel','total'],['ride','wheel']]){
 if(a[k]>a[max]){f.elements[k].focus();throw Error(`${f.elements[k].parentNode.textContent} 항목은 ${a[max]} 이하여야 합니다.`)}
 }
 if(!String(a.airport||'').trim())throw Error('출발 공항 또는 미정을 입력해 주세요.')
 draft={...a,id:trips[pending][4]}
 const r=member?await api('estimate',draft):{}
 if(popup.open&&f.isConnected)result(r)
 }
 }catch(err){f.querySelector('.err').textContent=err.message}
 finally{send.disabled=false}
})
window.addEventListener('pageshow',e=>{if(e.persisted&&member)location.reload()})
document.addEventListener('input',e=>{if(['when','wheel'].includes(e.target.name))toggleFields()})
// 탐색 이력 및 화면 복원
function render(){
 header()
 main.innerHTML=page==='detail'?details():page==='home'?home():list(page==='saved')
 document.title=(page==='detail'?trips[trip][0]:page==='home'?'무장애여행':page==='saved'?'찜한 여행':'여행 찾기')+' | 무장애여행'
}
function remember(focus=''){
 history.replaceState({org,region,season,sort,slide,trip,tab,place,day,question,y:scrollY,focus},'')
}
function route(){
 if(popup.open)popup.close()
 const hash=location.hash.slice(1),index=trips.findIndex(t=>'trip-'+t[4]===hash)
 page=index>=0?'detail':['saved','list'].includes(hash)?hash:'home'
 const h=history.state
 if(h&&typeof h.org==='number')({org,region,season,sort,slide,trip,tab,place,day,question}=h)
 else {day=tab=place=question=0;trip=Math.max(0,index)}
 if(index>=0&&!orgs[org][9].includes(index))org=orgs.findIndex(o=>o[9].includes(index))
 pending=null;draft=null;render()
 scrollTo(0,h?.y||0)
 const target=h?.focus&&/^jump:\d+$/.test(h.focus)?document.querySelector('[data-act="'+h.focus+'"]'):main
 target?.focus({preventScroll:true})
}
function go(hash){remember();history.pushState(null,'',hash);route()}
window.addEventListener('popstate',route)
history.scrollRestoration='manual'
function panel(n,j=0){
 tab=n;place=j;question=n===2?-1:(n===1&&trip===0&&j===0?2:0);render()
 $('#tab'+n).focus({preventScroll:true});$('.anchor').scrollIntoView()
}
document.addEventListener('change',e=>{
 const el=e.target,i=Number(el.value)
 if(el.id==='sort'){sort=i;render();$('#sort').focus()}
 if(el.id==='location'){place=i;question=0;render();$('#placeName').focus()}
 switch(el.dataset.field){
 case '0':region=i;break
 case '1':org=i;slide=0;if(!popup.open){render();$('[data-field="1"]').focus({preventScroll:true})}break
 case '2':season=i;break
 }
})
document.addEventListener('keydown',e=>{
 if(e.target.role==='tab'&&['ArrowLeft','ArrowRight','ArrowDown','ArrowUp','Home','End'].includes(e.key)){
 e.preventDefault();panel(e.key==='Home'?0:e.key==='End'?3:(tab+(['ArrowRight','ArrowDown'].includes(e.key)?1:3))%4)
 }
})
document.addEventListener('click',async e=>{
 const a=e.target.closest('a[href^="#"]')
 if(a&&!e.ctrlKey&&!e.metaKey){
 e.preventDefault()
 if(a.hash==='#main'){main.focus();return}
 go(a.hash);return
 }
 const b=e.target.closest('[data-act]');if(!b||b.disabled)return
 const [op,arg]=b.dataset.act.split(':'),i=Number(arg)
 const redraw=()=>{render();document.querySelector('[data-act="'+b.dataset.act+'"]')?.focus({preventScroll:true})}
 try{
 switch(op){
 case 'menu':modal('전체 메뉴',`<div class="drawer">${$('.gnav').innerHTML+$('.nav').innerHTML+$('.tools').innerHTML}</div>`);break
 case 'close':popup.close();break
 case 'org':org=i;slide=region=season=0;go('#home');break
 case 'prev':case 'next':slide=(slide+(op==='next'?1:2))%3;redraw();break
 case 'search':go('#list');break
 case 'season':season=i;redraw();break
 case 'reset':region=season=sort=0;render();break
 case 'filters':modal('여행 조건 다시 선택',settings());break
 case 'zoom':zoom=(zoom+1)%3;save('size',zoom);if(popup.open)popup.close();redraw();break
 case 'dark':dark=!dark;save('contrast',dark);if(popup.open)popup.close();redraw();break
 case 'gallery':modal('포토갤러리','<p>두리함께 여행 현장 사진입니다.</p>'+imageFiles.map((x,i)=>`<img alt="${html(trips[i][0])} 현장 사진" src="${x}">`).join(''));break
 case 'help':modal('고객센터','<p>두리함께 여행 상담</p><a href="tel:0647420078" class="button">064-742-0078</a>'+btn('consult','맞춤여행 상담','outline'));break
 case 'prep':modal(b.textContent,`<p>${['휠체어에서 옮겨 앉지 않는 분의 수, 휠체어의 길이와 폭을 알려 주세요.','가족 수와 침대 구성, 욕실 문턱과 손잡이를 숙소 배정 전에 확인합니다.','상품 상세의 여행 일정에서 쉬운 글 일정표를 열어 보세요.','필요한 동행 시간과 역할을 미리 상의해 주세요. 추가 비용이 발생할 수 있습니다.','휠체어, 휴대용 경사로, 목욕의자처럼 필요한 보조기기와 사용할 날짜를 알려 주세요. 대여 가능 여부를 확인해 안내합니다.'][i]}</p>`+btn('consult','맞춤여행 상담','outline'));break
 case 'fav':b.disabled=true;notice(await favorite(i)?'찜한 여행에 담았습니다.':'찜을 해제했습니다.');redraw();break
 case 'tab':panel(i);break
 case 'place':place=i;question=trip===0&&i===0?2:0;render();$('#placeName').focus();break
 case 'jump':remember(b.dataset.act);history.pushState(null,'',location.href);panel(1,i);remember();break
 case 'day':day=day===i?-1:i;redraw();document.querySelector('[data-act="day:'+i+'"]').scrollIntoView({block:'nearest'});break
 case 'question':question=question===i?-1:i;redraw();break
 case 'print':document.body.classList.toggle('printeasy',popup.open);window.print();break
 case 'top':scrollTo(0,0);main.focus({preventScroll:true});break
 case 'easy':modal('쉬운 글 일정표',(trip===0?['비행기를 타고 제주에 도착해요.<br>자동차를 타고 이동해요.<br>박물관에서 제주의 이야기를 만나요.<br>북소리가 나는 공연을 봐요.<br>숙소에서 저녁을 먹고 쉬어요.','농장에서 바나나를 따요.<br>동물에게 먹이를 줘요.<br>예쁜 수국을 보러 가요.<br>따뜻한 물에 발을 담가요.','가방을 챙겨요.<br>정원에서 돌 고양이를 찾아요.<br>고기국수를 먹어요.<br>비행기를 타고 집으로 돌아가요.']:guides[trip][9].map(r=>r[1].split(' / ').join('<br>'))).map((s,i)=>`<h3>${['첫째','둘째','셋째','넷째'][i]} 날</h3><p>${s}</p>`).join('')+btn('print',icon('print',18)+' 쉬운 글 일정표 인쇄','button'));document.querySelector('dialog').classList.add('easyread');break
 case 'estimate':
  b.disabled=true
  await favorite(i,true)
  header()
  b.disabled=false
  if(page==='detail')b.innerHTML=icon('heart',21,true)+'기초예산 받기'
  b.focus({preventScroll:true})
  estimate(i)
  break
 case 'account':pending=null;login();break
 case 'join':case 'login':login(op==='join');break
 case 'logout':await api('logout');member=false;pending=draft=null;favs=new Set();popup.close();render();break
 case 'demo':case 'edit':quote();break
 case 'consult':case 'inquire':consult(op==='inquire');break
 case 'copy':{
 const value=$('#inside p').innerText+'\n'+$('textarea').value
 try{await navigator.clipboard.writeText(value);$('#copied').textContent='복사했습니다.'}
 catch{$('textarea').value=value;$('textarea').select();$('#copied').textContent='선택된 내용을 복사해 주세요.'}
 break}
 }
 }catch(err){notice(err.message)}finally{b.disabled=false}
})
route()
if(location.protocol.startsWith('http')&&!document.documentElement.hasAttribute('data-offline'))api('session').then(r=>{
 apiOn=r.app==='bftour';if(r.member){member=true;favs=new Set(r.saved);render()}
}).catch(()=>{})

