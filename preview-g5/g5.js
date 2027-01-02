// preview-g5: 메인 대표 배너·찾기 영역만 대표님 1-2 지시서 수치대로(폭 전체 사진 위 흰 글, 찾기 상자 30px 겹침). 다른 화면은 G4 그대로.
const g5ph=['hallim-canola-path.jpg','ojo-port-bridge.jpg']
function home(){
 const s=slides[slide%2],k=slide%2
 return `<section class="g5hero" aria-label="추천 여행"><img class="g5img g5i${k}" src="../img/${g5ph[k]}" alt=""><div class="g5grad" aria-hidden="true"></div>
 <div class="g5in"><div class="g5ey">${s.ey}</div><h1 class="g5h1">${s.h}</h1><p>${s.p}</p>
 <div class="g5ctl">${btn('prev',icon('left'),'g5round','aria-label="이전"')}<span>0${k+1}　/　02</span>${btn('next',icon('right'),'g5round','aria-label="다음"')}<a href="${turl(s.go)}">${s.lk}</a></div></div></section>
 <div class="g5find">${settings()}</div>${rec()}${band()}`
}

// ---------- 상세 다섯째 탭: 출발 준비(공통) → 식사. 대표님 1-2 "출발준비는 공통사항이라 식사가 들어가야 하는게 맞지 않는지"
// 자료 = 실사이트 공개 상품(같은 id)의 포함 내역 식사 횟수·일정 식사 줄·상품 글 속 식사 문장. 없는 정보는 만들지 않음.
const g5meal=[{"cnt": "조식 2회 · 중식 3회 · 석식 2회", "days": [{"조식": "", "중식": "소불고기 전골", "석식": "리조트 뷔페"}, {"조식": "뷔페", "중식": "뼈 없는 갈치조림", "석식": "흑돼지 두루치기"}, {"조식": "포함", "중식": "고기국수", "석식": ""}], "svc": []}, {"cnt": "조식 2회 · 중식 2회 · 석식 2회", "days": [{"조식": "", "중식": "", "석식": "흑돼지구이"}, {"조식": "호텔", "중식": "전복돌솥밥", "석식": "고사리 돼지두루치기"}, {"조식": "포함", "중식": "고등어 묵은지 조림", "석식": ""}], "svc": []}, {"cnt": "조식 2회 · 중식 3회 · 석식 2회", "days": [{"조식": "", "중식": "항아리 돼지고기 삼겹살 · 백반정식", "석식": "백반정식"}, {"조식": "리조트", "중식": "뼈 없는 갈치조림", "석식": "흑돼지구이"}, {"조식": "포함", "중식": "전복돌솥밥", "석식": ""}], "svc": ["갈치조림은 뼈 없는 메뉴로 골랐습니다."]}, {"cnt": "조식 2회 · 중식 3회 · 석식 2회", "days": [{"조식": "", "중식": "포함", "석식": "포함"}, {"조식": "포함", "중식": "포함", "석식": "포함"}, {"조식": "포함", "중식": "포함", "석식": ""}], "svc": []}, {"cnt": "조식 2회 · 중식 3회 · 석식 2회", "days": [{"조식": "", "중식": "소불고기 전골", "석식": "해물 한상(회 · 조림)"}, {"조식": "호텔", "중식": "고등어쌈밥", "석식": "흑돼지구이"}, {"조식": "호텔", "중식": "갈치조림", "석식": ""}], "svc": []}, {"cnt": "조식 2회 · 중식 3회 · 석식 2회", "days": [{"조식": "", "중식": "소불고기 전골", "석식": "흑돼지 오겹살"}, {"조식": "뷔페", "중식": "갈치 요리", "석식": "전복돌솥밥"}, {"조식": "포함", "중식": "고기국수와 수육", "석식": ""}], "svc": []}, {"cnt": "조식 2회 · 중식 3회 · 석식 2회", "days": [{"조식": "", "중식": "고기국수 · 돼지고기 수육", "석식": "갈치조림"}, {"조식": "뷔페", "중식": "가정식 백반", "석식": "흑돼지 오겹살"}, {"조식": "뷔페", "중식": "돌솥밥 · 고등어 묵은지 조림", "석식": ""}], "svc": []}, {"cnt": "조식 2회 · 중식 3회 · 석식 2회", "days": [{"조식": "", "중식": "소고기 전골", "석식": "흑돼지구이(뒷다리)"}, {"조식": "간단 뷔페", "중식": "순살 고등어조림", "석식": "전복돌솥밥 또는 전복죽(택1)"}, {"조식": "호텔", "중식": "토종닭 샤브샤브 코스", "석식": ""}], "svc": ["흑돼지는 미리 초벌구이를 해 두어 기다림을 줄입니다."]}]
g3tabs[4]='식사';tabSuf[4]='-meal'
function g3prep(){const m=g5meal[trip];if(!m)return '<h2>식사</h2><p>식사 자료가 아직 등록 전입니다.</p>'
 const cell=v=>v?v:'<span class="light">—</span>'
 return `<h2>식사</h2><p class="g5cnt">${m.cnt}</p>
 <table class="g5mt"><thead><tr><th scope="col">일차</th><th scope="col">아침</th><th scope="col">점심</th><th scope="col">저녁</th></tr></thead><tbody>${m.days.map((d,k)=>`<tr><th scope="row">${k+1}일차</th><td>${cell(d['조식'])}</td><td>${cell(d['중식'])}</td><td>${cell(d['석식'])}</td></tr>`).join('')}</tbody></table>
 <p class="light">'포함'은 식사는 들어 있고 메뉴가 아직 정해지지 않았다는 뜻입니다. 항공편 시간에 따라 첫날·마지막 날 식사가 달라질 수 있습니다.</p>
 <h2 class="g3h2b">식사 관련 서비스</h2>${m.svc.length?`<ul class="g5svc">${m.svc.map(s=>`<li>${s}</li>`).join('')}</ul>`:'<p>이 상품에 따로 적힌 식사 서비스는 아직 없습니다.</p>'}
 <dl class="g3mv"><div><dt>식당 정보</dt><dd>식당 이름, 입식 좌석, 휠체어 진입, 장애인 화장실은 아직 등록 전입니다. 확정되면 이곳에 표시합니다.</dd></div><div><dt>식사 조정</dt><dd>잘게 썰기, 대체 메뉴, 알레르기처럼 필요한 것은 상담할 때 알려 주세요.</dd></div></dl>`}
