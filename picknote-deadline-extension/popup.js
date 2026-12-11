/* 12월 놓친 돈 · 연말정산 마감 체크 알리미 — popup.js
   기준일 2026-12-11. 날짜·금액 출처는 README.md 참고.
   목록은 2026년 12월 ~ 2027년 1월 마감만 담았습니다(그 뒤에는 갱신 필요). */

var STAMP = '2026-12-11';

var DEADLINES = [
  {
    date: '2026-12-18',
    title: '홈택스 연말정산 미리보기 마감',
    desc: '내 예상 결정세액 확인. 12/18 전에 보지 않으면 2월에 토해낼 수 있습니다.',
    amount: '',
    link: 'https://hometax.go.kr',
    tag: 'tax'
  },
  {
    date: '2026-12-21',
    title: '카드포인트 회원제 종료 (18시)',
    desc: '소멸 예정 포인트 조회·계좌 입금. 12/23 회원 개인정보 파기.',
    amount: '1포인트부터 현금화',
    link: 'https://www.cardpoint.or.kr',
    tag: 'money'
  },
  {
    date: '2026-12-24',
    title: '지역 중소기업 숏폼 공모전 마감',
    desc: 'AI 대상 400만원 포함 총 6,000만원. 1~2분 세로 영상.',
    amount: '대상 700만원',
    link: 'https://www.tipa.or.kr/s040101/view/id/17931',
    tag: 'money'
  },
  {
    date: '2026-12-31',
    title: '2016년 적립 항공 마일리지 소멸',
    desc: '적립 후 10년. 12/31 23:59까지 사용. 12/17 대한항공·아시아나 통합.',
    amount: '',
    link: 'https://flyasiana.com/C/KR/KO/contents/mileage-expiration-dates',
    tag: 'money'
  },
  {
    date: '2026-12-31',
    title: '국가건강검진 (짝수년도 출생자)',
    desc: '본인 부담 0원. 12월에 예약이 몰리니 지금 잡으세요.',
    amount: '0원',
    link: 'https://www.nhis.or.kr',
    tag: 'benefit'
  },
  {
    date: '2026-12-31',
    title: '스케일링 연 1회 (만 19세 이상)',
    desc: '해가 바뀌면 지난해 몫은 사라집니다. 치과의원 기준 18,000원 내외.',
    amount: '18,000원',
    link: 'https://www.nhis.or.kr',
    tag: 'benefit'
  },
  {
    date: '2026-12-31',
    title: '통신사 멤버십 "횟수" 혜택',
    desc: 'SKT VIP PICK 연 12회, KT 초이스 연 6~12회. 12월 몫이 마지막.',
    amount: '',
    link: 'https://www.sktmembership.co.kr',
    tag: 'money'
  },
  {
    date: '2026-12-31',
    title: '고향사랑기부금 10만원',
    desc: '10만원까지 세액공제 100%(소득세 90,909원+지방세 9,090원).',
    amount: '10만원 공제',
    link: 'https://www.ilovegohyang.go.kr',
    tag: 'tax'
  },
  {
    date: '2026-12-31',
    title: '연금저축·IRP 900만원 납입',
    desc: '연금저축 600 + IRP 300. 총급여 5,500만원 이하 16.5%.',
    amount: '최대 148만 5천원',
    link: 'https://www.hometax.go.kr',
    tag: 'tax'
  },
  {
    date: '2026-12-31',
    title: '종로구 자격시험 응시료 지원',
    desc: '만 19~39세 미취업 청년, 2026년 응시분. 예산 소진 시 조기 마감.',
    amount: '최대 10만원',
    link: 'https://www.jongno.go.kr',
    tag: 'benefit'
  },
  {
    date: '2026-12-31',
    title: '시차시간 교통비 환급 +30%p 종료',
    desc: '청년 60% 환급 마지막 달. 9~10시·16~17시·19~20시 첫 승차.',
    amount: '청년 60%',
    link: 'https://news.seoul.go.kr/traffic/public/climatecard-faq/faq-climatepass',
    tag: 'benefit'
  },
  {
    date: '2027-01-07',
    title: '국가장학금 1차 신청 마감 (18시)',
    desc: '재학생은 1차가 원칙. 소득구간별 연 100만~600만원.',
    amount: '연 600만원',
    link: 'https://www.kosaf.go.kr',
    tag: 'benefit'
  },
  {
    date: '2027-01-14',
    title: '국가장학금 가구원 동의 마감',
    desc: '신청만 하고 동의를 안 하면 심사가 진행되지 않습니다.',
    amount: '',
    link: 'https://www.kosaf.go.kr',
    tag: 'benefit'
  },
  {
    date: '2027-01-15',
    title: '사랑의열매 복지 아이디어 공모전',
    desc: 'A4 2매, 국민 누구나. 대상 200만원(보건복지부 장관상).',
    amount: '대상 200만원',
    link: 'https://www.chest-contest.co.kr',
    tag: 'money'
  }
];

