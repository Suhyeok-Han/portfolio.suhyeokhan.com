# portfolio.suhyeokhan.com

SUHYEOKHAN 포트폴리오. 순수 HTML/CSS 정적 사이트(GitHub Pages). 페이지마다 HTML 파일 하나.
메인 사이트(suhyeokhan.com)와 같은 머리말·하단 바·D-DIN 서체, 다크(검은 벽·흰 글자)가 기본.

개념: 모노톤 아방가르드 미술관 — 분류 = 전시실(Room 01–04), 작품 = 번호가 붙은 출품작(01.02),
작품마다 벽 캡션(번호 / 제목 / 연도·매체).

## 구조

```
index.html                 # 포트폴리오 홈: 전시실 4칸 → 전체 작품 격자 → 하단 바
assets/css/style.css       # 전체 스타일 (색은 맨 위 :root 변수)
assets/js/side.js          # 하위 페이지 좌측 Index 접기·펴기 (상태는 다음 페이지에도 유지)
assets/fonts/              # D-DIN (OFL)
assets/img/                # 작품 이미지를 여기에
uiux/                      # Room 01: index.html + project-1~2.html, Screensaver_Clock/(독립 페이지)
visual-design/             # Room 02: index.html + project-1.html(시침질 미로, 독립) + project-2.html
fashion-design/            # Room 03
etc/                       # Room 04
```

## 작품 고치기

- 상세 페이지(`project-N.html`)의 `<h1>` 제목, `<p class="m">` 연도·매체, `.figs` 안의 도판, `.text` 안의 글을 고친다.
  파일 안의 `<!-- 도판: … -->`, `<!-- 글: … -->` 주석에 형식이 적혀 있다.
- 제목을 바꾸면 같은 제목이 다른 곳에도 있다: 좌측 Index(`<aside class="side">`, 하위 페이지 전부),
  전시실 페이지와 홈의 격자 캡션(`.plate`). 한 번에 바꾸려면 저장소 전체에서 찾아 바꾸기.
- 작품 추가: 같은 폴더의 `project-N.html` 하나를 복사해 고치고, 전시실 `index.html` 격자·홈 격자·각 페이지 Index 에 한 줄씩 넣는다.

## 로컬에서 보기

```bash
python3 -m http.server 8000   # http://localhost:8000
```

검색 노출은 막혀 있다 (모든 페이지 `<meta name="robots" content="noindex">`).
