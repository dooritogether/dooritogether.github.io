// preview-g6: G5 모양을 공개 상품 224개 전체에 같은 기준으로. 자료 = 실사이트(bf-published) 상품 + 관광지 자료(SP 214곳).
// 일차를 펼치면 줄마다 종류 그림(얇은 선) + 이름 + 한 줄 설명 + 관광지 사진(없으면 '사진 넣을 자리'). 없는 설명·사진은 만들지 않음.
const C6=window.__C6
const L26=n=>{let s='';n+=1;while(n>0){n--;s=String.fromCharCode(97+n%26)+s;n=Math.floor(n/26)}return s}
const g6reg=[],g6days=[]
const g6css=[]
C6.forEach((c,i)=>{g6reg[i]=c.reg;g6days[i]=c.days
 if(i<8)return
 trips.push([c.t,c.sea,c.typ,c.sum,c.id,i])
 const g=['p'+L26(i),c.who,c.car,c.stay,c.sum,c.theme,c.qa[0],c.qa[1],'',[],c.pl,c.ins];g.rain=c.rain;guides.push(g)
 photos.push(c.img?'gp'+i:'gnone');if(c.img)g6css.push(`.gp${i}{--ph:url(../${c.img});--pp:center}`)
 short.push(c.fun||'');g5meal.push(c.meal)
 c.aud.forEach(k=>{if(!orgs[k][9].includes(i))orgs[k][9].push(i)})
})
{const st=document.createElement('style');st.textContent=g6css.join('');document.head.appendChild(st)}
// ---------- 목록
const g5list6=()=>{const all=trips.map((_,k)=>k)
 let l=g5grp===0?all:g5grp===10?all.filter(k=>trips[k][2]==='가족여행'):orgs[g5grp-1][9]
 return l}
const g6regOK=k=>region===3?orgs[7][9].includes(k):g6reg[k]===regions[region]
const g6ids=()=>g5list6().filter(k=>(!season||season>4||trips[k][1]===g4seasons[season])&&g6regOK(k))
const g6rec=(home)=>{let l=g6ids();const n=l.length;if(home&&!g5grp&&!season&&!region)l=l.filter(k=>k<8);else if(home)l=l.slice(0,6)
 const t=g5grp?g5grps[g5grp]+' 추천 여행':'계절별 추천 여행 · '+regions[region]
 return `<section class="wrap g3rec"><div class="flex"><h2>${t} <small>${n}개</small></h2>${home&&n>l.length?`<a class="link" href="#trips">${n}개 모두 보기</a>`:'<a class="link" href="#groups">기관별로 보기</a>'}</div>
 ${l.length?`<div class="cards">${l.map(card).join('')}</div>`:`<div class="g4empty"><p>조건에 맞는 여행이 아직 없습니다. 조건을 바꾸거나 맞춤여행 상담으로 문의해 주세요.</p>${btn('g4reset','조건 지우기','outline')}${btn('consult','맞춤여행 상담','button')}</div>`}</section>`}
const _home6=home
home=function(){return _home6().replace(/<section class="wrap g3rec">[\s\S]*?<\/section>(?=<section class="g4band">)/,g6rec(true))}
g4trips=function(){return `<div class="wrap g4ent"><h1>여행상품</h1><p>여행지와 시기를 골라 우리 일행에게 맞는 일정을 찾아보세요.</p><div class="g3sbox">${settings()}</div></div>${g6rec(false)}${band()}`}
function card(i){
 const [name,s]=trips[i]
 return `<article class="item"><div class="pic ${photos[i]}"><a href="${turl(i)}" aria-label="${html(name)} 상세 보기">${photos[i]==='gnone'?'<span class="g6np">사진 준비 중</span>':''}</a>${btn('fav:'+i,icon('heart',22,isSaved(i)),isSaved(i)?'ink':'',`aria-label="${html(name)} 찜" aria-pressed="${isSaved(i)}"`)}</div>
 <div class="caption">${s} ${g6reg[i]}　·　${g6days[i]}</div><h3><a href="${turl(i)}">${name}</a></h3><p>${carLine(i)}</p>${page==='saved'?btn('estimate:'+i,'기초예산 만들기','outline'):''}</article>`
}
// ---------- 상세
const _det6=details
details=function(){let h=_det6()
 if(trip>=8){const t=trips[trip];h=h.replace(`${t[1]} 제주　/　2박 3일`,`${t[1]} ${g6reg[trip]}　/　${g6days[trip]}`).replace('<dd>제주 2박 3일</dd>',`<dd>${g6reg[trip]} ${g6days[trip]}</dd>`)
  if(photos[trip]==='gnone')h=h.replace(/<div class="g4dp gnone"[^>]*><\/div>/,'<div class="g4dp g6nodp"><span>사진 넣을 자리</span></div>')}
 return h}
