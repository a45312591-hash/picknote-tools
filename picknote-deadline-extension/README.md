# 12월 놓친 돈 · 연말정산 마감 체크 알리미 (Chrome MV3)

툴바 아이콘 한 번으로 12월~1월 마감을 D-day 순서로 보여 주는 크롬 확장 프로그램입니다.
서버·외부 전송·추적이 없고, 요청 권한은 `clipboardWrite` 하나뿐입니다.

## 폴더 구성

```
picknote-deadline-extension/
├── manifest.json      # Manifest V3, name/version/action/icons/permissions
├── popup.html         # 팝업 1장 (360px)
├── popup.css
├── popup.js           # DEADLINES 데이터 + D-day 계산 + 필터 + 복사
├── icons/             # 16 / 48 / 128 PNG
├── index.html         # 설치 안내 페이지 (GitHub Pages)
├── picknote-deadline-extension.zip   # 웹스토어·수동 설치용 패키지
└── README.md
```

## 설치 (압축 해제 방식)

1. `picknote-deadline-extension.zip` 압축 해제
2. `chrome://extensions` → 오른쪽 위 **개발자 모드** ON
3. **압축해제된 확장 프로그램을 로드** → `manifest.json`이 있는 폴더 선택
4. 툴바 아이콘 클릭 → 마감 목록 확인

## Chrome Web Store 제출용

- zip 안에는 `manifest.json`, `popup.*`, `icons/` 만 들어 있습니다(안내 페이지·README 제외).
- 스토어 심사 정보에 쓸 내용:
  - 단일 목적: "12월~1월 금융·행정 마감일을 D-day로 보여 주는 알림"
  - 권한 사유: `clipboardWrite` — '오늘 할 일 복사' 버튼이 목록 텍스트를 클립보드에 쓰기 위해 사용
  - 호스트 권한 없음 · 원격 코드 없음 · 개인정보 수집 없음
- 등록 권장 스크린샷: 팝업 1280×800 (팝업을 360px로 띄운 화면 캡처)

## 마감 데이터 갱신

`popup.js`의 `DEADLINES` 배열만 고치면 됩니다.

```js
{ date:'2026-12-18', title:'...', desc:'...', amount:'', link:'https://...', tag:'tax' }
// tag: tax(연말정산) | money(숨은 돈) | benefit(지원금)
```

- `STAMP`(기준일)도 함께 갱신하세요. 팝업 하단에 표시됩니다.
- 목록에 있는 날짜가 모두 지나면 팝업이 "목록 갱신 필요"로 바뀝니다.

## 데이터 출처 (2026-12-11 확인)

| 항목 | 날짜 | 출처 |
|---|---|---|
| 연말정산 미리보기 | 2026-12-18 | 국세청 홈택스 (2026.10.28~12.18) |
| 카드포인트 회원제 종료 | 2026-12-21 18시 | 여신금융협회 cardpoint.or.kr |
| 항공 마일리지 10년 소멸 | 2026-12-31 | 아시아나·대한항공 마일리지 안내 |
| 국가건강검진·스케일링 | 2026-12-31 | 국민건강보험공단 |
| 고향사랑기부금 10만원 | 2026-12-31 | 조세특례제한법 제58조 |
| 연금저축·IRP 900만원 | 2026-12-31 | 소득세법 제59조의3 |
| 종로구 응시료 | 2026-12-31 | 종로구청 공고(예산 소진 시 조기) |
| 시차시간 교통비 +30%p | 2026-12-31 이용분 | 국토교통부 대광위 |
| 국가장학금 1차 | 2027-01-07 18시 | 한국장학재단 |
| 가구원 동의 | 2027-01-14 | 한국장학재단 |
| 사랑의열매 공모전 | 2027-01-15 | 사랑의열매 배분사업 공모 |

## 검증 기록

- `manifest.json` — JSON 파싱 OK, `manifest_version: 3`
- `popup.js` — 문법 검사 OK (QuickJS 컴파일), D-day 계산 케이스 확인
- `popup.html` — 참조 파일(popup.css, popup.js, icons/3종) 존재 확인
- zip — 7개 파일, manifest 최상위 배치 확인