const _inc5=g3inc
g3inc=function(){const d=guides[trip]
 const qs=[[d[6],d[7]],['비가 오면 일정이 바뀌나요?',d.rain||'이동 경로와 대체 일정을 상담합니다.']]
 return _inc5()+`<h2 class="g3h2b">이 여행에서 자주 묻는 질문</h2><div class="g5faq">${qs.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`}
const _det5=details
details=function(){const t=trips[trip],nm=t[0].replace(/[\\/:*?"<>|,\s]/g,'').slice(0,30)+'_일정표.pdf'
 return _det5().replace(/(<div class="wrap g3bar">[\s\S]*?<span>)/,`$1<a class="g5pdf" href="pdf/${t[4]}.pdf" download="${nm}">${icon('print',17)} 일정표 PDF 내려받기</a>`).replace(/<button[^>]*data-act="tab:4"[^>]*>자주 묻는 질문과 출발 준비<\/button>/,'<a class="link" href="#guidebook">출발 전 준비(모든 여행 공통)</a>')}
const _guide5=g4guide
g4guide=function(){return _guide5().replace(/<\/section>$/,'')+`<h2 class="g5gh" id="prep">출발 전 준비 · 모든 여행 공통</h2><dl class="g3mv"><div><dt>상담할 때</dt><dd>휠체어의 크기와 고정 방법, 욕실에 필요한 공간, 식사 때 필요한 것을 알려 주세요.</dd></div><div><dt>짐을 쌀 때</dt><dd>평소 쓰는 보조기기와 충전기를 챙겨 주세요. 평소 드시는 약이 있다면 여행 기간에 맞춰 준비하세요. 전동휠체어 이용 시 배터리 종류와 규격을 미리 알려 주세요.</dd></div><div><dt>만나기 전</dt><dd>집합 장소와 시간을 일행에게 공유하고, 먼저 쉴 분과 다시 만날 곳을 정하세요.</dd></div><div><dt>일정이 바뀌면</dt><dd>날씨나 공사로 장소가 바뀌면 새 경로의 이동 조건도 다시 확인합니다.</dd></div></dl><div class="g3lnk2">${btn('g3check','출발 전 확인 목록','outline')}${btn('consult','맞춤여행 상담','link')}</div></section>`}
const _route5=route
route=function(){const h=location.hash.slice(1),m=h.match(/^([a-z]+)-meal$/)
 if(m){const g=guides.findIndex(d=>d[0]===m[1]);if(g>=0){const st=history.state;history.replaceState(null,'','#'+m[1]);_route5();panel(4);if(!st)scrollTo(0,0);return}}
 _route5()}
window.addEventListener('popstate',()=>{if(/-meal$/.test(location.hash))route()})

// ---------- 찾기 둘째 칸 '여행 유형' → '단체 유형'(전체·기관 9곳·가족), 기관 줄 삭제. 대표님 1-2 "단체유형으로 넣어주는 건 어떤지, 그러면 이걸 삭제해도 되잖아" → "ㅇㅇ"
// 칸에서 고르면 '여행 찾기'를 누르지 않아도 메인 사진·추천 상품이 그 기관 것으로 바뀜. 큰 메뉴 '기관별 여행'은 그대로.
let g5grp=0
const g5grps=['전체'].concat(orgs.map(o=>o[1])).concat(['가족(개별)'])
// 배너용: 가로로 넓고 사람이 오른쪽에 있는 우리 사진(얼굴·휠체어가 글에 가리지 않게)
const g5phs=['ojo-port-bridge.jpg','hallim-canola-path.jpg','herb-garden-pinkmuhly-wide.jpg','hallim-canola-path.jpg','plaza-dusk-powerchair.jpg','canola-riding-walk.jpg','seaside-rail-together.jpg','ojo-port-bridge.jpg']
const g5list=()=>g5grp===0?trips.map((_,k)=>k):g5grp===10?trips.map((_,k)=>k).filter(k=>trips[k][2]==='가족여행'):orgs[g5grp-1][9]
function settings(){
 const ic=['place','people','date']
 return `<div class="criteria g3crit">${[['여행지',regions,region],['단체 유형',g5grps,g5grp],['여행 시기',g4seasons,season>4?0:season]].map(([name,arr,v],i)=>`<label class="field"><small>${icon(ic[i],18)} ${name}</small><div class="line"><select aria-label="${name}" ${i===1?'data-g5grp="1"':'data-g4f="'+i+'"'}>${options(arr,v)}</select>${drop}</div></label>`).join('')}${btn('g4find',icon('search')+' 여행 찾기','button')}</div>`
}
const g5ids=()=>g5list().filter(k=>!season||season>4||trips[k][1]===g4seasons[season])
const g5rec=()=>{const l=g5ids(),t=g5grp?g5grps[g5grp]+' 추천 여행':'계절별 추천 여행 · 제주'
 return `<section class="wrap g3rec"><div class="flex"><h2>${t} <small>${l.length}개</small></h2><a class="link" href="#groups">기관별로 보기</a></div>
 ${l.length?`<div class="cards">${l.map(card).join('')}</div>`:`<div class="g4empty"><p>조건에 맞는 여행이 아직 없습니다. 조건을 바꾸거나 맞춤여행 상담으로 문의해 주세요.</p>${btn('g4reset','조건 지우기','outline')}${btn('consult','맞춤여행 상담','button')}</div>`}</section>`}
function home(){
 let s,k,n,ph,cls
 if(!g5grp){n=2;k=slide%2;s=slides[k];ph=g5ph[k];cls='g5i'+k}
 else{const l=g5list();n=l.length;k=slide%n;const i=l[k];ph=g5phs[i];cls='g5t'+i
  s={ey:g5grps[g5grp]+'　/　제주 2박 3일',h:(trips[i][0].includes(', ')?titleBr(trips[i][0]):trips[i][0].replace(/^(\S+ \S+ \S+) /,'$1<br>')),p:guides[i][4],go:i,lk:trips[i][1]+' 여행 보기'}}
 return `<section class="g5hero" aria-label="추천 여행"><img class="g5img ${cls}" src="../img/${ph}" alt=""><div class="g5grad" aria-hidden="true"></div>
 <div class="g5in"><div class="g5ey">${s.ey}</div><h1 class="g5h1">${s.h}</h1><p>${s.p}</p>
 <div class="g5ctl">${btn('prev',icon('left'),'g5round','aria-label="이전"')}<span>0${k+1}　/　0${n}</span>${btn('next',icon('right'),'g5round','aria-label="다음"')}<a href="${turl(s.go)}">${s.lk}</a></div></div></section>
 <div class="g5find">${settings()}</div>${g5rec()}${band()}`
}
g4trips=function(){return `<div class="wrap g4ent"><h1>여행상품</h1><p>여행지와 시기를 골라 우리 일행에게 맞는 일정을 찾아보세요.</p><div class="g3sbox">${settings()}</div></div>${g5rec()}${band()}`}
document.addEventListener('change',e=>{if(!e.target.dataset||e.target.dataset.g5grp!=='1')return
 e.stopImmediatePropagation();g5grp=Number(e.target.value);slide=0
 if(page==='home'||g4page==='trips'){render();$('[data-g5grp]')?.focus({preventScroll:true})}},true)
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return
 const op=b.dataset.act.split(':')[0]
 if(op==='g4reset'){g5grp=0}
 if((op==='prev'||op==='next')&&page==='home'&&g5grp){e.stopImmediatePropagation();e.preventDefault();const n=g5list().length;slide=(slide+(op==='next'?1:n-1))%n;render();$('[data-act="'+op+'"]')?.focus({preventScroll:true})}},true)

