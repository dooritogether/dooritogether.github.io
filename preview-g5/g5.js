// preview-g5: 메인 대표 배너·찾기 영역만 대표님 1-2 지시서 수치대로(폭 전체 사진 위 흰 글, 찾기 상자 30px 겹침). 다른 화면은 G4 그대로.
const g5ph=['hallim-canola-path.jpg','sea-deck-sunshine.jpg']
function home(){
 const s=slides[slide%2],k=slide%2
 return `<section class="g5hero" aria-label="추천 여행"><img class="g5img g5i${k}" src="../img/${g5ph[k]}" alt=""><div class="g5grad" aria-hidden="true"></div>
 <div class="g5in"><div class="g5ey">${s.ey}</div><h1 class="g5h1">${s.h}</h1><p>${s.p}</p>
 <div class="g5ctl">${btn('prev',icon('left'),'g5round','aria-label="이전"')}<span>0${k+1}　/　02</span>${btn('next',icon('right'),'g5round','aria-label="다음"')}<a href="${turl(s.go)}">${s.lk}</a></div></div></section>
 <div class="g5find">${settings()}</div>${rec()}${band()}`
}
render()
