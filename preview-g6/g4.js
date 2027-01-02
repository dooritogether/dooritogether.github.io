// preview-g4: 실제 GPT 게시 사이트(크롬 실측 1-2)와 같은 구성. g3.js 위에 덮어 씀.
// 원칙: 사진 위에 글·상자를 겹치지 않음. PC는 글 왼쪽·사진 오른쪽, 휴대폰은 사진 위·글 아래.
allOrg=true
let g4type=0,g4page=''
const g4types=['모든 여행','가족여행','휠체어 여행','기관·단체']
const g4seasons=['모든 계절','봄','여름','가을','겨울']
const gkey=i=>guides[i][0]
const turl=i=>'#'+gkey(i)
const tabSuf=['','-access','-stay','-include','-prep']
const carLine=i=>{const v=guides[i][2];return (hasLift(v)?v:v.replace(/과 .*$/,'').replace(/ 3일$/,' 3일'))+'　·　'+guides[i][3].replace(/ 2박/,'')}
function header(){
 document.documentElement.style.fontSize=['100%','115%','130%'][zoom]
 document.body.classList.toggle('contrast',!!dark);document.body.classList.toggle('large',!!zoom)
 const cur=p=>g4page===p?' aria-current="page" class="on"':''
 $('.gnav').innerHTML=`<a href="#trips"${cur('trips')}>여행상품</a><a href="#groups"${cur('groups')||cur('org')}>기관별 여행</a><a href="#guidebook"${cur('guidebook')}>무장애 여행안내</a>${btn('consult','맞춤여행 상담')}`
 $('.tools').innerHTML=`<a href="#saved" class="g3fav">${heart} 찜한 여행 <b>${favs.size}</b></a><span class="g3sep" aria-hidden="true"></span>${btn('zoom',['가+ 글자 크기','가++ 더 크게','가 기본 크기'][zoom])}${btn('dark',dark?'기본 색상':'고대비','',`aria-pressed="${dark}"`)}`
 const sel=k=>(g4page==='org'&&org===k)
 $('.nav').innerHTML=`<a href="#groups" class="${g4page!=='org'?'sel':''}">기관별 전체</a>`+orgs.map((o,k)=>`<a href="#org-${o[0]}" class="${sel(k)?'sel':''}"${sel(k)?' aria-current="true"':''}>${orgTabs[k]}</a>`).join('')
}
function settings(){
 const ic=['place','people','date']
 return `<div class="criteria g3crit">${[['여행지',regions,region],['여행 유형',g4types,g4type],['여행 시기',g4seasons,season>4?0:season]].map(([name,arr,v],i)=>`<label class="field"><small>${icon(ic[i],18)} ${name}</small><div class="line"><select aria-label="${name}" data-g4f="${i}">${options(arr,v)}</select>${drop}</div></label>`).join('')}${btn('g4find',icon('search')+' 여행 찾기','button')}</div>`
}
function card(i){
 const [name,s]=trips[i]
 return `<article class="item"><div class="pic ${photos[i]}"><a href="${turl(i)}" aria-label="${html(name)} 상세 보기"></a>${btn('fav:'+i,icon('heart',22,isSaved(i)),isSaved(i)?'ink':'',`aria-label="${html(name)} 찜" aria-pressed="${isSaved(i)}"`)}</div>
 <div class="caption">${s} 제주　·　2박 3일</div><h3><a href="${turl(i)}">${name}</a></h3><p>${carLine(i)}</p>${page==='saved'?btn('estimate:'+i,'기초예산 만들기','outline'):''}</article>`
}
const band=()=>`<section class="g4band"><div class="wrap"><div><div class="g3ey">기관별 여행</div><h2>우리 기관은 어디부터 준비하면 좋을까요?</h2><p>가족의 휴식부터 회의장 접근까지, 아홉 가지 기관별 여행을 살펴보세요.</p></div><a class="outline" href="#groups">기관별 여행 찾기</a></div></section>`
const ids=()=>trips.map((_,k)=>k).filter(k=>(!season||season>4||trips[k][1]===g4seasons[season])&&(!g4type||trips[k][2]===g4types[g4type]))
const rec=()=>{const l=ids();return `<section class="wrap g3rec"><div class="flex"><h2>계절별 추천 여행 · 제주 <small>${l.length}개</small></h2><a class="link" href="#groups">기관별로 보기</a></div>
 ${l.length?`<div class="cards">${l.map(card).join('')}</div>`:`<div class="g4empty"><p>조건에 맞는 여행이 아직 없습니다. 조건을 바꾸거나 맞춤여행 상담으로 문의해 주세요.</p>${btn('g4reset','조건 지우기','outline')}${btn('consult','맞춤여행 상담','button')}</div>`}</section>`}
