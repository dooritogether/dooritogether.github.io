#!/usr/bin/env python3
"""v211 식사 사진: 일차별 일정의 식사 줄(li.dx-meal)에 메뉴 사진 44px를 덧붙인다.
상품 자료는 건드리지 않음. 메뉴 사전 = CMS.settings.mealPh(관리자) 우선, 없으면 기본값.
다시 돌려도 안전(기존 블록 교체). 사용: mealph_v211.py <index.html> <img dir src>"""
import sys, re, os, shutil
idx, srcdir = sys.argv[1], sys.argv[2]
repo = os.path.dirname(os.path.abspath(idx))
os.makedirs(os.path.join(repo, 'img/meal'), exist_ok=True)
for f in os.listdir(srcdir):
    pass
for f in os.listdir(srcdir):
    if f.endswith('.jpg'):
        shutil.copy(os.path.join(srcdir, f), os.path.join(repo, 'img/meal', f))
BLOCK = r'''<script id="meal-ph-v211">(function(){
/* [정규식, 사진, 대체 텍스트] — 메뉴가 확실히 같은 음식일 때만. 관리자 settings.mealPh 가 있으면 그것을 씀 */
var DEF=[
 ['전복\\s*돌솥밥','img/meal/jeonbok-dolsot.jpg','전복돌솥밥'],
 ['생선\\s*구이\\s*(정식|백반)','img/meal/saengseon-gui.jpg','생선구이 정식'],
 ['돌문어\\s*볶음','img/meal/dolmuneo-bokkeum.jpg','돌문어볶음'],
 ['^(중식|석식|점심|저녁)\\s*(돼지고기\\s*)?수육\\s*(쌈\\s*)?(정식|백반|쌈밥)?$','img/meal/suyuk.jpg','돼지고기 수육']
];
function list(){var s=window.CMS&&CMS.settings&&CMS.settings.mealPh;var L=(Array.isArray(s)&&s.length?s:DEF);
 return L.map(function(r){try{return Array.isArray(r)?[new RegExp(r[0]),r[1],r[2]||'']:[new RegExp(r.re||r.k),r.src,r.alt||'']}catch(e){return null}}).filter(function(r){return r&&r[1]})}
function src(s){return /^\/_blob\//.test(s)&&typeof IMG==='function'?IMG(s):s}
function run(root){var L=null;(root||document).querySelectorAll('li.dx-meal:not([data-mp])').forEach(function(li){
 li.setAttribute('data-mp','1');var n=li.querySelector('.dx-n');if(!n)return;
 var t=n.textContent.replace(/\s+/g,' ').trim();L=L||list();
 for(var i=0;i<L.length;i++){if(L[i][0].test(t)){var w=document.createElement('span');w.className='dx-mp';w.tabIndex=0;
  var u=src(L[i][1]),a=L[i][2]+' 사진';w.setAttribute('role','img');w.setAttribute('aria-label',a);
  w.innerHTML='<img class="dx-mp-s" alt="" width="44" height="44"><img class="dx-mp-l" alt="" loading="lazy">';
  w.firstChild.src=u;w.lastChild.src=u.replace(/(\.jpg)$/,'-l$1');w.lastChild.onerror=function(){this.src=u};
  var bd=li.querySelector('.dx-bd');bd.insertBefore(w,bd.firstChild);li.classList.add('has-mp');break}}})}
var st=document.createElement('style');st.textContent='html:root body li.dx-meal .dx-mp{position:relative;flex:0 0 44px;width:44px;height:44px;margin:0 10px 0 0;align-self:center;display:block;cursor:zoom-in;border-radius:4px}html:root body li.dx-meal .dx-mp-s{width:100%;height:100%;object-fit:cover;border-radius:4px;display:block}html:root body li.dx-meal .dx-mp-l{display:none;position:absolute;left:54px;top:50%;transform:translateY(-50%);width:240px;height:240px;max-width:none;max-height:none;object-fit:cover;border-radius:6px;box-shadow:0 6px 24px rgba(0,0,0,.25);z-index:30;background:#fff}html:root body li.dx-meal .dx-mp:hover .dx-mp-l,html:root body li.dx-meal .dx-mp:focus .dx-mp-l{display:block}html:root body li.dx-meal .dx-mp:focus{outline:2px solid #12355B;outline-offset:2px}html:root body li.dx-meal.has-mp .dx-ic{display:none}html:root body li.dx-meal.has-mp .dx-bd{display:flex;align-items:center}@media(max-width:760px){html:root body li.dx-meal .dx-mp{width:40px;height:40px;flex-basis:40px}html:root body li.dx-meal .dx-mp-l{width:200px;height:200px;left:48px}}';
document.head.appendChild(st);
var q=0;new MutationObserver(function(){if(q)return;q=1;requestAnimationFrame(function(){q=0;run()})}).observe(document.documentElement,{childList:true,subtree:true});
run();window.mealPhRun=run;})();</script>'''
h = open(idx, encoding='utf-8').read()
h = re.sub(r'<script id="meal-ph-v211">.*?</script>', '', h, flags=re.S)
i = h.rfind('</body>')
h = h[:i] + BLOCK + h[i:]
open(idx, 'w', encoding='utf-8').write(h)
print('ok', len(h))
