#!/usr/bin/env python3
"""v211 식사 메뉴 사진. 사용: python3 deploy/mealph_v211.py index.html
deploy/mealph_v211_block.html(늦은 script)을 </body> 앞에 넣음. 기존 블록은 교체, 다시 돌려도 안전.
사진 있는 식사 줄은 관광지 칸처럼 dx-big(왼쪽 4:3 사진)으로, 옛 배치 tc-meal은 빈 사진 칸을 채움. 사진 img/meal/<키>-l.jpg(960x720).
관리자(Karf6) settings/mealph 목록을 반영할 때는 block의 DEF를 바꿈."""
import sys,re,os
idx=sys.argv[1];here=os.path.dirname(os.path.abspath(__file__))
B=open(os.path.join(here,'mealph_v211_block.html'),encoding='utf-8').read().strip()
h=open(idx,encoding='utf-8').read()
h=re.sub(r'<script id="meal-ph-v211">.*?</script>','',h,flags=re.S)
i=h.rfind('</body>');h=h[:i]+B+h[i:]
open(idx,'w',encoding='utf-8').write(h);print('ok')