const slides=[{ph:'g1',t:'trip',ey:'제주에서 시작하는 무장애여행',h:'갈 수 있는 여행에서,<br>가고 싶은 여행으로.',p:'공항 도착부터 숙소의 욕실까지,<br>여행에 필요한 조건을 함께 살핍니다.',go:0,lk:'6월 수국 여행 보기'},
 {ph:'g0',ey:'장애인부모회　/　제주 2박 3일',h:'치유와 휴식,<br>수국 축제 속 6월 제주',p:'가족마다 한 방, 모두가 쉬는 사흘.<br>수국과 족욕을 즐기고, 저녁에는 가족끼리 쉬어요.',go:0,lk:'여름 여행 보기'}]
function home(){
 const s=slides[slide%2]
 return `<section class="g4hero" aria-label="추천 여행"><div class="g4ht"><div class="g3ey">${s.ey}</div>
 <h1 class="serif"><a href="${turl(s.go)}">${s.h}</a></h1><p>${s.p}</p>
 <div class="g3ctl">${btn('prev',icon('left'),'g3round','aria-label="이전"')}<span>0${slide%2+1}　/　02</span>${btn('next',icon('right'),'g3round','aria-label="다음"')}<a class="link" href="${turl(s.go)}">${s.lk}</a></div></div>
 <a class="g4hp ${s.ph}" href="${turl(s.go)}" aria-label="${html(trips[s.go][0])} 상세 보기"></a></section>
 <div class="wrap g3sbox">${settings()}</div>${rec()}${band()}`
}
function g4trips(){return `<div class="wrap g4ent"><h1>여행상품</h1><p>여행지와 시기를 골라 우리 일행에게 맞는 일정을 찾아보세요.</p><div class="g3sbox">${settings()}</div></div>${rec()}${band()}`}
function g4groups(){return `<section class="wrap g4ent"><div class="g3ey">기관별 여행</div><h1>어느 기관과 함께 떠나세요?</h1><p>기관을 선택하면 준비할 일과 추천 여행을 함께 볼 수 있습니다.</p>
 <div class="g4orgs">${orgs.map(o=>`<a href="#org-${o[0]}"><b>${o[1]}</b><span>${[o[3],o[5],o[7]].join(' · ')}</span>${icon('right',18)}</a>`).join('')}</div></section>`}
const gbook=[['국립제주박물관','휠체어와 화장실 문 폭 비교',0,0],['섭지코지','진입 방향에 따라 달라지는 경사',1,0],['붉은오름 자연휴양림','주차장에서 숲까지의 단차와 바닥',3,1],['카멜리아힐','야생화길과 매표소 화장실',4,0],['산방산 유람선','승선 전에 확인할 조건',2,1],['참여형 타악 공연','큰 소리와 중간 퇴장',5,0]]
function g4guide(){return `<section class="wrap g4ent"><div class="g3ey">무장애 여행안내</div><h1>장소별 이동과 관람 안내</h1><p>이용하려는 장소를 선택해 경사와 문 폭, 쉬어 갈 방법을 확인하세요.</p>
 <div class="g4orgs">${gbook.map(([n,s,t,j])=>`<a href="#${gkey(t)}-access" data-g4p="${j}"><b>${n}</b><span>${s}</span>${icon('right',18)}</a>`).join('')}</div></section>`}
function g4org(){const o=orgs[org],l=o[9],k=l[0]
 return `<div class="wrap g4path"><span><a href="#groups">기관별 여행</a>　/　${o[1]}</span><a class="link" href="#groups">기관 바꾸기</a></div>
 <section class="wrap g4inst"><div class="g4ip ${photos[k]}" role="img" aria-label="${html(o[1])} 여행 사진"></div><div><div class="g3ey">${o[1]}</div><h1 class="serif">${o[2]}</h1><a class="link" href="${turl(k)}">추천 일정 보기</a></div></section>
 <section class="wrap g4prep"><div><h2>함께 준비할 일</h2><dl class="g3mv">${[3,5,7].map(j=>`<div><dt>${o[j]}</dt><dd>${o[j+1]}</dd></div>`).join('')}</dl></div>
 <aside><h3>우리 기관의 일정이 필요하세요?</h3><p>출발지와 인원, 가장 중요한 요청 한 가지를 먼저 알려 주세요.</p>${btn('consult','맞춤여행 상담','outline')}</aside></section>
 <section class="wrap g3rec"><h2>${o[1]} 추천 여행</h2><div class="cards">${l.map(card).join('')}</div></section>`}
