# 오늘의 픽노트 도구 (picknote-tools)

돈이 걸린 계산을 30초로 줄여 주는 정적 도구 모음입니다. 서버·DB·추적 없이 HTML/JS 파일만으로 동작합니다.

## 구성

| 경로 | 내용 |
|---|---|
| `/` | 도구 모음(허브) |
| `/december-money-calc/` | 2026 연말정산 카드 황금비율 계산기 (Tool #1) |
| `/youth-benefit-finder/` | 2026 청년 지원금·숨은 돈 30초 판별기 (Tool #2) |
| `/picknote-deadline-extension/` | 12월 놓친 돈 마감 체크 크롬 확장 (Manifest V3, Tool #3) + 설치 안내·zip |
| `robots.txt`, `sitemap.xml` | 검색엔진용 |

## 기준

- 모든 금액·날짜는 공식 공고·법령에서 가져오고 확인일(2026-12-11)을 함께 표기합니다.
- 입력값은 브라우저 안에서만 계산되며 전송·저장되지 않습니다.
- 광고·제휴 슬롯은 코드에 포함되어 있으나 기본 OFF이며, 승인 후 `PICKNOTE_MONETIZE` 값으로 켭니다.

만든 곳: 오늘의 픽노트 — https://blog.naver.com/rhksdns10