/* ───────── 날짜 유틸 (KST 기준 자정) ───────── */
function parseKST(iso) {
  var p = iso.split('-');
  return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]), 0, 0, 0, 0);
}
function todayKST() {
  var n = new Date();
  return new Date(n.getFullYear(), n.getMonth(), n.getDate(), 0, 0, 0, 0);
}
function diffDays(from, to) {
  return Math.round((to.getTime() - from.getTime()) / 86400000);
}
function ddayText(n) {
  if (n === 0) return { big: 'D-DAY', cls: 'urgent' };
  if (n < 0) return { big: '지남', cls: 'normal' };
  if (n <= 7) return { big: 'D-' + n, cls: 'urgent' };
  if (n <= 21) return { big: 'D-' + n, cls: 'soon' };
  return { big: 'D-' + n, cls: 'normal' };
}
function fmtDate(iso) {
  var p = iso.split('-');
  return Number(p[1]) + '/' + Number(p[2]);
}
function fmtToday(d) {
  var m = d.getMonth() + 1, day = d.getDate();
  return d.getFullYear() + '.' + (m < 10 ? '0' : '') + m + '.' + (day < 10 ? '0' : '') + day;
}

/* ───────── 상태 ───────── */
var filter = 'all';

function upcoming() {
  var t = todayKST();
  return DEADLINES
    .map(function (d) { var o = {}; for (var k in d) o[k] = d[k]; o.diff = diffDays(t, parseKST(d.date)); return o; })
    .sort(function (a, b) { return a.diff - b.diff; });
}

function itemHTML(d, past) {
  var dd = ddayText(d.diff);
  var amt = d.amount ? ' <span class="amt">' + d.amount + '</span>' : '';
  return '<li class="item">'
    + '<span class="dday ' + dd.cls + '">' + dd.big + '<small>' + fmtDate(d.date) + '</small></span>'
    + '<div class="body">'
    + '<h2>' + d.title + '<span class="tag">' + tagName(d.tag) + '</span></h2>'
    + '<p>' + d.desc + amt + '</p>'
    + '<a href="' + d.link + '" target="_blank" rel="noopener">바로 확인 →</a>'
    + '</div></li>';
}

function tagName(t) {
  return { tax: '연말정산', money: '숨은 돈', benefit: '지원금' }[t] || '기타';
}

function render() {
  var all = upcoming();
  var now = todayKST();
  document.getElementById('today').textContent = fmtToday(now);

  var yearEnd = parseKST('2026-12-31');
  var left = diffDays(now, yearEnd);
  document.getElementById('until').textContent = left > 0
    ? '12월 31일까지 ' + left + '일'
    : (left === 0 ? '오늘이 12월 31일입니다' : '2026년 마감이 모두 지났습니다 — 목록 갱신 필요');

  var live = all.filter(function (d) { return d.diff >= 0; });
  var past = all.filter(function (d) { return d.diff < 0; });

  /* 가장 가까운 마감 */
  var next = live[0];
  if (next) {
    document.getElementById('next-title').textContent = next.title;
    document.getElementById('next-meta').textContent = ddayText(next.diff).big + ' · ' + fmtDate(next.date)
      + (next.amount ? ' · ' + next.amount : '');
    var a = document.getElementById('next-link');
    a.href = next.link;
    a.hidden = false;
  } else {
    document.getElementById('next-title').textContent = '지금은 남은 마감이 없습니다';
    document.getElementById('next-meta').textContent = '새 목록으로 갱신이 필요합니다(기준 ' + STAMP + ')';
    document.getElementById('next-link').hidden = true;
  }

  var list = live.filter(function (d) { return filter === 'all' || d.tag === filter; });
  document.getElementById('list').innerHTML = list.length
    ? list.map(function (d) { return itemHTML(d, false); }).join('')
    : '<li class="item"><div class="body"><h2>이 분류의 남은 마감이 없습니다</h2><p>다른 분류를 눌러 보세요.</p></div></li>';

  document.getElementById('past-list').innerHTML = past.map(function (d) { return itemHTML(d, true); }).join('');
  document.getElementById('past-count').textContent = String(past.length);
  document.getElementById('past-box').hidden = past.length === 0;

  var copyBtn = document.getElementById('btn-copy');
  copyBtn.dataset.count = String(live.length);
}

function toast(msg) {
  var t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('on');
  clearTimeout(toast._t);
  toast._t = setTimeout(function () { t.classList.remove('on'); }, 2000);
}

function checklistText() {
  var live = upcoming().filter(function (d) { return d.diff >= 0; }).slice(0, 6);
  var lines = ['12월 놓친 돈 · 마감 체크 (' + STAMP + ' 기준)'];
  live.forEach(function (d) {
    lines.push('· ' + fmtDate(d.date) + ' ' + d.title + ' (' + ddayText(d.diff).big + ')');
  });
  lines.push('', '계산기: https://a45312591-hash.github.io/picknote-tools/december-money-calc/');
  lines.push('지원금: https://a45312591-hash.github.io/picknote-tools/youth-benefit-finder/');
  return lines.join('\n');
}

document.addEventListener('DOMContentLoaded', function () {
  render();

  var chips = document.querySelectorAll('.chip');
  for (var i = 0; i < chips.length; i++) {
    chips[i].addEventListener('click', function () {
      filter = this.getAttribute('data-filter');
      for (var j = 0; j < chips.length; j++) {
        chips[j].setAttribute('aria-pressed', chips[j] === this ? 'true' : 'false');
      }
      render();
    });
  }

  document.getElementById('btn-copy').addEventListener('click', function () {
    var text = checklistText();
    function done() { toast('복사했어요 — 붙여넣기 하세요'); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () { fallback(text); });
    } else {
      fallback(text);
    }
    function fallback(t) {
      var ta = document.createElement('textarea');
      ta.value = t; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { toast('복사가 안 돼요'); }
      document.body.removeChild(ta);
    }
  });
});