// ---------- 상세
function stayPanel(){const d=guides[trip],lift=hasLift(d[2])||trip===0
 const rows=[['방 배정',trip===0?'가족과 한 방을 쓰고, 사람이 많이 오가는 곳을 피한 객실을 요청합니다. 실제 배정은 숙소와 협의합니다.':'객실별 인원과 필요한 침대 수를 먼저 정합니다. 실제 배정은 숙소와 협의합니다.'],
  ['욕실','객실 구성만으로 휠체어 접근이 보장되지는 않습니다. 숙소가 정해지면 욕실 문 폭, 샤워실 문턱, 변기 옆 손잡이를 확인해야 합니다.'],
  ['차량',lift?(trip===0?'전용 차량과 휠체어 탑승 특장 승합차':d[2])+'로 이동합니다. 휠체어에 앉아 이동할 분과 옮겨 앉을 분의 인원을 나누어 알려 주세요.':'전용 차량으로 이동합니다. 휠체어 탑승이 필요하면 상담할 때 알려 주세요.'],
  ['동행','관광 가이드와 무장애여행 코디네이터는 선택 사항입니다. 인솔자와 현장 담당자의 역할은 출발 전 함께 조율합니다.']]
 return `<h2>${trip===0?'가족마다 한 객실에서 이틀':d[3]}</h2><p class="g3lead">${trip===0?'리조트에서 가정별로 객실을 한 실씩 사용합니다. 첫날 저녁은 숙소 뷔페로 준비해 공연이 끝난 뒤 식당으로 다시 이동하지 않아도 됩니다.':d[5]}</p>
 <dl class="g3mv">${rows.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl><p class="light">숙소명과 객실별 치수, 차량별 휠체어 고정 가능 대수는 아직 확정 전입니다.</p>`}
function g3inc(){const d=guides[trip]
 const a=[['항공','출발 공항은 상담에서 결정합니다.'],['숙박 · 이동',(trip===0?'리조트 · 가정별 1실':d[3])+' / '+(hasLift(d[2])||trip===0?(trip===0?'전용 차량과 특장 승합차':d[2]):'전용 차량')],['식사',trip===1?'아침 2회, 점심 2회, 저녁 2회':'아침 2회, 점심 3회, 저녁 2회'],['관광 · 체험',trip===0?'박물관, 타악 공연, 농장, 수국 정원, 족욕, 테마 정원':short[trip]]]
 const b=[['개인 경비','개별 구매와 자유시간에 쓰는 비용'],['추가 동행','필요한 인력과 역할을 상담 후 결정합니다.'],['보험',d[11]?'여행자보험이 포함됩니다.':'여행자보험은 기본 구성에서 제외됩니다. 단체 가입은 상담 때 협의할 수 있습니다.']]
 const dl=r=>`<dl class="g3mv">${r.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`
 return `<h2>여행에 포함된 항목</h2>${dl(a)}<h2 class="g3h2b">별도로 준비할 항목</h2>${dl(b)}`}