// ---------- 뒤로 가기: 보던 화면·조건·스크롤 위치 그대로 (대표님 1-2 "조금 전에 봤던 페이지가 없어서 다시 처음으로")
// 원인: 상품 링크를 누를 때 보던 위치·단체 유형을 기록에 남기지 않았고, 상세 '여행 목록'은 늘 여행상품 첫 화면으로 갔음. 새로고침하면 단체 유형이 풀렸음.
try{const s=JSON.parse(sessionStorage.getItem('g5st')||'{}');if(typeof s.g5grp==='number')g5grp=s.g5grp;if(typeof s.season==='number')season=s.season}catch(e){}
const _rem6=remember
remember=function(focus=''){_rem6(focus);history.replaceState(Object.assign({},history.state,{g5grp,season}),'')}
const g5save=()=>{try{sessionStorage.setItem('g5st',JSON.stringify({g5grp,season}))}catch(e){}}
let g5from=''
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a||e.defaultPrevented)return
 if(a.classList.contains('g5back')){if(g5from&&history.state&&history.state.g5in){e.preventDefault();history.back()}return}
 if(page!=='detail')g5from=location.hash||'#home'
 remember();g5save()},true)
document.addEventListener('change',()=>setTimeout(g5save,0))
const _route6=route
route=function(){const h=history.state;_route6()
 if(h&&typeof h.g5grp==='number'&&(h.g5grp!==g5grp)){g5grp=h.g5grp;render();scrollTo(0,h.y||0)}
 if(page==='detail'&&!history.state)history.replaceState({g5in:1},'')
 const bk=$('.g3bar a');if(bk&&page==='detail'){bk.classList.add('g5back');if(g5from)bk.setAttribute('href',g5from)}}
window.addEventListener('popstate',()=>{const bk=$('.g3bar a');if(bk&&page==='detail'){bk.classList.add('g5back');if(g5from)bk.setAttribute('href',g5from)}})
route()