const _places6=g3places
g3places=function(){const c=C6[trip];if(c&&c.wpl&&c.wpl.length)return c.wpl.map(([n,a])=>[n,g6accTxt(a)]);return trip<8?_places6():guides[trip][10]}
function g6accTxt(a){return g6rows(a).map(([k,v])=>`<b>${k}</b> ${v}`).join('<br>')||'접근성 확인 중 · 상담 때 장소별로 안내합니다'}
const _acc6=g3acc
g3acc=function(){const c=C6[trip];let h=_acc6();if(c&&c.wpl&&c.wpl.length)h=h.replace(/<p class="g3lead">[\s\S]*?<\/p>/,`<p class="g3lead">이 여행의 관광지 ${c.wpl.length}곳에 대해 두리함께 관광지 정보에 등록된 휠체어 이용 안내입니다. 장애인 화장실은 있음·없음과 위치만 적고, 치수와 조사 시기는 상담 때 안내합니다.</p>`).replace(/<p class="light source"><a href="https:\/\/easyjeju[\s\S]*?<\/p>/,'');return h}
const IC={air:'<path d="M2 16l8-3 2-9 2 1-1 8 7 3v2l-7-1-1 5 2 1v1l-3-1-3 1v-1l2-1-1-5-7 1z"/>',move:'<rect x="4" y="4" width="16" height="12" rx="2"/><path d="M4 11h16M7 19v-3M17 19v-3"/><circle cx="8" cy="14" r=".5"/><circle cx="16" cy="14" r=".5"/>',
 meal:'<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M16 3c-2 1-3 4-3 7h3v11"/>',cafe:'<path d="M4 9h12v5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5zM16 10h2a2 2 0 0 1 0 4h-2M8 3v3M12 3v3"/>',
 stay:'<path d="M3 19V7M3 14h18v5M3 11h7a3 3 0 0 1 3 3M21 14v-2a3 3 0 0 0-3-3h-5"/>',show:'<path d="M4 7h16v4a2 2 0 0 0 0 4v4H4v-4a2 2 0 0 0 0-4z"/><path d="M12 9l1 2h2l-1.5 1.5.5 2-2-1-2 1 .5-2L9 11h2z"/>',
 hand:'<path d="M8 13V5a1.5 1.5 0 0 1 3 0v6M11 11V4a1.5 1.5 0 0 1 3 0v7M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2 8-6 8-3 0-5-2-6-5l-1-3a1.5 1.5 0 0 1 3-1l1 2"/>',
 spot:'<path d="M12 21s-6-6-6-11a6 6 0 0 1 12 0c0 5-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>'}
const icn=k=>`<svg class="g6ic" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]||IC.spot}</svg>`
const KN={air:'이동',move:'이동',meal:'식사',cafe:'카페',stay:'숙소',show:'공연',hand:'체험',spot:'관광'}
const mealLbl=s=>s.replace(/^\s*조식\s*/,'아침 · ').replace(/^\s*중식\s*/,'점심 · ').replace(/^\s*석식\s*/,'저녁 · ').replace(/ · $/,'')
const WIC='<svg class="g6ic" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="4" r="1.6"/><path d="M11 7v6h5l2.5 5"/><path d="M11 10h4"/><path d="M8 11.5a5 5 0 1 0 7 5.5"/></svg>'
let EXP=null
const nm6=l=>(l[5]||l[1]).replace(/\(.*?\)/g,'').trim()
function g6rh(ls){const li=ls.findIndex(l=>l[0]==='meal'&&/중식|점심/.test(l[1])),di=ls.findIndex(l=>l[0]==='meal'&&/석식|저녁/.test(l[1]))
 const pick=a=>a.filter(l=>!/meal|stay/.test(l[0])||l[0]==='stay').map(nm6).filter(Boolean).slice(0,3).join(' · ')
 const L=li<0?ls.length:li,D=di<0?ls.length:di
 const m=pick(ls.slice(0,L)),n=pick(ls.slice(L+1,D)),e=[...(di>=0?[mealLbl(ls[di][1])]:[]),pick(ls.slice(D+1))].filter(Boolean).join(' · ')
 return `<li class="g6rh"><span>${icn('spot')}</span><div><b>하루의 리듬</b><p>${[['아침',m],['낮',n],['저녁',e]].filter(x=>x[1]).map(([a,b])=>`<span class="g6rt">${a}</span> ${b}`).join('<br>')}</p></div></li>`}
function g6dw(n){for(const [k,v] of Object.entries(EXP.dw||{}))if(n.replace(/\s/g,'').includes(k.replace(/\s/g,'')))return `<span class="g6dw">머무는 시간 ${v}</span>`;return ''}
function g6ex(c){const e=EXP,lines=c.d.flatMap(d=>d[2])
 const ph=k=>{const l=lines.find(l=>l[3]&&l[1].replace(/\s/g,'').includes(k.replace(/\s/g,'')));return l?`<img src="../${l[3]}" alt="" loading="lazy">`:'<span class="g6slot">사진 넣을 자리</span>'}
 const PIC={'이동':'move','식사':'meal','쉼':'stay','즐김':'hand'}
 const rain=[...(e.rain||[]).map(([a,b])=>`<li><b>${a}</b> → ${b}</li>`),...(c.rain?[`<li>${c.rain}</li>`]:[])]
 return `<h2 class="g3h2b">우리의 여행은 이렇습니다</h2><div class="g6pr">${e.pr.map(([a,b],i)=>`<div><span class="g6no">0${i+1}</span><b>${a}</b><p>${b}</p></div>`).join('')}</div>
 <h2 class="g3h2b">우리 일행은 이렇게 움직이고, 먹고, 쉬고, 즐깁니다</h2><div class="g6four">${e.fr.map(([a,b])=>`<div>${icn(PIC[a])}<b>${a}</b><p>${b}</p></div>`).join('')}</div>
 ${rain.length?`<div class="g6rain"><b>비 오는 날에는</b><ul>${rain.join('')}</ul><p>날씨와 참가자 컨디션을 보고 전날 저녁에 정해 알려 드립니다.</p></div>`:''}
 <h2 class="g3h2b">이 여행의 세 가지 즐거움</h2><div class="g6joy">${e.joy.map(([k,a,b])=>`<figure>${ph(k)}<figcaption><b>${a}</b><p>${b}</p></figcaption></figure>`).join('')}</div>
 <div class="g6gb"><div><div class="g3ey">출발이 확정되면</div><h3>우리 팀만을 위한 여정안내서를 드립니다</h3><p>출발이 정해지면 참가자 명단과 항공편에 맞춰 한 권으로 만들어 드립니다. 아래는 그동안 기관에 드린 안내서의 차례입니다.</p>
 <ol>${['여행 한눈에 보기','공항 탑승 수속 순서','보조기기·수하물 맡기는 법','도착 후 차량 탑승','일차별 시간표','방문지별 접근성','숙소 이용 안내','비상 연락처'].map(x=>`<li>${x}</li>`).join('')}</ol></div>
 <div class="g6gbs"><span>견본</span><b>${html(c.t)}</b><small>일차별 시간표 · 방문지 안내 · 숙소 안내</small><a class="g5pdf link" href="#">${icon('print',17)} 이 여행 일정표 견본 PDF</a></div></div>`}
const G6TY=/[?&]ty=a/.test(location.search)?'a':'b'
function g6tys(kt){const one=([a,b,on])=>`<div class="g6ty${on?' on':''}"><span class="g6tyl">${a}과 함께 즐기는 방법</span><p>${b}</p></div>`
 const on=kt.filter(x=>x[2]),off=kt.filter(x=>!x[2]);let h
 if(G6TY==='a')h=kt.map(one).join('')
 else h=on.map(one).join('')+(off.length?`<details class="g6more"><summary>다른 유형 안내 보기 (${off.map(x=>x[0]).join(' · ')})</summary>${off.map(one).join('')}</details>`:'')
 return h+'<p class="g6src">자료: 두리함께 관광지 정보</p>'}
function g6rows(a){const r=[]
 if(a.pkt||a.pk)r.push(['주차',a.pkt||'장애인 주차구역 있음'])
 const c=(a.c||[]).filter(x=>x[0]||x[1]).map(([p,t])=>`${p&&p!=='전체'?p+': ':''}${t}`);if(c.length)r.push(['들어가는 길·살펴볼 곳',c.join('<br>')])
 if(a.len)r.push(['추천 코스',a.len]);if(a.co)r.push(['추천 둘러보는 길',a.co])
 if(a.w===1)r.push(['장애인 화장실',`있음${a.wl&&a.wl.length?' · '+a.wl.join(' · '):''}`]);else if(a.w===0)r.push(['장애인 화장실','없음'])
 if(a.rent&&a.rent.length)r.push(['대여',a.rent.join(' · ')]);if(a.guide)r.push(['해설',a.guide]);if(a.fac)r.push(['편의시설',a.fac])
 if(a.io)r.push(['실내·실외',a.io]);if(a.why)r.push(['알아둘 점',a.why]);if(a.etc&&a.etc.length)r.push(['이용 도움',a.etc.join(' · ')])
 if(a.nt)r.push(['안내',a.nt]);if(a.ax)r.push(['접근성 안내',a.ax]);return r}
function g6acc(a){const Q=`<div class="g6ac none"><span class="g6acl">${WIC}휠체어 이용 안내</span><span class="g6acc q">접근성 확인 중 · 상담 때 장소별로 안내합니다</span></div>`
 if(a.none)return Q;const r=g6rows(a);if(!r.length)return Q
 const ph=(a.pp||[]).length?`<div class="g6pp">${a.pp.map(([t,cap,h])=>`<figure><img src="kp/${h}.jpg" alt="${html(cap)}" loading="lazy"><figcaption>${cap}</figcaption></figure>`).join('')}</div>`:''
 const KEY=['주차','추천 코스','장애인 화장실','대여','실내·실외'],top=r.filter(x=>KEY.includes(x[0])).map(x=>x[0]==='장애인 화장실'&&a.wl&&a.wl.length>1?[x[0],'있음 · '+a.wl[0]+' 외']:x),rest=r.filter(x=>!KEY.includes(x[0])||(x[0]==='장애인 화장실'&&a.wl&&a.wl.length>1))
 const dl=x=>`<dl>${x.map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>`
 return `<div class="g6ac"><span class="g6acl">${WIC}휠체어 이용 안내</span>${dl(top.length?top:r.slice(0,3))}${ph}${(top.length?rest:r.slice(3)).length?`<details class="g6more g6acm"><summary>휠체어 이용 안내 자세히 (${[...new Set((top.length?rest:r.slice(3)).map(x=>x[0]))].slice(0,3).join(' · ')})</summary>${dl(top.length?rest:r.slice(3))}</details>`:''}</div>`}
function g3sched(){const c=C6[trip];if(!c)return '';EXP=/[?&]ex=0/.test(location.search)?null:((window.__EX6||{})[trips[trip][4]]||null)
 const pl=g3places().map(p=>p[0])
 const cards=c.d.map((d,k)=>{const sp=d[2].filter(l=>/spot|hand|show/.test(l[0])).slice(0,3).map(l=>l[5]||l[1].replace(/\(.*?\)/g,'').trim())
  const ml=d[2].filter(l=>l[0]==='meal'&&!/^\s*조식/.test(l[1])).map(l=>mealLbl(l[1]).replace(/^(점심|저녁) · /,'$1 '))
  return `<div class="g6dc">${btn('day:'+k,`<span class="g3n">${k+1}일차</span><b>${d[1]||''}</b>`,'g6dcb',`aria-controls="g3d${k}"`)}<ul>${sp.map(s=>`<li>${s}</li>`).join('')}</ul>${ml.length?`<p>${icn('meal')}${ml.join(' · ')}</p>`:''}</div>`}).join('')
 return `<div class="flex g3ph2"><h2>일정</h2><div class="g3lnk">${btn('easy','쉬운 글 일정표','link')}</div></div>${c.wpl&&c.wpl.length?`<p class="g6wsum">${WIC}<span>관광지 ${c.wpl.length}곳의 휠체어 이용 안내(장애인 화장실 있음 ${c.wpl.filter(x=>x[1].w===1).length}곳)를 일차마다 담았습니다.</span>${btn('tab:1','장소별 접근성 모아 보기'+icon('right',16),'link')}</p>`:''}
 <div class="g3days">${c.d.map((d,k)=>{const open=k===day
  const wl=d[2].filter(l=>l[6]&&!l[6].none),wa=wl.length,ww=wl.filter(l=>l[6].w===1).length
  const sum=d[2].filter(l=>/spot|hand|show|cafe/.test(l[0])).slice(0,4).map(l=>l[5]||l[1].replace(/\(.*?\)/g,'').trim()).join(' · ')
  const ml=d[2].filter(l=>l[0]==='meal'&&!/^\s*조식/.test(l[1])).map(l=>mealLbl(l[1]).replace(/^(점심|저녁) · /,'$1 ')).join(' · ')
  return `<div class="g3day${open?' open':''}">${btn('day:'+k,`<span class="g3n">${k+1}일차</span><span class="g3t"><b>${d[1]||d[0]}</b><small>${icn('spot')}${sum}</small>${ml?`<small class="g6ml">${icn('meal')}${ml}</small>`:''}${wa?`<small class="g6wa">${WIC}휠체어 이용 안내 ${wa}곳${ww?` · 장애인 화장실 있음 ${ww}곳`:''}</small>`:''}</span><span class="g3pm" aria-hidden="true">${open?'−':'+'}</span>`,'g3dbtn',`aria-expanded="${open}" aria-controls="g3d${k}"`)}
  <ol class="g6ln" id="g3d${k}" ${open?'':'hidden'}>${EXP?g6rh(d[2]):''}${d[2].map(([kd,n,ds,ph,acc,sn,ka,kt,wj])=>{const isSp=/spot|hand|show/.test(kd),j=pl.findIndex(x=>x&&((sn&&(x===sn||x.includes(sn)))||n.includes(x.replace(/^\d일차 · /,''))))
   const nm=kd==='meal'?mealLbl(n):n
   return `<li class="k-${kd}">${icn(kd)}<div class="g6tx"><b>${nm}</b><span class="g6kn">${KN[kd]}</span>${EXP&&isSp?g6dw(n):''}${ds?`<p>${ds}</p>`:''}${kt&&kt.length?g6tys(kt):''}${ka?g6acc(ka):''}${isSp&&(wj>=0||(!(c.wpl&&c.wpl.length)&&j>=0))?btn('g3jump:'+(wj>=0?wj:j),'장소별 접근성 보기'+icon('right',16),'infolink'):''}</div>${isSp?(ph?`<img class="g6ph" src="../${ph}" alt="${html(sn||n)}" loading="lazy">`:'<span class="g6slot">사진 넣을 자리</span>'):''}</li>`}).join('')}</ol></div>`}).join('')}</div>
 <p class="light source">항공편과 현장 상황에 따라 첫날과 마지막 날의 일정이 달라질 수 있습니다.</p>${EXP?g6ex(c):''}`+(trip===0?`<div class="g4fam"><div class="g3ey">가족과 함께 준비하는 일</div><h3>내일은 어디에 가고, 언제 쉴까요?</h3><p>가족에게 하루 순서를 사진으로 미리 안내하고, 일정이 달라지면 다음 장소로 이동하기 전에 알려 드립니다. 식사 때는 조용한 자리와 익숙한 대체 메뉴를 미리 확인합니다.</p><div class="g3lnk2">${btn('easy','쉬운 일정표 보기','link')}${btn('tab:1','장소별 이동 안내','link')}</div></div>`:'')}
// 상품별 질문이 비어 있으면 숨김
const _inc6=g3inc
g3inc=function(){const c=C6[trip];let h=_inc6();h=guides[trip][6]?h:h.replace(/<h2 class="g3h2b">이 여행에서 자주 묻는 질문[\s\S]*$/,'');const hw=c&&c.how&&c.how.length?`<h2 class="g3h2b">우리의 여행은 이렇게 준비합니다</h2><div class="g6how">${c.how.map(([a,b])=>`<div>${icn('hand')}<b>${a}</b><p>${b}</p></div>`).join('')}</div>`:'';return hw+h}
// ---------- 일정표 PDF: preview-dc의 같은 양식(남부발전 일정 제안서)을 숨은 창에서 만들어 내려받음(금액 없음)
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('.g5pdf');if(!a)return
 e.preventDefault();e.stopImmediatePropagation();if(a.dataset.busy)return
 const id=trips[trip][4],old=a.innerHTML;a.dataset.busy=1;a.textContent='PDF 만드는 중…'
 const fr=document.createElement('iframe');fr.className='g6fr';fr.setAttribute('aria-hidden','true');fr.src='../preview-dc/#trip-'+id;document.body.appendChild(fr)
 let n=0;const done=(msg)=>{a.innerHTML=old;delete a.dataset.busy;notice(msg);setTimeout(()=>fr.remove(),60000)}
 const tick=setInterval(()=>{n++;try{const d=fr.contentDocument,b=d&&d.querySelector('[data-schpdf]'),m=d&&d.querySelector('.sch-msg')
  if(b&&!b.dataset.g6){b.dataset.g6=1;b.click()}
  if(m&&!m.hidden&&/내려받았습니다/.test(m.textContent)){clearInterval(tick);done('일정표 PDF를 내려받았습니다.')}
  else if(m&&!m.hidden&&/만들지 못했습니다/.test(m.textContent)){clearInterval(tick);done('PDF를 만들지 못했습니다. 인쇄 단추로 PDF 저장을 해 주세요.')}
 }catch(err){}
 if(n>80){clearInterval(tick);done('PDF를 만들지 못했습니다. 잠시 뒤 다시 눌러 주세요.')}},250)},true)
route()