const _sched=g3sched
g3sched=function(){return _sched()+(trip===0?`<div class="g4fam"><div class="g3ey">가족과 함께 준비하는 일</div><h3>내일은 어디에 가고, 언제 쉴까요?</h3><p>가족에게 하루 순서를 사진으로 미리 안내하고, 일정이 달라지면 다음 장소로 이동하기 전에 알려 드립니다. 식사 때는 조용한 자리와 익숙한 대체 메뉴를 미리 확인합니다.</p><div class="g3lnk2">${btn('easy','쉬운 일정표 보기','link')}${btn('tab:1','장소별 이동 안내','link')}</div></div>`:'')}
const _details=details
details=function(){const h=_details()
 return h.replace(/<div class="g3dph[^>]*><\/div>\s*<div class="wrap g3dh">([\s\S]*?)<\/div>\s*<div class="wrap g3bar">/,(m,inner)=>`<section class="g4dtop"><div class="g4dt">${inner}</div><div class="g4dp ${photos[trip]}" role="img" aria-label="${html(trips[trip][0])} 현장 사진"></div></section><div class="wrap g3bar">`)
  .replace(/<a href="#list" data-g3="org">여행 목록<\/a>/,'<a href="#trips">여행 목록</a>')
  .replace(/(<\/div>\s*<aside class="g3side")/,`<div class="g4foot">${btn('tab:4','자주 묻는 질문과 출발 준비','link')}${btn('g3check','출발 전 확인 목록','link')}</div>$1`)}
function panel(n,j=0){
 tab=n;place=j;question=n===4?0:-1;render()
 history.replaceState(history.state,'','#'+gkey(trip)+tabSuf[n])
 const t=$('#tab'+n);t&&t.focus({preventScroll:true});$('.g3tabs')?.scrollIntoView({block:'start'})
 if(n===1&&j>=0){const p=$('#g3p'+j);if(p&&j>0)p.scrollIntoView({block:'center'})}
}
render=function(){
 header()
 main.innerHTML=page==='detail'?details():page==='saved'?list(true):g4page==='trips'?g4trips():g4page==='groups'?g4groups():g4page==='guidebook'?g4guide():g4page==='org'?g4org():home()
 document.body.classList.toggle('g3detail',page==='detail')
 document.title=(page==='detail'?trips[trip][0]:{trips:'여행상품',groups:'기관별 여행',guidebook:'무장애 여행안내',org:orgs[org][1]}[g4page]||(page==='saved'?'찜한 여행':'무장애여행'))+' | 무장애여행'
}
let g4place=-1
route=function(){
 if(popup.open)popup.close()
 const hash=location.hash.slice(1),m=hash.match(/^([a-z]+)(-access|-stay|-include|-prep)?$/)
 let ti=trips.findIndex(t=>'trip-'+t[4]===hash),sub=0
 if(ti<0&&m){const g=guides.findIndex(d=>d[0]===m[1]);if(g>=0){ti=g;sub=tabSuf.indexOf(m[2]||'')}}
 const om=hash.match(/^org-(\w+)$/),oi=om?orgs.findIndex(o=>o[0]===om[1]):-1
 g4page=ti>=0?'':oi>=0?'org':['trips','groups','guidebook'].includes(hash)?hash:hash==='list'?'trips':''
 page=ti>=0?'detail':hash==='saved'?'saved':g4page?'list':'home'
 const h=history.state
 if(h&&typeof h.org==='number')({org,region,season,sort,slide,trip,tab,place,day,question}=h)
 else{day=-1;tab=sub;place=g4place>=0?g4place:0;question=sub===4?0:-1;trip=Math.max(0,ti)}
 g4place=-1
 if(oi>=0)org=oi
 pending=null;draft=null;render()
 scrollTo(0,h?.y||0)
 if(!h&&ti>=0&&sub===1&&place>0)$('#g3p'+place)?.scrollIntoView({block:'center'})
 main.focus({preventScroll:true})
}
go=function(hash){remember();history.pushState(null,'',hash);route()}
document.addEventListener('change',e=>{const f=e.target.dataset&&e.target.dataset.g4f;if(f===undefined)return
 e.stopImmediatePropagation();const v=Number(e.target.value)
 if(f==='0')region=v;else if(f==='1')g4type=v;else season=v},true)
document.addEventListener('click',e=>{
 const p=e.target.closest('[data-g4p]');if(p){g4place=Number(p.dataset.g4p);return}
 const b=e.target.closest('[data-act]');if(!b)return
 const [op,arg]=b.dataset.act.split(':'),i=Number(arg)
 const stop=()=>{e.stopImmediatePropagation();e.preventDefault()}
 switch(op){
  case 'g4find':stop();if(popup.open)popup.close();go('#trips');setTimeout(()=>$('.g3rec h2')?.scrollIntoView({block:'start'}),0);break
  case 'g4reset':stop();g4type=0;season=0;region=0;render();break
  case 'prev':case 'next':if(page==='home'){stop();slide=(slide+(op==='next'?1:3))%2;render();$('[data-act="'+op+'"]')?.focus({preventScroll:true})}break
  case 'tab':if(page==='detail'){stop();panel(i)}break
  case 'g3jump':stop();remember();history.pushState(null,'',location.href);panel(1,i);remember();break
 }
},true)
window.addEventListener('popstate',()=>route())
route()
