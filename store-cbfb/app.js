'use strict';
/* 잎결 운영 관리자 화면 시안 - 정적 파일, 상태는 메모리, 해시 라우팅 */

var IC = {
  home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',
  cart: '<path d="M3 4h2l2.4 11h11l2-8H6.2"/><circle cx="9" cy="20" r="1.3"/><circle cx="17" cy="20" r="1.3"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="1.5"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  bed: '<path d="M3 18V6M3 13h18v5M21 13v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="10" r="2"/>',
  msg: '<path d="M4 5h16v11H9l-5 4z"/>',
  users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 4.5a3 3 0 0 1 0 6M18 14c1.9.7 3 2.6 3 5"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  chart: '<path d="M4 20V4M4 20h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
  hist: '<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v4h4"/><path d="M12 8v4l3 2"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="1.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  down: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  check: '<path d="M5 12l5 5 9-10"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  alert: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/>',
  refresh: '<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v5h-5"/>',
  undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  truck: '<path d="M2 6h12v10H2zM14 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/>',
  pin: '<path d="M12 21s-6-5.5-6-10a6 6 0 0 1 12 0c0 4.5-6 10-6 10z"/><circle cx="12" cy="11" r="2"/>',
  grip: '<circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/>',
  ban: '<circle cx="12" cy="12" r="9"/><path d="M6 6l12 12"/>',
  out: '<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',
  clip: '<path d="M20 11l-8 8a5 5 0 0 1-7-7l8-8a3.5 3.5 0 0 1 5 5l-8 8a2 2 0 0 1-3-3l7-7"/>',
  send: '<path d="M4 12l16-8-6 16-3-7z"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.5M4 12h.5M4 18h.5"/>',
  min: '<path d="M6 12h12"/>',
  flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  users2: '<circle cx="8" cy="9" r="2.6"/><circle cx="16" cy="9" r="2.6"/><path d="M3 19c0-2.8 2.2-5 5-5s5 2.2 5 5M11 19c0-2.8 2.2-5 5-5s5 2.2 5 5"/>'
};
function ic(n, c) { return '<svg class="ic ' + (c || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + IC[n] + '</svg>'; }
function won(n) { return n.toLocaleString('ko-KR') + '원'; }
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function lb(t, k) { return '<span class="lb ' + (k || '') + '">' + t + '</span>'; }
function $(s) { return document.querySelector(s); }
function mobile() { return window.innerWidth <= 760; }

/* ---------------- 예시 데이터 ---------------- */
var PRODUCTS = {
  P1: ['은잔골 첫물 우전 40g', 38000], P2: ['잎결 덖음 세작 80g', 26000], P3: ['은잔골 발효차 50g', 22000],
  P4: ['백자 숙우·찻잔 2인 세트', 64000], P5: ['유자 잎차 티백 20입', 14000], P6: ['다식 선물 상자', 18000]
};
var FARMS = ['구름재 다원', '윗샘 농가'];

function mkOrders() {
  return [
    { id: 'OD-1130-019', at: '11-30 10:05', m: '오○○', mid: 'M-1088', items: [['P6', 2]], pay: '카드', recv: '방문수령', st: '결제 완료' },
    { id: 'OD-1130-018', at: '11-30 09:52', m: '김○○', mid: 'M-1031', items: [['P2', 2]], pay: '카드', recv: '택배', st: '결제 완료' },
    { id: 'OD-1130-017', at: '11-30 09:14', m: '이○○', mid: 'M-1045', items: [['P1', 1], ['P5', 1]], pay: '간편결제', recv: '현지직송', farm: '구름재 다원', st: '결제 완료' },
    { id: 'OD-1130-016', at: '11-30 08:40', m: '박○○', mid: 'M-1052', items: [['P6', 1]], pay: '가상계좌', recv: '택배', st: '입금 대기', due: '12-02 08:40', left: '46시간 20분' },
    { id: 'OD-1129-015', at: '11-29 21:05', m: '최○○', mid: 'M-1017', items: [['P4', 1]], pay: '카드', recv: '택배', st: '배송 준비' },
    { id: 'OD-1129-014', at: '11-29 18:22', m: '정○○', mid: 'M-1063', items: [['P3', 2]], pay: '카드', recv: '방문수령', st: '배송 준비' },
    { id: 'OD-1129-013', at: '11-29 15:10', m: '김○○', mid: 'M-1074', items: [['P1', 2]], pay: '간편결제', recv: '현지직송', farm: '구름재 다원', st: '배송 준비' },
    { id: 'OD-1128-012', at: '11-28 16:45', m: '윤○○', mid: 'M-1029', items: [['P5', 2]], pay: '가상계좌', recv: '택배', st: '입금 대기', due: '11-30 16:45', left: '6시간 25분' },
    { id: 'OD-1128-011', at: '11-28 11:30', m: '한○○', mid: 'M-1040', items: [['P2', 1], ['P6', 1]], pay: '카드', recv: '택배', st: '발송', inv: '6821 4410 9937' },
    { id: 'OD-1127-010', at: '11-27 14:48', m: '서○○', mid: 'M-1066', items: [['P3', 1], ['P5', 1]], pay: '카드', recv: '현지직송', farm: '윗샘 농가', st: '발송', inv: '5530 2218 7741' },
    { id: 'OD-1126-009', at: '11-26 19:20', m: '강○○', mid: 'M-1012', items: [['P4', 1], ['P1', 1]], pay: '카드', recv: '택배', st: '취소', refunded: 102000 }
  ].map(function (o) {
    o.refunded = o.refunded || 0; o.inv = o.inv || '';
    o.hist = [[o.at, o.st === '입금 대기' ? '주문 접수(가상계좌 발급)' : '결제 승인 금액 서버 재확인 완료']];
    if (o.st === '배송 준비' || o.st === '발송') o.hist.push(['', '배송 준비로 변경']);
    if (o.st === '발송') o.hist.push(['', o.recv === '방문수령' ? '방문수령 완료' : '송장 ' + o.inv + ' 입력, 발송 안내 알림톡']);
    if (o.st === '취소') o.hist.push(['11-27 09:10', '발송 전 취소, 102,000원 전액 환불']);
    return o;
  });
}
function sub(o) { return o.items.reduce(function (s, it) { return s + PRODUCTS[it[0]][1] * it[1]; }, 0); }
function shipFee(o) { return o.recv === '방문수령' ? 0 : (sub(o) >= 50000 ? 0 : 3000); }
function total(o) { return sub(o) + shipFee(o); }
function itemsText(o) { return o.items.map(function (it) { return PRODUCTS[it[0]][0] + (it[1] > 1 ? ' ×' + it[1] : ''); }).join(', '); }

var NAMES = ['김○○', '이○○', '박○○', '최○○', '정○○', '강○○', '조○○', '윤○○', '장○○', '임○○', '한○○', '오○○', '서○○', '신○○', '권○○', '황○○'];
var METHODS = ['카드', '간편결제', '카드', '가상계좌'];
function mkPrograms() {
  var P = [
    { id: 'PG1', name: '찻자리 입문', price: 35000, min: 4, ses: [['S1', '12-06(토) 10:00', 8, 7], ['S2', '12-13(토) 10:00', 8, 3]] },
    { id: 'PG2', name: '덖음차 만들기 체험', price: 45000, min: 4, ses: [['S3', '12-03(목) 14:00', 6, 2], ['S4', '12-10(목) 14:00', 6, 6]] },
    { id: 'PG3', name: '다식 만들기', price: 25000, min: 3, ses: [['S5', '12-07(일) 13:00', 10, 5]] }
  ];
  var k = 0;
  P.forEach(function (p) {
    p.ses = p.ses.map(function (s) {
      var apps = [];
      for (var i = 0; i < s[3]; i++, k++) apps.push({ n: NAMES[k % 13], mid: 'M-' + (1100 + k), method: METHODS[k % 4], st: '확정', d: '11-' + String(18 + ((k * 5) % 13)).padStart(2, '0') });
      return { id: s[0], pid: p.id, date: s[1], cap: s[2], apps: apps, st: s[3] >= s[2] ? '마감' : '모집 중', sim: 0 };
    });
  });
  return P;
}
function mkStays() {
  return [
    { id: 'B1', date: '12-05', n: 1, sex: '여', m: '김○○', nights: 2, pick: '15:10 은잔골 터미널', req: '아래층 방 희망', room: '', st: '확정', isNew: false, d: '11-21' },
    { id: 'B2', date: '12-05', n: 2, sex: '여', m: '이○○', nights: 1, pick: '', req: '체크인 21시 예정', room: 'R1', st: '확정', isNew: false, d: '11-22' },
    { id: 'B3', date: '12-05', n: 1, sex: '남', m: '박○○', nights: 2, pick: '15:10 은잔골 터미널', req: '', room: '', st: '확정', isNew: false, d: '11-24' },
    { id: 'B4', date: '12-05', n: 2, sex: '남', m: '최○○', nights: 1, pick: '', req: '', room: '', st: '확정', isNew: true, d: '11-29' },
    { id: 'B5', date: '12-05', n: 1, sex: '여', m: '정○○', nights: 3, pick: '', req: '조식 견과류 제외', room: '', st: '확정', isNew: true, d: '11-29' },
    { id: 'B6', date: '12-05', n: 1, sex: '남', m: '한○○', nights: 1, pick: '18:40 은잔골 터미널', req: '', room: '', st: '확정', isNew: true, d: '11-30' },
    { id: 'B7', date: '12-06', n: 1, sex: '여', m: '임○○', nights: 1, pick: '', req: '', room: '', st: '확정', isNew: false, d: '11-25' },
    { id: 'B8', date: '12-06', n: 2, sex: '남', m: '오○○', nights: 2, pick: '10:30 은잔골 터미널', req: '자전거 보관', room: '', st: '확정', isNew: true, d: '11-30' }
  ];
}
var ROOMS = [['R1', '1호실', 2], ['R2', '2호실', 3], ['R3', '3호실', 3], ['R4', '4호실', 2]];
var STAY_PRICE = 40000;
function stayAmt(b) { return b.n * b.nights * STAY_PRICE; }

function mkInq() {
  return [
    { id: 'Q-208', cat: '상품', t: '첫물 우전 유통기한과 보관 방법', m: '김○○', d: '11-29', age: 1, st: '미답변', body: '선물용으로 두 개를 사려고 하는데 받는 날로부터 유통기한이 얼마나 남는지, 냉장 보관이 필요한지 궁금합니다.' },
    { id: 'Q-207', cat: '숙소', t: '픽업 시간 변경 가능 여부', m: '박○○', d: '11-30', age: 0, st: '미답변', body: '12-05 15:10 터미널 픽업으로 예약했는데 버스가 늦어 16:00쯤 도착할 것 같습니다. 픽업 시간을 바꿀 수 있을까요?' },
    { id: 'Q-206', cat: '상품', t: '배송지 변경 요청', m: '이○○', d: '11-30', age: 0, st: '미답변', body: '오늘 아침 주문한 건의 받는 주소를 회사로 바꾸고 싶습니다.' },
    { id: 'Q-204', cat: '프로그램', t: '단체 신청(12명) 가능한지 문의', m: '조○○', d: '11-22', age: 8, st: '미답변', body: '마을 부녀회 12명이 함께 찻자리 입문에 참여하고 싶습니다. 별도 회차를 열어 주실 수 있는지요.' },
    { id: 'Q-203', cat: '제안', t: '카페 납품 제안드립니다', m: '장○○', d: '11-20', age: 10, st: '미답변', file: '납품제안서.pdf', body: '읍내에서 카페를 운영하고 있습니다. 발효차와 다식을 정기 납품받고 싶어 제안서를 첨부합니다.' },
    { id: 'Q-202', cat: '상품', t: '선물 포장 추가 가능할까요', m: '윤○○', d: '11-27', age: 3, st: '처리 중', body: '주문 건에 선물 포장과 메시지 카드를 넣을 수 있는지 궁금합니다.' },
    { id: 'Q-199', cat: '숙소', t: '예약 취소 시 환불 규정', m: '한○○', d: '11-25', age: 5, st: '답변 완료', body: '일정이 바뀔 수 있어 취소 규정을 먼저 알고 싶습니다.', answer: '이용 7일 전까지 전액, 3~6일 전 50%, 2일 전부터는 환불되지 않습니다.' },
    { id: 'Q-195', cat: '제안', t: '마을 축제 부스 협업', m: '권○○', d: '11-18', age: 12, st: '답변 완료', file: '부스배치안.pdf', body: '다음 봄 마을 축제에 차 시음 부스를 함께 열면 어떨까 합니다.', answer: '좋은 제안 감사합니다. 1월 중 일정 확정 뒤 다시 연락드리겠습니다.' }
  ].map(function (q) { q.log = q.answer ? [['11-' + (parseInt(q.d.slice(3), 10) + 1), '알림톡', '성공']] : []; return q; });
}
function mkMembers() {
  var raw = [
    ['M-1012', '강○○', '회원', '2026-02-14', '정상', '2026-02-14 10:12'],
    ['M-1017', '최○○', '회원', '2026-03-02', '정상', '2026-03-02 14:10'],
    ['M-1029', '윤○○', '회원', '2026-04-11', '정상', ''],
    ['M-1031', '김○○', '모임장', '2026-04-20', '정상', '2026-04-20 09:41'],
    ['M-1040', '한○○', '회원', '2026-05-08', '정상', '2026-05-08 21:03'],
    ['M-1045', '이○○', '회원', '2026-06-01', '정상', '2026-06-01 11:27'],
    ['M-1052', '박○○', '회원', '2026-06-19', '정상', ''],
    ['M-1063', '정○○', '모임장', '2026-07-03', '정상', '2026-07-03 16:55'],
    ['M-1066', '서○○', '회원', '2026-07-22', '정지', '2026-07-22 08:30'],
    ['M-1074', '김○○', '회원', '2026-08-30', '정상', '2026-08-30 13:18'],
    ['M-1088', '오○○', '회원', '2026-10-15', '정상', '2026-10-15 19:44'],
    ['M-0003', '김○○', '운영진', '2026-01-05', '정상', '']
  ];
  return raw.map(function (r) { return { id: r[0], n: r[1], g: r[2], d: r[3], st: r[4], mk: r[5] }; });
}
function mkLog() {
  return [
    { at: '11-30 09:52', kind: '주문 완료', to: '김○○', ch: '알림톡', res: '성공' },
    { at: '11-30 09:14', kind: '주문 완료', to: '이○○', ch: '알림톡', res: '성공' },
    { at: '11-29 19:02', kind: '발송 안내', to: '한○○', ch: '알림톡 실패 → 문자 대체', res: '성공', why: '알림톡 미수신 설정' },
    { at: '11-29 15:10', kind: '주문 완료', to: '김○○', ch: '알림톡', res: '성공' },
    { at: '11-28 18:00', kind: '프로그램 확정', to: '찻자리 입문 신청자 7명', ch: '알림톡', res: '성공' },
    { at: '11-27 09:10', kind: '환불 완료', to: '강○○', ch: '알림톡', res: '성공' }
  ];
}
function mkDeploys() {
  return [
    { v: 'v1.4.2', d: '11-29 14:30', t: '숙소 예약 확정 문자에 픽업 시각 추가', test: true, st: '운영 중' },
    { v: 'v1.4.1', d: '11-27 11:05', t: '주문 목록에 입금 대기 자동 취소 시각 표시', test: true, st: '이전' },
    { v: 'v1.4.0', d: '11-25 10:40', t: '프로그램 회차 동시 신청 잠금, 결제 승인 확인 재시도 3회', test: true, st: '이전' },
    { v: 'v1.3.9', d: '11-21 16:20', t: '문의 답변 등록 시 알림 발송 기록 저장', test: true, st: '이전' },
    { v: 'v1.3.8', d: '11-18 15:00', t: '권한 시험 21개 기능 자동 실행을 배포 절차에 추가', test: true, st: '이전' }
  ];
}
var AZ_ROLES = ['비회원', '회원', '모임장', '운영진', '대표'];
var AZ = [
  ['상품 목록 보기', 'GET /api/products', '11111'],
  ['주문·결제 요청', 'POST /api/orders', '01111'],
  ['내 주문 보기', 'GET /api/orders/mine', '01111'],
  ['다른 회원 주문 보기', 'GET /api/orders/{id}', '00011'],
  ['주문 취소·환불 처리', 'POST /api/orders/{id}/refund', '00011'],
  ['내 비밀글 열기', 'GET /api/inquiries/mine/{id}', '01111'],
  ['다른 회원의 비밀글 열기', 'GET /api/inquiries/{id}', '00011'],
  ['문의 답변 등록', 'POST /api/inquiries/{id}/answer', '00011'],
  ['프로그램 신청', 'POST /api/sessions/{id}/apply', '01111'],
  ['모임장 전용 프로그램 신청', 'POST /api/sessions/{id}/apply?leader', '00111'],
  ['회차·정원 수정', 'PATCH /api/sessions/{id}', '00011'],
  ['숙소 방 배정', 'PUT /api/stays/{id}/room', '00011'],
  ['모임 회원 명단 보기', 'GET /api/groups/{id}/members', '00111'],
  ['장소 등록 요청', 'POST /api/places', '01111'],
  ['장소·모임 승인', 'POST /api/approvals/{id}', '00011'],
  ['이력서 내려받기', 'GET /api/applications/{id}/resume', '00011'],
  ['회원 등급 변경', 'PATCH /api/members/{id}/grade', '00011'],
  ['수신 동의자 문자 발송', 'POST /api/messages/broadcast', '00011'],
  ['매출·정산 조회', 'GET /api/admin/sales', '00001'],
  ['회원 명단 내려받기', 'GET /api/admin/members/export', '00001'],
  ['직전 버전으로 되돌리기', 'POST /api/admin/deploys/rollback', '00001']
];
var AZ_MISS = 15; // 이력서 내려받기 행에서 회원이 허용되는 누락 예시
function mkApprovals() {
  return [
    { id: 'A-31', type: '장소', t: '돌담길 찻집 (은잔골 윗마을)', by: '김○○', d: '11-28', st: '대기' },
    { id: 'A-30', type: '장소', t: '느티나무 정자 쉼터', by: '정○○', d: '11-27', st: '대기' },
    { id: 'A-29', type: '모임', t: '새벽 찻자리 모임 (정원 8명)', by: '김○○', d: '11-26', st: '대기' },
    { id: 'A-28', type: '모임', t: '다식 연구 모임', by: '정○○', d: '11-20', st: '승인' }
  ];
}
var TEMPLATES = [
  ['주문 완료', '#{이름}님, 잎결 주문 #{주문번호}이 결제되었습니다. 발송되면 송장번호를 알려 드립니다.'],
  ['발송 안내', '#{이름}님, 주문하신 상품이 발송되었습니다. 송장번호 #{송장번호}'],
  ['프로그램 확정', '#{이름}님, #{프로그램} #{회차} 신청이 확정되었습니다. 시작 30분 전까지 와 주세요.'],
  ['폐강 안내', '#{이름}님, #{프로그램} #{회차}이 최소 인원에 미달해 열리지 않습니다. 결제 금액 #{금액}은 전액 환불됩니다.'],
  ['문의 답변', '#{이름}님, 남기신 문의에 답변이 등록되었습니다. 마이페이지에서 확인해 주세요.']
];

/* ---------------- 상태 ---------------- */
var S;
function init() {
  S = {
    role: 'owner', route: 'home', min: 20,
    orders: mkOrders(), progs: mkPrograms(), stays: mkStays(), inq: mkInq(), members: mkMembers(),
    log: mkLog(), deploys: mkDeploys(), approvals: mkApprovals(), tpl: TEMPLATES.map(function (t) { return t.slice(); }),
    pays: [], refunds: [],
    ofilter: '전체', osel: null, refundAmt: '', refundWhy: '상품 일부 파손', inv: '', oerr: '',
    psel: null, stayDate: '12-05', qfilter: '전체', qsel: null, ans: '', qerr: '',
    mq: '', period: 'month', azMiss: false, azRun: '11-30 06:00', azRunning: false,
    target: 'mk', sendAt: 'now', msg: '[잎결] 12월 첫물 우전 예약 판매를 시작합니다. 수신 거부는 마이페이지에서 할 수 있습니다.',
    guideOpen: !mobile(), guideCur: -1, modal: null, busy: false
  };
  S.orders.forEach(function (o) {
    if (o.st !== '입금 대기') S.pays.push({ d: o.at.slice(0, 5), kind: '상품', ref: o.id, method: o.pay, amt: total(o) });
  });
  S.refunds.push({ d: '11-27', kind: '상품', ref: 'OD-1126-009', who: '강○○', method: '카드', amt: 102000, why: '발송 전 고객 취소' });
  S.progs.forEach(function (p) { p.ses.forEach(function (s) { s.apps.forEach(function (a) { S.pays.push({ d: a.d, kind: '프로그램', ref: s.id, method: a.method, amt: p.price }); }); }); });
  S.stays.forEach(function (b, i) { S.pays.push({ d: b.d, kind: '숙소', ref: b.id, method: METHODS[i % 4], amt: stayAmt(b) }); });
}
function now() { S.min++; return '11-30 10:' + String(S.min).padStart(2, '0'); }
function prog(id) { return S.progs.filter(function (p) { return p.id === id; })[0]; }
function ses(id) { var r = null; S.progs.forEach(function (p) { p.ses.forEach(function (s) { if (s.id === id) r = s; }); }); return r; }
function conf(s) { return s.apps.filter(function (a) { return a.st === '확정'; }).length; }
function order(id) { return S.orders.filter(function (o) { return o.id === id; })[0]; }
function unans() { return S.inq.filter(function (q) { return q.st !== '답변 완료'; }); }
function owner() { return S.role === 'owner'; }

/* ---------------- 공통 동작 ---------------- */
var toastT;
function toast(msg, err) {
  var t = $('#toast');
  t.className = 'toast' + (err ? ' err' : '');
  t.innerHTML = ic(err ? 'alert' : 'check') + '<span>' + msg + '</span>';
  t.hidden = false;
  clearTimeout(toastT);
  toastT = setTimeout(function () { t.hidden = true; }, 2400);
}
function busyOn(text) { S.busy = true; $('#busyT').textContent = text; $('#busy').hidden = false; document.body.classList.add('is-busy'); }
function busyOff() { S.busy = false; $('#busy').hidden = true; document.body.classList.remove('is-busy'); }
function run(text, ms, fn) {
  if (S.busy) return;
  busyOn(text);
  setTimeout(function () {
    var r = fn();
    busyOff(); render();
    if (r) toast(r.msg || r, !!r.err);
  }, ms);
}
function go(route) { if (location.hash !== '#' + route) location.hash = route; else render(); }

/* ---------------- 매출 계산 ---------------- */
function salesData() {
  var from = S.period === 'week' ? '11-24' : '11-01';
  var pays = S.pays.filter(function (p) { return p.d >= from; });
  var refs = S.refunds.filter(function (r) { return r.d >= from; });
  var gross = pays.reduce(function (s, p) { return s + p.amt; }, 0);
  var ref = refs.reduce(function (s, r) { return s + r.amt; }, 0);
  var net = gross - ref;
  var fee = Math.floor(net * 33 / 1000);
  var by = {};
  ['카드', '간편결제', '가상계좌'].forEach(function (m) { by[m] = { cnt: 0, gross: 0, ref: 0 }; });
  pays.forEach(function (p) { by[p.method].cnt++; by[p.method].gross += p.amt; });
  refs.forEach(function (r) { by[r.method].ref += r.amt; });
  var kinds = {};
  ['상품', '프로그램', '숙소'].forEach(function (k) { kinds[k] = { gross: 0, ref: 0 }; });
  pays.forEach(function (p) { kinds[p.kind].gross += p.amt; });
  refs.forEach(function (r) { kinds[r.kind].ref += r.amt; });
  return { gross: gross, ref: ref, net: net, fee: fee, settle: net - fee, by: by, kinds: kinds, refs: refs, cnt: pays.length };
}

/* ---------------- 메뉴 ---------------- */
var NAV = [
  ['home', '첫 화면', 'home', '운영'], ['orders', '주문·환불', 'cart', ''], ['programs', '프로그램 회차', 'cal', ''],
  ['stay', '숙소 예약·방 배정', 'bed', ''], ['inquiry', '문의·제안', 'msg', ''], ['members', '회원', 'users', ''],
  ['notify', '문자·알림', 'bell', ''], ['sales', '매출·정산', 'chart', '대표'],
  ['authz', '권한 시험 결과', 'shield', '점검'], ['changes', '변경 이력', 'hist', '']
];
function renderNav() {
  var r = S.route === 'approvals' ? 'home' : S.route;
  var h = '';
  NAV.forEach(function (n) {
    if (n[0] === 'sales' && !owner()) return;
    if (n[3] && n[3] !== '대표') h += '<div class="grp">' + n[3] + '</div>';
    var cnt = '';
    if (n[0] === 'inquiry') cnt = '<span class="cnt">' + unans().length + '</span>';
    if (n[0] === 'orders') cnt = '<span class="cnt">' + S.orders.filter(function (o) { return o.st === '결제 완료'; }).length + '</span>';
    if (n[0] === 'sales') cnt = '<span class="own">대표 전용</span>';
    h += '<a href="#' + n[0] + '" data-nav="' + n[0] + '"' + (r === n[0] ? ' aria-current="page"' : '') + '>' + ic(n[2]) + '<span>' + n[1] + '</span>' + cnt + '</a>';
  });
  $('#nav').innerHTML = h;
  var cur = $('#nav a[aria-current]'); if (cur && mobile()) $('#nav').scrollLeft = cur.offsetLeft - 40;
  document.querySelectorAll('.roles button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.id === S.role ? 'true' : 'false'); });
}

/* ---------------- 화면: 첫 화면 ---------------- */
function vHome() {
  var newO = S.orders.filter(function (o) { return o.st === '결제 완료'; }).length;
  var newB = S.stays.filter(function (b) { return b.isNew && b.st === '확정'; }).length;
  var un = unans(); var old = un.filter(function (q) { return q.age >= 7; }).length;
  var ap = S.approvals.filter(function (a) { return a.st === '대기'; }).length;
  var wait = S.orders.filter(function (o) { return o.st === '입금 대기'; });
  var under = []; S.progs.forEach(function (p) { p.ses.forEach(function (s) { if (s.st === '모집 중' && conf(s) < p.min) under.push([p, s]); }); });
  var failN = S.log.filter(function (l) { return l.ch.indexOf('실패') >= 0; }).length;
  var h = '<div class="ph"><div><h1>첫 화면</h1><p>오늘 처리할 일을 한눈에 봅니다. 숫자를 누르면 해당 목록으로 이동합니다.</p></div></div>';
  h += '<div class="kpis" id="kpi">' +
    kpi('neworder', 'cart', '새 주문', newO, '건', '결제 완료 · 배송 준비 전', 'orders', '결제 완료') +
    kpi('newbook', 'bed', '새 예약', newB, '건', '숙소 · 확인 전 예약', 'stay') +
    kpi('unans', 'msg', '미답변 문의', un.length, '건', old ? '7일 넘은 문의 ' + old + '건' : '7일 넘은 문의 없음', 'inquiry', '미답변', old > 0) +
    kpi('approve', 'pin', '승인 대기 장소·모임', ap, '건', '장소 등록 요청·모임 개설', 'approvals') + '</div>';
  h += '<div class="cols"><div>';
  h += '<section class="pn"><div class="pn-h"><h2>' + ic('clock') + '입금 대기 자동 취소 예정</h2><span class="small muted">입금 기한 주문 후 48시간, 지나면 서버가 자동 취소</span></div><div class="pn-b flush"><div class="tw"><table class="tbl"><thead><tr><th>주문번호</th><th>회원</th><th class="num">금액</th><th>자동 취소 예정</th></tr></thead><tbody>';
  if (!wait.length) h += '<tr><td class="full" colspan="4"><span class="muted">입금 대기 주문이 없습니다.</span></td></tr>';
  wait.forEach(function (o) { h += '<tr class="click" data-act="openOrder" data-id="' + o.id + '"><td data-l="주문번호">' + o.id + '</td><td data-l="회원">' + o.m + '</td><td data-l="금액" class="num">' + won(total(o)) + '</td><td data-l="자동 취소 예정">' + o.due + ' <span class="small ' + (o.left.indexOf('6시간') === 0 ? 'lb warn' : 'muted') + '">' + o.left + ' 남음</span></td></tr>'; });
  h += '</tbody></table></div></div></section>';
  h += '<section class="pn"><div class="pn-h"><h2>' + ic('cal') + '인원 미달 회차</h2><span class="small muted">시작 3일 전까지 최소 인원 미달이면 폐강 검토</span></div><div class="pn-b flush"><div class="tw"><table class="tbl"><thead><tr><th>프로그램</th><th>회차</th><th class="num">신청/최소</th><th></th></tr></thead><tbody>';
  if (!under.length) h += '<tr><td class="full" colspan="4"><span class="muted">인원 미달 회차가 없습니다.</span></td></tr>';
  under.forEach(function (x) { h += '<tr><td data-l="프로그램">' + x[0].name + '</td><td data-l="회차">' + x[1].date + '</td><td data-l="신청/최소" class="num">' + conf(x[1]) + ' / ' + x[0].min + '명</td><td class="full" style="text-align:right"><button class="btn sm" data-act="openSes" data-id="' + x[1].id + '">회차 보기</button></td></tr>'; });
  h += '</tbody></table></div></div></section>';
  h += '</div><div>';
  h += '<section class="pn"><div class="pn-h"><h2>' + ic('shield') + '오늘 새벽 권한 시험</h2><a class="lnk" href="#authz">결과 보기</a></div><div class="pn-b"><div class="az-sum">' + azSummaryHtml() + '</div></div></section>';
  h += '<section class="pn"><div class="pn-h"><h2>' + ic('bell') + '최근 알림 발송</h2><a class="lnk" href="#notify">발송 기록</a></div><div class="pn-b flush"><ul class="hist" style="padding:6px 14px">';
  S.log.slice(0, 4).forEach(function (l) { h += '<li><span class="t">' + l.at.slice(6) + '</span><span>' + l.kind + ' · ' + l.to + ' ' + chLabel(l) + '</span></li>'; });
  h += '</ul></div></section>';
  if (failN) h += '<div class="note warn">' + ic('alert') + '<span>알림톡 실패 ' + failN + '건은 문자로 대체 발송했습니다. 대체 발송 비용은 문자 단가로 계산됩니다.</span></div>';
  h += '</div></div>';
  return h;
}
function kpi(k, icon, label, v, unit, s, route, filter, bad) {
  return '<button class="kpi" data-k="' + k + '" data-act="kpi" data-id="' + route + '" data-f="' + (filter || '') + '"><span class="k">' + ic(icon) + label + '</span><span class="v">' + v + '<small>' + unit + '</small></span><span class="s' + (bad ? ' bad' : '') + '">' + s + '</span><span class="go">목록 보기</span></button>';
}
function chLabel(l) { return l.ch.indexOf('실패') >= 0 ? lb('알림톡 실패 → 문자 대체', 'warn') : lb(l.ch, l.res === '성공' ? 'ok' : 'bad'); }

/* ---------------- 화면: 승인 대기 ---------------- */
function vApprovals() {
  var list = S.approvals;
  var h = '<div class="ph"><div><h1>승인 대기 장소·모임</h1><p>회원이 지도에 올린 장소와 새 모임은 운영진이 승인해야 공개됩니다. 2차 범위 화면의 목록 예시입니다.</p></div><div class="ph-act"><a class="btn" href="#home">' + ic('back') + '첫 화면</a></div></div>';
  h += '<section class="pn"><div class="pn-b flush"><div class="tw"><table class="tbl"><thead><tr><th>번호</th><th>구분</th><th>내용</th><th>요청</th><th>상태</th><th></th></tr></thead><tbody>';
  list.forEach(function (a) {
    h += '<tr><td data-l="번호">' + a.id + '</td><td data-l="구분">' + a.type + '</td><td data-l="내용">' + a.t + '</td><td data-l="요청">' + a.by + ' · ' + a.d + '</td><td data-l="상태">' + lb(a.st, a.st === '대기' ? 'warn' : a.st === '승인' ? 'ok' : 'nt') + '</td><td class="full"><div class="acts" style="justify-content:flex-end">' +
      (a.st === '대기' ? '<button class="btn sm pri" data-act="appr" data-id="' + a.id + '|승인" data-tip="승인">' + ic('check') + '<span class="bt-t">승인</span></button><button class="btn sm" data-act="appr" data-id="' + a.id + '|반려" data-tip="반려">' + ic('x') + '<span class="bt-t">반려</span></button>' : '') + '</div></td></tr>';
  });
  h += '</tbody></table></div></div></section>';
  return h;
}

/* ---------------- 화면: 주문·환불 ---------------- */
var OST = ['전체', '결제 완료', '입금 대기', '배송 준비', '발송', '취소'];
function stLb(st, o) {
  var k = { '결제 완료': 'info', '입금 대기': 'warn', '배송 준비': 'nt', '발송': 'ok', '취소': 'bad' }[st] || 'nt';
  var x = lb(st, k);
  if (o && o.refunded && o.st !== '취소') x += ' ' + lb('부분 환불', 'bad');
  return x;
}
function vOrders() {
  var list = S.orders.filter(function (o) { return S.ofilter === '전체' || o.st === S.ofilter; });
  var sel = S.osel ? order(S.osel) : null;
  var h = '<div class="ph"><div><h1>주문·환불</h1><p>결제 승인 금액은 서버가 결제 대행사에 다시 확인한 뒤 주문으로 저장합니다.</p></div><div class="ph-act">' +
    FARMS.map(function (f) { var n = S.orders.filter(function (o) { return o.farm === f && (o.st === '결제 완료' || o.st === '배송 준비'); }).length; return '<button class="btn" data-act="farmDown" data-id="' + f + '">' + ic('down') + f + ' 직송 ' + n + '건</button>'; }).join('') + '</div></div>';
  if (mobile() && sel) return h + orderDetail(sel);
  h += '<div class="cols"><section class="pn"><div class="tabs" role="tablist">';
  OST.forEach(function (s) { var c = s === '전체' ? S.orders.length : S.orders.filter(function (o) { return o.st === s; }).length; h += '<button role="tab" data-act="ofilter" data-id="' + s + '" aria-selected="' + (S.ofilter === s) + '">' + s + '<span class="c">' + c + '</span></button>'; });
  h += '</div>';
  if (!list.length) {
    h += emptyHtml('cart', S.ofilter + ' 주문이 없습니다', '다른 상태의 주문을 보려면 전체로 돌아갑니다.', '전체 주문 보기', 'ofilter', '전체');
  } else {
    h += '<div class="tw"><table class="tbl" id="orderTbl"><thead><tr><th>주문번호·일시</th><th>회원</th><th>상품·수령</th><th class="num">결제 금액</th><th>상태</th></tr></thead><tbody>';
    list.forEach(function (o) {
      h += '<tr class="click' + (sel && sel.id === o.id ? ' on' : '') + '" data-act="osel" data-id="' + o.id + '"><td data-l="주문번호" class="nowrap">' + o.id + '<span class="sub">' + o.at + '</span></td><td data-l="회원" class="nowrap">' + o.m + '</td><td data-l="상품" class="prod">' + itemsText(o) + '<span class="sub">' + o.recv + (o.farm ? ' · ' + o.farm : '') + '</span></td><td data-l="결제 금액" class="num">' + won(total(o)) + '<span class="sub">' + o.pay + '</span></td><td data-l="상태" class="nowrap">' + stLb(o.st, o) + (o.st === '입금 대기' ? '<span class="sub">' + o.due + ' 자동 취소</span>' : '') + '</td></tr>';
    });
    h += '</tbody></table></div>';
  }
  h += '</section><div>' + (sel ? orderDetail(sel) : '<section class="pn">' + emptyHtml('cart', '주문을 고르세요', '목록에서 주문을 누르면 송장 입력, 방문수령, 취소·환불을 처리할 수 있습니다.') + '</section>') + '</div></div>';
  return h;
}
function orderDetail(o) {
  var t = total(o), left = t - o.refunded;
  var h = '';
  if (mobile()) h += '<button class="btn back" data-act="osel" data-id="">' + ic('back') + '주문 목록</button>';
  h += '<section class="pn" id="orderDetail"><div class="pn-h"><h2>' + o.id + '</h2><span>' + stLb(o.st, o) + '</span></div><div class="pn-b">';
  h += '<dl class="dl"><dt>회원</dt><dd>' + o.m + ' (' + o.mid + ')</dd><dt>주문일시</dt><dd>' + o.at + '</dd><dt>결제수단</dt><dd>' + o.pay + (o.pay === '가상계좌' ? ' · 예시은행 902 1045 1288 (가상)' : '') + '</dd><dt>수령 방식</dt><dd>' + o.recv + (o.farm ? ' · ' + o.farm + ' 현지직송' : '') + '</dd></dl>';
  h += '<div class="sec"><div class="tw"><table class="tbl keep"><thead><tr><th>상품</th><th class="num">수량</th><th class="num">금액</th></tr></thead><tbody>';
  o.items.forEach(function (it) { h += '<tr><td>' + PRODUCTS[it[0]][0] + '</td><td class="num">' + it[1] + '</td><td class="num">' + won(PRODUCTS[it[0]][1] * it[1]) + '</td></tr>'; });
  h += '<tr><td>배송비</td><td></td><td class="num">' + won(shipFee(o)) + '</td></tr></tbody></table></div>';
  h += '<div class="amt" id="orderAmt" style="margin-top:8px"><span>결제 금액</span><b data-v="paid">' + won(t) + '</b><span>환불 누계</span><b data-v="refunded">' + won(o.refunded) + '</b><span>환불 가능 잔액</span><b data-v="left">' + won(left) + '</b></div></div>';
  // 상태별 처리
  h += '<div class="sec"><h3>' + ic('truck') + '처리</h3>';
  if (o.st === '입금 대기') h += '<div class="note warn">' + ic('clock') + '<span>입금 기한 <b>' + o.due + '</b>까지 입금되지 않으면 서버 스케줄러가 자동 취소합니다. (' + o.left + ' 남음)</span></div>';
  if (o.st === '결제 완료') h += '<button class="btn pri" data-act="toReady" data-id="' + o.id + '">배송 준비로 변경</button>';
  if (o.st === '배송 준비' && o.recv !== '방문수령') {
    h += '<label class="field"><span>송장번호 (숫자 12자리)</span><div class="row"><input class="inp" id="invInp" data-bind="inv" inputmode="numeric" placeholder="예: 6821 4410 9937" value="' + esc(S.inv) + '"><button class="btn pri" data-act="ship" data-id="' + o.id + '">발송 처리</button></div>' + (S.oerr === 'inv' ? '<span class="err">송장번호는 숫자 12자리입니다.</span>' : '') + '</label>';
  }
  if (o.st === '배송 준비' && o.recv === '방문수령') h += '<button class="btn pri" data-act="pickup" data-id="' + o.id + '">방문수령 완료</button> <span class="small muted">매장에서 주문번호와 이름 확인 뒤 누릅니다.</span>';
  if (o.st === '발송') h += '<p class="small muted" style="margin:0">' + (o.recv === '방문수령' ? '방문수령 완료' : '송장 ' + o.inv + ' · 발송 안내 알림 발송') + '</p>';
  if (o.st === '취소') h += '<p class="small muted" style="margin:0">취소된 주문입니다.</p>';
  h += '</div>';
  if ((o.st !== '입금 대기') && left > 0) {
    h += '<div class="sec" id="refundBox"><h3>' + ic('undo') + '취소·환불</h3>' +
      '<div class="row"><label class="field" style="flex:1;min-width:130px"><span>환불 금액(원)</span><input class="inp" id="refundAmt" data-bind="refundAmt" inputmode="numeric" placeholder="' + left + '" value="' + esc(S.refundAmt) + '"></label>' +
      '<label class="field" style="flex:1;min-width:150px"><span>사유</span><select class="inp" data-bind="refundWhy">' + ['상품 일부 파손', '고객 변심', '품절', '배송 지연'].map(function (w) { return '<option' + (S.refundWhy === w ? ' selected' : '') + '>' + w + '</option>'; }).join('') + '</select></label></div>' +
      (S.oerr === 'amt' ? '<p class="err">1원 이상, 환불 가능 잔액 ' + won(left) + ' 이하로 입력하세요.</p>' : '') +
      '<div class="row"><button class="btn dan" data-act="refund" data-id="' + o.id + '">' + ic('undo') + '환불 처리</button><span class="small muted">비워 두면 잔액 전체 환불(주문 취소)</span></div></div>';
  }
  h += '<div class="sec"><h3>' + ic('hist') + '처리 이력</h3><ul class="hist" id="orderHist">';
  o.hist.forEach(function (x) { h += '<li><span class="t">' + (x[0] || '') + '</span><span>' + x[1] + '</span></li>'; });
  h += '</ul>' + (o.refunded && owner() ? '<p class="small" style="margin:8px 0 0"><a class="lnk" href="#sales">매출·정산에서 반영 확인</a></p>' : '') + '</div>';
  h += '</div></section>';
  return h;
}
function emptyHtml(icon, title, text, btn, act, id) {
  return '<div class="empty">' + ic(icon) + '<b>' + title + '</b><span class="small">' + text + '</span>' + (btn ? '<button class="btn" data-act="' + act + '" data-id="' + (id || '') + '">' + btn + '</button>' : '') + '</div>';
}

/* ---------------- 화면: 프로그램 ---------------- */
function sesLb(s, p) {
  if (s.st === '폐강') return lb('폐강', 'bad');
  if (s.st === '마감') return lb('마감', 'nt');
  if (conf(s) < p.min) return lb('인원 미달', 'warn');
  return lb('모집 중', 'ok');
}
function vPrograms() {
  var sel = S.psel ? ses(S.psel) : null;
  var h = '<div class="ph"><div><h1>프로그램 회차와 정원</h1><p>정원은 서버가 회차 단위로 잠금을 걸어 지킵니다. 화면에서 남은 자리를 계산하지 않습니다.</p></div><div class="ph-act"><button class="btn pri" data-act="simRun" data-id="S1"' + (ses('S1').sim || ses('S1').st !== '모집 중' ? ' disabled' : '') + '>' + ic('users2') + '동시 신청 시연</button></div></div>';
  if (mobile() && sel) return h + sesDetail(sel);
  h += '<div class="cols"><div>';
  S.progs.forEach(function (p) {
    h += '<section class="pn"><div class="pn-h"><h2>' + ic('cal') + p.name + '</h2><span class="small muted">' + won(p.price) + ' · 최소 ' + p.min + '명</span></div><div class="tw"><table class="tbl"><thead><tr><th>회차</th><th class="num">정원</th><th class="num">신청</th><th class="num">남은 자리</th><th>상태</th></tr></thead><tbody>';
    p.ses.forEach(function (s) {
      var c = conf(s), left = s.st === '폐강' ? 0 : s.cap - c;
      h += '<tr class="click' + (sel && sel.id === s.id ? ' on' : '') + '" data-act="psel" data-id="' + s.id + '" data-ses="' + s.id + '"><td data-l="회차" class="nowrap">' + s.date + '</td><td data-l="정원" class="num">' + s.cap + '</td><td data-l="신청" class="num" data-v="cnt">' + c + '</td><td data-l="남은 자리" class="num"><b data-v="left">' + left + '</b></td><td data-l="상태">' + sesLb(s, p) + '</td></tr>';
    });
    h += '</tbody></table></div></section>';
  });
  h += '</div><div>' + (sel ? sesDetail(sel) : '<section class="pn">' + emptyHtml('cal', '회차를 고르세요', '회차를 누르면 신청자 목록과 폐강·일괄 환불을 처리할 수 있습니다. 위의 동시 신청 시연은 남은 자리 1인 회차로 진행합니다.') + '</section>') + '</div></div>';
  return h;
}
function sesDetail(s) {
  var p = prog(s.pid), c = conf(s);
  var h = '';
  if (mobile()) h += '<button class="btn back" data-act="psel" data-id="">' + ic('back') + '회차 목록</button>';
  h += '<section class="pn" id="sesDetail"><div class="pn-h"><h2>' + p.name + ' · ' + s.date + '</h2>' + sesLb(s, p) + '</div><div class="pn-b">';
  h += '<dl class="dl"><dt>정원</dt><dd>' + s.cap + '명 (최소 ' + p.min + '명)</dd><dt>신청 확정</dt><dd>' + c + '명</dd><dt>남은 자리</dt><dd><b id="sesLeft">' + (s.st === '폐강' ? 0 : s.cap - c) + '</b></dd><dt>참가비</dt><dd>' + won(p.price) + '</dd></dl>';
  if (s.sim) {
    var steps = [
      ['신○○', '10:21:04.112', '신청 요청 도착 — 화면에 보이던 남은 자리 1'],
      ['권○○', '10:21:04.118', '6ms 뒤 신청 요청 도착 — 같은 화면, 같은 남은 자리 1'],
      ['서버', '10:21:04.113', '회차 ' + s.id + ' 자리 행을 잠금, 먼저 도착한 신○○ 요청부터 처리'],
      ['신○○', '10:21:04.140', '자리 확보 → 결제 승인 금액 ' + won(p.price) + ' 서버 재확인 → ' + lb('신청 확정', 'ok')],
      ['권○○', '10:21:04.141', '잠금이 풀린 뒤 남은 자리 0 확인 → ' + lb('정원 마감', 'bad') + ' 응답, 결제창을 열지 않음'],
      ['결과', '', '신청 ' + c + '/' + s.cap + ', 남은 자리 0, 회차 상태 마감. 정원을 넘는 신청은 생기지 않습니다.']
    ];
    h += '<div class="sec"><h3>' + ic('users2') + '동시 신청 처리 과정</h3><ol class="sim" id="simSteps">';
    steps.slice(0, s.sim).forEach(function (x) { h += '<li><span class="who">' + x[0] + ' <span class="t">' + x[1] + '</span></span><span>' + x[2] + '</span></li>'; });
    h += '</ol></div>';
  }
  h += '<div class="sec"><h3>' + ic('users') + '신청자</h3><div class="tw"><table class="tbl keep" id="appTbl"><thead><tr><th>이름</th><th>결제</th><th>상태</th></tr></thead><tbody>';
  s.apps.forEach(function (a) { h += '<tr><td>' + a.n + ' <span class="small muted">' + a.mid + '</span></td><td>' + (a.st === '정원 마감' ? '-' : a.method) + '</td><td>' + lb(a.st, a.st === '확정' ? 'ok' : a.st === '환불 완료' ? 'nt' : 'bad') + '</td></tr>'; });
  h += '</tbody></table></div></div>';
  if (s.st === '모집 중' && c < p.min) {
    h += '<div class="sec"><div class="note warn">' + ic('alert') + '<span>최소 ' + p.min + '명에 ' + (p.min - c) + '명 모자랍니다. 폐강하면 신청자 ' + c + '명 결제 ' + won(c * p.price) + '을 일괄 환불하고 폐강 안내를 보냅니다.</span></div><button class="btn dan" data-act="closeAsk" data-id="' + s.id + '">' + ic('ban') + '폐강과 일괄 환불</button></div>';
  }
  if (s.st === '폐강') h += '<div class="sec"><div class="note">' + ic('info') + '<span>폐강 처리됨. 신청자 전원 환불, 폐강 안내 알림 발송 기록은 문자·알림에서 확인합니다.</span></div></div>';
  h += '</div></section>';
  return h;
}

/* ---------------- 화면: 숙소 ---------------- */
function roomOcc(rid, date) { return S.stays.filter(function (b) { return b.room === rid && b.date === date && b.st === '확정'; }); }
function vStay() {
  var date = S.stayDate;
  var list = S.stays.filter(function (b) { return b.date === date; });
  var h = '<div class="ph"><div><h1>숙소 예약과 방 배정</h1><p>잎결 머묾채 4실 · 2~3인 1실. 예약을 방으로 끌어다 놓거나, 방 선택에서 고릅니다.</p></div></div>';
  h += '<section class="pn"><div class="tabs" role="tablist">';
  ['12-05', '12-06'].forEach(function (d) { var n = S.stays.filter(function (b) { return b.date === d && b.st === '확정'; }).length; h += '<button role="tab" data-act="stayDate" data-id="' + d + '" aria-selected="' + (date === d) + '">' + d + (d === '12-05' ? '(금)' : '(토)') + ' 입실<span class="c">' + n + '</span></button>'; });
  h += '</div><div class="tw"><table class="tbl" id="stayTbl"><thead><tr><th></th><th>예약자</th><th class="num">인원</th><th>성별</th><th class="num">박 수</th><th>픽업</th><th>요청 사항</th><th>방</th><th></th></tr></thead><tbody>';
  list.forEach(function (b) {
    var cancel = b.st === '취소';
    h += '<tr' + (cancel ? '' : ' draggable="true" class="drag"') + ' data-bid="' + b.id + '"><td class="full" data-l="">' + (cancel ? '' : '<span class="grip" title="끌어서 방에 놓기">' + ic('grip') + '</span>') + '</td><td data-l="예약자">' + b.m + ' <span class="small muted">' + b.id + '</span>' + (b.isNew && !cancel ? ' ' + lb('새 예약', 'info') : '') + '</td><td data-l="인원" class="num">' + b.n + '명</td><td data-l="성별">' + b.sex + '</td><td data-l="박 수" class="num">' + b.nights + '박</td><td data-l="픽업">' + (b.pick || '<span class="muted">없음</span>') + '</td><td data-l="요청 사항">' + (b.req || '<span class="muted">-</span>') + '</td>';
    if (cancel) h += '<td data-l="방" colspan="2">' + lb('취소', 'bad') + ' <span class="small muted">환불 ' + won(b.refund) + '</span></td>';
    else h += '<td data-l="방"><select class="inp" data-bind="room" data-id="' + b.id + '" aria-label="' + b.m + ' 방 선택" style="min-width:96px"><option value="">미배정</option>' + ROOMS.map(function (r) { return '<option value="' + r[0] + '"' + (b.room === r[0] ? ' selected' : '') + '>' + r[1] + '</option>'; }).join('') + '</select></td><td class="full"><div class="acts" style="justify-content:flex-end"><button class="btn sm dan" data-act="stayCancelAsk" data-id="' + b.id + '" data-tip="예약 취소">' + ic('x') + '<span class="bt-t">예약 취소</span></button></div></td>';
    h += '</tr>';
  });
  h += '</tbody></table></div></section>';
  h += '<div class="cols even"><section class="pn"><div class="pn-h"><h2>' + ic('bed') + date + ' 방 배정</h2><span class="small muted">성별이 섞이면 경고, 정원 초과는 서버가 거부</span></div><div class="pn-b"><div class="rooms" id="rooms">';
  ROOMS.forEach(function (r) {
    var occ = roomOcc(r[0], date), ppl = occ.reduce(function (s, b) { return s + b.n; }, 0);
    var sexes = {}; occ.forEach(function (b) { sexes[b.sex] = 1; });
    var mix = Object.keys(sexes).length > 1;
    h += '<div class="room' + (mix ? ' mix' : '') + '" data-room="' + r[0] + '"><div class="room-h"><b>' + r[1] + '</b><span class="cap' + (ppl >= r[2] ? ' full' : '') + '">' + ppl + ' / ' + r[2] + '명</span></div><div class="room-b">';
    if (!occ.length) h += '<span class="small muted">비어 있음 · 여기로 끌어다 놓기</span>';
    occ.forEach(function (b) { h += '<div class="occ"><span>' + b.m + ' · ' + b.sex + ' ' + b.n + '명</span><button class="btn sm" data-act="unassign" data-id="' + b.id + '" aria-label="' + b.m + ' 배정 빼기">' + ic('x') + '</button></div>'; });
    h += '</div>' + (mix ? '<div class="room-w" data-warn="mix">' + ic('alert') + '<span>성별이 섞여 있습니다. 같은 방 배정이 맞는지 확인하세요.</span></div>' : '') + '</div>';
  });
  h += '</div></div></section>';
  h += '<section class="pn"><div class="pn-h"><h2>' + ic('info') + '예약 취소 환불 규정</h2></div><div class="pn-b flush"><table class="tbl keep"><thead><tr><th>취소 시점</th><th class="num">환불</th></tr></thead><tbody><tr><td>이용 7일 전까지</td><td class="num">100%</td></tr><tr><td>이용 3~6일 전</td><td class="num">50%</td></tr><tr><td>이용 2일 전부터</td><td class="num">환불 없음</td></tr></tbody></table><p class="small muted" style="margin:0;padding:8px 14px">오늘(11-30) 기준 12-05 입실은 5일 전이라 50%, 12-06 입실은 6일 전이라 50%가 적용됩니다. 규정은 설정값으로 바꿀 수 있습니다.</p></div></section></div>';
  return h;
}

/* ---------------- 화면: 문의 ---------------- */
function vInquiry() {
  var list = S.inq.filter(function (q) { return S.qfilter === '전체' || (S.qfilter === '미답변' ? q.st !== '답변 완료' : q.st === S.qfilter); });
  var sel = S.qsel ? S.inq.filter(function (q) { return q.id === S.qsel; })[0] : null;
  var h = '<div class="ph"><div><h1>문의·제안</h1><p>모든 문의는 비밀글입니다. 작성자와 운영진만 열 수 있고, 서버가 요청마다 작성자를 확인합니다.</p></div></div>';
  if (mobile() && sel) return h + inqDetail(sel);
  h += '<div class="cols"><section class="pn"><div class="tabs" role="tablist">';
  [['전체', S.inq.length], ['미답변', unans().length], ['답변 완료', S.inq.length - unans().length]].forEach(function (t) { h += '<button role="tab" data-act="qfilter" data-id="' + t[0] + '" aria-selected="' + (S.qfilter === t[0]) + '">' + t[0] + '<span class="c" data-c="' + t[0] + '">' + t[1] + '</span></button>'; });
  h += '</div>';
  if (!list.length) h += emptyHtml('msg', '미답변 문의가 없습니다', '모든 문의에 답변했습니다. 지난 문의는 전체에서 볼 수 있습니다.', '전체 문의 보기', 'qfilter', '전체');
  else {
    h += '<div class="tw"><table class="tbl" id="inqTbl"><thead><tr><th>번호</th><th>구분</th><th>제목</th><th>작성자</th><th>등록일</th><th>상태</th></tr></thead><tbody>';
    list.forEach(function (q) {
      var old = q.st !== '답변 완료' && q.age >= 7;
      h += '<tr class="click' + (sel && sel.id === q.id ? ' on' : '') + (old ? ' hl' : '') + '" data-act="qsel" data-id="' + q.id + '"><td data-l="번호" class="nowrap">' + q.id + '</td><td data-l="구분" class="nowrap">' + q.cat + '</td><td data-l="제목">' + ic('lock') + ' ' + q.t + (q.file ? ' ' + ic('clip') : '') + '</td><td data-l="작성자" class="nowrap">' + q.m + '</td><td data-l="등록일" class="nowrap">' + q.d + (old ? ' ' + lb(q.age + '일 경과', 'bad') : '') + '</td><td data-l="상태">' + lb(q.st, q.st === '답변 완료' ? 'ok' : q.st === '처리 중' ? 'info' : 'warn') + '</td></tr>';
    });
    h += '</tbody></table></div>';
  }
  h += '</section><div>' + (sel ? inqDetail(sel) : '<section class="pn">' + emptyHtml('msg', '문의를 고르세요', '7일 넘게 답하지 않은 문의는 빨간 표시로 위에 보입니다.') + '</section>') + '</div></div>';
  return h;
}
function inqDetail(q) {
  var h = '';
  if (mobile()) h += '<button class="btn back" data-act="qsel" data-id="">' + ic('back') + '문의 목록</button>';
  h += '<section class="pn" id="inqDetail"><div class="pn-h"><h2>' + ic('lock') + q.id + ' ' + q.t + '</h2>' + lb(q.st, q.st === '답변 완료' ? 'ok' : q.st === '처리 중' ? 'info' : 'warn') + '</div><div class="pn-b">';
  h += '<dl class="dl"><dt>작성자</dt><dd>' + q.m + ' · ' + q.d + ' (' + q.age + '일 전)</dd><dt>구분</dt><dd>' + q.cat + '</dd>' + (q.file ? '<dt>첨부</dt><dd><button class="lnk" data-act="fileDown" data-id="' + q.file + '">' + ic('down') + ' ' + q.file + '</button> <span class="small muted">기한 10분 주소로 열람</span></dd>' : '') + '</dl>';
  h += '<p style="background:var(--head);border:1px solid var(--line2);border-radius:4px;padding:10px 12px;margin:10px 0 0;font-size:13px">' + q.body + '</p>';
  if (q.answer) h += '<div class="sec"><h3>' + ic('check') + '답변</h3><p style="margin:0;font-size:13px">' + esc(q.answer) + '</p></div>';
  else {
    h += '<div class="sec"><label class="field"><span>답변</span><textarea class="inp" id="ansInp" data-bind="ans" placeholder="작성자에게 보낼 답변을 적습니다">' + esc(S.ans) + '</textarea></label>' + (S.qerr ? '<p class="err">답변 내용을 입력하세요.</p>' : '') +
      '<div class="row"><button class="btn pri" data-act="answer" data-id="' + q.id + '">' + ic('send') + '답변 등록과 알림 발송</button>' +
      (q.st === '미답변' ? '<button class="btn" data-act="qstate" data-id="' + q.id + '">처리 중으로 변경</button>' : '') + '</div></div>';
  }
  h += '<div class="sec"><h3>' + ic('bell') + '알림 발송 기록</h3>';
  if (!q.log.length) h += '<p class="small muted" style="margin:0">아직 보낸 알림이 없습니다.</p>';
  else { h += '<ul class="hist" id="inqLog">'; q.log.forEach(function (l) { h += '<li><span class="t">' + l[0] + '</span><span>문의 답변 안내 → ' + q.m + ' ' + lb(l[1], 'plain') + ' ' + lb(l[2], 'ok') + '</span></li>'; }); h += '</ul>'; }
  h += '</div></div></section>';
  return h;
}

/* ---------------- 화면: 회원 ---------------- */
function vMembers() {
  var q = S.mq.trim();
  var list = S.members.filter(function (m) { return !q || (m.n + m.id + m.g + m.st).indexOf(q) >= 0; });
  var h = '<div class="ph"><div><h1>회원</h1><p>등급은 회원·모임장·운영진 세 가지입니다. 운영진 등급은 대표만 부여할 수 있습니다.</p></div></div>';
  h += '<section class="pn"><div class="pn-h"><div class="row" style="flex:1;max-width:420px">' + ic('search') + '<input class="inp" id="mq" data-bind="mq" placeholder="이름·회원번호·등급" value="' + esc(S.mq) + '" aria-label="회원 검색"></div><span class="small muted">전체 ' + S.members.length + '명 · 문자 수신 동의 ' + S.members.filter(function (m) { return m.mk; }).length + '명</span></div>';
  if (!list.length) h += emptyHtml('search', '검색 결과가 없습니다', '"' + esc(q) + '"와 맞는 회원이 없습니다. 이름 일부나 회원번호로 다시 찾아보세요.', '검색어 지우기', 'mclear');
  else {
    h += '<div class="tw"><table class="tbl" id="memTbl"><thead><tr><th>회원번호</th><th>이름</th><th>가입일</th><th>등급</th><th>상태</th><th>문자 수신 동의</th><th></th></tr></thead><tbody>';
    list.forEach(function (m) {
      var out = m.st === '탈퇴';
      h += '<tr data-mid="' + m.id + '"><td data-l="회원번호">' + m.id + '</td><td data-l="이름">' + m.n + '</td><td data-l="가입일">' + m.d + '</td><td data-l="등급">' + (out ? '<span class="muted">-</span>' : '<select class="inp" data-bind="grade" data-id="' + m.id + '" aria-label="' + m.n + ' 등급" style="min-width:96px">' + ['회원', '모임장', '운영진'].map(function (g) { return '<option' + (m.g === g ? ' selected' : '') + '>' + g + '</option>'; }).join('') + '</select>') + '</td><td data-l="상태">' + lb(m.st, m.st === '정상' ? 'ok' : m.st === '정지' ? 'warn' : 'nt') + (m.del ? '<span class="sub">' + m.del + '</span>' : '') + '</td><td data-l="문자 수신 동의">' + (m.mk ? '동의 <span class="small muted">' + m.mk + '</span>' : '<span class="muted">미동의</span>') + '</td><td class="full"><div class="acts" style="justify-content:flex-end">' +
        (out ? '' : '<button class="btn sm" data-act="mstop" data-id="' + m.id + '" data-tip="' + (m.st === '정지' ? '정지 해제' : '이용 정지') + '">' + ic(m.st === '정지' ? 'check' : 'ban') + '<span class="bt-t">' + (m.st === '정지' ? '정지 해제' : '정지') + '</span></button><button class="btn sm dan" data-act="mleaveAsk" data-id="' + m.id + '" data-tip="탈퇴 처리">' + ic('out') + '<span class="bt-t">탈퇴</span></button>') + '</div></td></tr>';
    });
    h += '</tbody></table></div>';
  }
  h += '</section>';
  return h;
}

/* ---------------- 화면: 권한 시험 ---------------- */
function azResults() {
  return AZ.map(function (r, i) {
    var cells = r[2].split('').map(function (e, j) { var exp = e === '1', act = exp; if (S.azMiss && i === AZ_MISS && j === 1) act = true; return { exp: exp, act: act, ok: exp === act }; });
    return { r: r, i: i, cells: cells, ok: cells.every(function (c) { return c.ok; }) };
  });
}
function azSummary() { var res = azResults(), tot = 0, fail = 0; res.forEach(function (x) { x.cells.forEach(function (c) { tot++; if (!c.ok) fail++; }); }); return { tot: tot, fail: fail, pass: tot - fail }; }
function azSummaryHtml() { var s = azSummary(); return '<span>전체 <b>' + s.tot + '</b>건</span><span>통과 <b style="color:var(--ok)">' + s.pass + '</b></span><span>실패 <b style="color:' + (s.fail ? 'var(--bad)' : 'inherit') + '">' + s.fail + '</b></span><span class="small muted">마지막 실행 ' + S.azRun + '</span>'; }
function vAuthz() {
  var res = azResults(), s = azSummary();
  var h = '<div class="ph"><div><h1>권한 시험 결과</h1><p>권한 5단계 × 주요 기능 ' + AZ.length + '개 주소를 서버에 직접 요청해, 허용·거부가 기대와 같은지 자동으로 확인합니다. 매일 새벽과 배포 때마다 실행합니다.</p></div><div class="ph-act"><button class="btn pri" data-act="azRun">' + ic('refresh') + '다시 실행</button></div></div>';
  h += '<section class="pn"><div class="pn-b" style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center"><div class="az-sum" id="azSum">' + azSummaryHtml() + '</div><label class="switch"><input type="checkbox" data-bind="azMiss" id="azMiss"' + (S.azMiss ? ' checked' : '') + '> 권한 누락 예시 보기</label></div></section>';
  if (s.fail) {
    var mr = AZ[AZ_MISS];
    h += '<div class="note bad" id="azFail">' + ic('alert') + '<div><b>실패 1건: ' + mr[0] + ' — 회원에게 열려 있음</b><br>열린 길: 로그인한 일반 회원이 <code>' + mr[1].replace('{id}', 'AP-0412') + '</code> 주소를 직접 입력하면 다른 지원자의 이력서 파일 주소를 받습니다.<br>원인 예시: 화면에서 메뉴만 숨기고 서버는 로그인 여부만 확인. 이 상태로는 배포가 멈추고, 서버에 운영진 확인을 넣어야 통과합니다.</div></div>';
  } else {
    h += '<div class="note ok">' + ic('check') + '<span>모든 칸이 기대와 같습니다. 화면 메뉴를 숨기는 것과 별개로, 서버가 요청마다 역할을 확인합니다.</span></div>';
  }
  h += '<section class="pn"><div class="tw" id="azWrap"><table class="tbl keep az" id="azTbl"><thead><tr><th>기능</th><th>요청 주소</th>' + AZ_ROLES.map(function (r) { return '<th class="c">' + r + '</th>'; }).join('') + '<th class="c">결과</th></tr></thead><tbody>';
  res.forEach(function (x) {
    h += '<tr' + (x.ok ? '' : ' class="fl"') + ' data-az="' + x.i + '"><td class="nowrap">' + x.r[0] + '</td><td class="path">' + x.r[1] + '</td>';
    x.cells.forEach(function (c) { h += '<td class="c' + (c.ok ? '' : ' fail') + '">' + (c.act ? '<span class="y">' + ic('check') + ' 허용</span>' : '<span class="n">거부</span>') + (c.ok ? '' : '<br><span class="small">기대: 거부</span>') + '</td>'; });
    h += '<td class="c">' + (x.ok ? lb('통과', 'ok') : lb('실패', 'bad')) + '</td></tr>';
  });
  h += '</tbody></table></div></section>';
  return h;
}

/* ---------------- 화면: 문자·알림 ---------------- */
function vNotify() {
  var mk = S.members.filter(function (m) { return m.mk && m.st === '정상'; });
  var night = S.sendAt === 'night';
  var h = '<div class="ph"><div><h1>문자·알림</h1><p>알림톡을 먼저 보내고, 받지 못한 사람에게는 문자로 대체 발송합니다. 광고성 발송은 수신 동의자에게만 갑니다.</p></div></div>';
  h += '<div class="cols"><div><section class="pn"><div class="pn-h"><h2>' + ic('send') + '수신 동의자 대상 발송</h2></div><div class="pn-b">';
  h += '<label class="field"><span>대상</span><select class="inp" data-bind="target"><option value="mk"' + (S.target === 'mk' ? ' selected' : '') + '>문자 수신 동의 회원 (' + mk.length + '명, 정지·탈퇴 제외)</option></select></label>';
  h += '<label class="field"><span>문구</span><textarea class="inp" data-bind="msg">' + esc(S.msg) + '</textarea></label>';
  h += '<label class="field"><span>발송 시각</span><select class="inp" data-bind="sendAt" id="sendAt"><option value="now"' + (S.sendAt === 'now' ? ' selected' : '') + '>지금 보내기 (10:2x)</option><option value="night"' + (night ? ' selected' : '') + '>오늘 21:30 예약</option><option value="am"' + (S.sendAt === 'am' ? ' selected' : '') + '>내일 09:00 예약</option></select></label>';
  h += night ? '<div class="note bad" id="nightBlock">' + ic('ban') + '<span>야간(21:00~08:00) 광고성 발송은 막혀 있습니다. 별도 야간 수신 동의가 없는 회원에게는 서버가 예약을 받지 않습니다.</span></div>' : '<div class="note info">' + ic('info') + '<span>야간 발송 차단: 21:00~08:00에는 광고성 문자를 보낼 수 없습니다. 주문·예약 같은 거래 알림은 시간과 관계없이 갑니다.</span></div>';
  h += '<button class="btn pri" data-act="broadcast"' + (night ? ' disabled' : '') + '>' + ic('send') + (S.sendAt === 'am' ? '예약 등록' : mk.length + '명에게 발송') + '</button>';
  h += '</div></section>';
  h += '<section class="pn"><div class="pn-h"><h2>' + ic('list') + '발송 기록</h2><span class="small muted">최근 ' + S.log.length + '건</span></div><div class="tw"><table class="tbl" id="logTbl"><thead><tr><th>시각</th><th>종류</th><th>받는 사람</th><th>경로</th><th>결과</th></tr></thead><tbody>';
  S.log.forEach(function (l) { h += '<tr><td data-l="시각" class="nowrap">' + l.at + '</td><td data-l="종류">' + l.kind + '</td><td data-l="받는 사람">' + l.to + '</td><td data-l="경로">' + chLabel(l) + (l.why ? '<span class="sub">' + l.why + '</span>' : '') + '</td><td data-l="결과">' + lb(l.res, l.res === '성공' ? 'ok' : l.res === '예약' ? 'info' : 'bad') + '</td></tr>'; });
  h += '</tbody></table></div></section></div>';
  h += '<section class="pn"><div class="pn-h"><h2>' + ic('bell') + '자동 문자 문구</h2><button class="btn sm" data-act="tplSave">문구 저장</button></div><div class="pn-b">';
  S.tpl.forEach(function (t, i) { h += '<label class="field"><span>' + t[0] + '</span><textarea class="inp" data-bind="tpl" data-i="' + i + '" style="min-height:64px">' + esc(t[1]) + '</textarea></label>'; });
  h += '<p class="small muted" style="margin:0">#{이름}처럼 # 괄호 안 항목은 보낼 때 실제 값으로 바뀝니다. 알림톡 문구는 바꾸면 다시 심사를 받아야 합니다.</p></div></section></div>';
  return h;
}

/* ---------------- 화면: 매출·정산 ---------------- */
function vSales() {
  if (!owner()) return vDenied();
  var d = salesData();
  var h = '<div class="ph"><div><h1>매출·정산</h1><p>대표 전용. 결제 대행사 승인 기록과 환불을 합쳐 계산합니다.</p></div><div class="ph-act"><select class="inp" data-bind="period" aria-label="기간" style="width:auto"><option value="month"' + (S.period === 'month' ? ' selected' : '') + '>11-01 ~ 11-30</option><option value="week"' + (S.period === 'week' ? ' selected' : '') + '>최근 7일 (11-24 ~ 11-30)</option></select><button class="btn" data-act="xlsDown">' + ic('down') + '엑셀 내려받기</button></div></div>';
  h += '<div class="cols"><div><section class="pn"><div class="pn-h"><h2>' + ic('chart') + '결제수단별 합계</h2><span class="small muted">결제 ' + d.cnt + '건</span></div><div class="tw"><table class="tbl" id="byMethod"><thead><tr><th>결제수단</th><th class="num">건수</th><th class="num">결제 금액</th><th class="num">환불</th><th class="num">순매출</th></tr></thead><tbody>';
  Object.keys(d.by).forEach(function (m) { var x = d.by[m]; h += '<tr data-m="' + m + '"><td data-l="결제수단">' + m + '</td><td data-l="건수" class="num">' + x.cnt + '</td><td data-l="결제 금액" class="num">' + won(x.gross) + '</td><td data-l="환불" class="num">' + won(x.ref) + '</td><td data-l="순매출" class="num">' + won(x.gross - x.ref) + '</td></tr>'; });
  h += '</tbody><tfoot><tr><td data-l="합계">합계</td><td data-l="건수" class="num">' + d.cnt + '</td><td data-l="결제 금액" class="num">' + won(d.gross) + '</td><td data-l="환불" class="num">' + won(d.ref) + '</td><td data-l="순매출" class="num">' + won(d.net) + '</td></tr></tfoot></table></div></section>';
  h += '<section class="pn"><div class="pn-h"><h2>구분별 매출</h2></div><div class="tw"><table class="tbl"><thead><tr><th>구분</th><th class="num">결제 금액</th><th class="num">환불</th><th class="num">순매출</th></tr></thead><tbody>';
  Object.keys(d.kinds).forEach(function (k) { var x = d.kinds[k]; h += '<tr><td data-l="구분">' + k + '</td><td data-l="결제 금액" class="num">' + won(x.gross) + '</td><td data-l="환불" class="num">' + won(x.ref) + '</td><td data-l="순매출" class="num">' + won(x.gross - x.ref) + '</td></tr>'; });
  h += '</tbody></table></div></section>';
  h += '<section class="pn"><div class="pn-h"><h2>' + ic('undo') + '환불 내역</h2><span class="small muted">' + d.refs.length + '건</span></div><div class="tw"><table class="tbl" id="refTbl"><thead><tr><th>일자</th><th>구분</th><th>대상</th><th>사유</th><th class="num">환불 금액</th></tr></thead><tbody>';
  d.refs.slice().reverse().forEach(function (r) { h += '<tr><td data-l="일자">' + r.d + '</td><td data-l="구분">' + r.kind + '</td><td data-l="대상">' + r.ref + ' · ' + r.who + '</td><td data-l="사유">' + r.why + '</td><td data-l="환불 금액" class="num">' + won(r.amt) + '</td></tr>'; });
  h += '</tbody></table></div></section></div>';
  h += '<section class="pn first-m"><div class="pn-h"><h2>정산 내역서</h2><span class="small muted">' + (S.period === 'week' ? '11-24 ~ 11-30' : '11-01 ~ 11-30') + '</span></div><div class="pn-b flush"><table class="stmt" id="stmt"><tbody>' +
    '<tr><td class="op"></td><td>결제 금액</td><td data-v="gross">' + won(d.gross) + '</td></tr>' +
    '<tr><td class="op">−</td><td>환불 금액</td><td data-v="ref">' + won(d.ref) + '</td></tr>' +
    '<tr><td class="op">=</td><td><b>순매출</b></td><td data-v="net"><b>' + won(d.net) + '</b></td></tr>' +
    '<tr><td class="op">−</td><td>결제 대행 수수료 (순매출의 3.3%, 원 미만 버림)</td><td data-v="fee">' + won(d.fee) + '</td></tr>' +
    '<tr class="tot"><td class="op">=</td><td>정산 예정액</td><td data-v="settle">' + won(d.settle) + '</td></tr>' +
    '</tbody></table><p class="small muted" style="margin:0;padding:10px 14px">수수료율은 예시입니다. 계약한 결제 대행사의 실제 수수료와 정산 주기를 설정값으로 넣습니다. 정산일 12-07(월) 예정.</p></div></section></div>';
  return h;
}
function vDenied() {
  return '<div class="denied" id="denied">' + ic('lock') + '<h1>권한이 없습니다</h1><p>매출·정산은 대표(최고 관리자)만 볼 수 있습니다.</p><p>메뉴를 숨긴 것만이 아니라 서버가 <code>GET /api/admin/sales</code> 요청에 403을 돌려줍니다.</p><p style="margin-top:16px"><a class="btn pri" href="#home">첫 화면으로</a></p></div>';
}

/* ---------------- 화면: 변경 이력 ---------------- */
function vChanges() {
  var cur = S.deploys.filter(function (d) { return d.st === '운영 중'; })[0];
  var idx = S.deploys.indexOf(cur);
  var prev = S.deploys[idx + 1];
  var h = '<div class="ph"><div><h1>변경 이력</h1><p>코드 파일을 주고받지 않습니다. 귀사 저장소에서 바뀐 부분만 반영하고, 시험 서버 확인을 거친 것만 운영에 올립니다.</p></div><div class="ph-act">' +
    (prev ? '<button class="btn dan" data-act="rollbackAsk"' + (owner() ? '' : ' disabled title="대표만 실행할 수 있습니다"') + '>' + ic('undo') + '직전 버전으로 되돌리기</button>' : '') + '</div></div>';
  if (!owner()) h += '<div class="note">' + ic('lock') + '<span>되돌리기는 대표만 실행할 수 있습니다. 위에서 보는 역할을 대표로 바꾸세요.</span></div>';
  h += '<div class="cols"><section class="pn"><div class="pn-h"><h2>' + ic('hist') + '배포 목록</h2><span class="small muted">현재 운영: <b id="curVer">' + cur.v + '</b></span></div><div class="tw"><table class="tbl" id="depTbl"><thead><tr><th>배포 일시</th><th>버전</th><th>바뀐 내용</th><th>시험 서버</th><th>상태</th></tr></thead><tbody>';
  S.deploys.forEach(function (d) { h += '<tr data-v="' + d.v + '"' + (d.st === '운영 중' ? ' class="on"' : '') + '><td data-l="배포 일시" class="nowrap">' + d.d + '</td><td data-l="버전">' + d.v + '</td><td data-l="바뀐 내용">' + d.t + '</td><td data-l="시험 서버">' + (d.test ? lb('확인 완료', 'ok') : lb('미확인', 'warn')) + '</td><td data-l="상태">' + lb(d.st, d.st === '운영 중' ? 'info' : d.st === '되돌림' ? 'warn' : 'nt') + '</td></tr>'; });
  h += '</tbody></table></div></section>';
  h += '<section class="pn"><div class="pn-h"><h2>' + ic('alert') + '오류 감시 알림 예시</h2>' + lb('재발 방지 완료', 'ok') + '</div><div class="pn-b"><ol class="tl" id="incident">' +
    '<li><span class="k">발생</span><span>11-24 14:02 · 결제 승인 확인 시간 초과 3건 자동 알림. 결제는 되었는데 주문이 "결제 확인 중"에 머묾</span></li>' +
    '<li><span class="k">원인</span><span>결제 대행사 응답이 5초 넘게 늦을 때 다시 묻지 않고 실패로 끝냄</span></li>' +
    '<li><span class="k">수정</span><span>v1.4.0(11-25): 승인 확인 3회 재시도, 그래도 실패하면 운영진에게 알림. 3건은 수동 확정</span></li>' +
    '<li><span class="k">재발 방지</span><span>시험 서버에 응답 지연 시험을 추가, 배포 전 자동 실행 항목에 포함</span></li></ol></div></section></div>';
  return h;
}

/* ---------------- 시연 안내 ---------------- */
var GUIDE = [
  ['home', '첫 화면에서 숫자 누르기', '미답변 문의 숫자 → 문의 목록'],
  ['orders', '환불 처리와 매출 반영', '배송 준비 주문 부분 환불 → 매출·정산'],
  ['programs', '동시 신청 시연', '남은 자리 1에 두 명 → 한 명만 확정'],
  ['stay', '방 배정', '성별 섞이면 경고, 정원 초과 막힘'],
  ['inquiry', '문의 답변과 알림 기록', '답변 등록 → 알림 발송 기록'],
  ['authz', '권한 시험과 누락 예시', '다시 실행, 누락 예시 켜기'],
  ['sales', '운영진 역할로 매출 차단', '역할을 운영진으로 바꿔 매출 주소 진입'],
  ['changes', '변경 이력과 되돌리기', '직전 버전으로 되돌리기']
];
function renderGuide() {
  var g = $('#guide');
  g.className = 'guide' + (S.guideOpen ? '' : ' min');
  document.body.classList.toggle('guide-open', S.guideOpen && window.innerWidth > 1100);
  var h = '<div class="guide-h"><b>' + ic('list') + '시연 안내 (8단계)</b><button class="btn sm" data-act="guide" aria-expanded="' + S.guideOpen + '">' + (S.guideOpen ? '접기' : '펼치기') + '</button></div><ol>';
  GUIDE.forEach(function (x, i) { h += '<li><button data-act="step" data-id="' + i + '"' + (S.guideCur === i ? ' class="cur"' : '') + '><span>' + x[1] + '<small>' + x[2] + '</small></span></button></li>'; });
  g.innerHTML = h + '</ol>';
}

/* ---------------- 모달 ---------------- */
function renderModal() {
  var m = $('#modal');
  if (!S.modal) { m.hidden = true; m.innerHTML = ''; return; }
  m.hidden = false;
  m.innerHTML = '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="mdT"><div class="modal-h" id="mdT">' + S.modal.title + '</div><div class="modal-b">' + S.modal.body + '</div><div class="modal-f"><button class="btn" data-act="mclose">돌아가기</button><button class="btn dan" data-act="mok" id="mdOk">' + S.modal.ok + '</button></div></div>';
}

/* ---------------- 렌더 ---------------- */
var VIEWS = { home: vHome, approvals: vApprovals, orders: vOrders, programs: vPrograms, stay: vStay, inquiry: vInquiry, members: vMembers, authz: vAuthz, notify: vNotify, sales: vSales, changes: vChanges };
function render() {
  var r = (location.hash || '#home').slice(1);
  if (!VIEWS[r]) r = 'home';
  S.route = r;
  renderNav();
  var focus = document.activeElement && document.activeElement.id;
  $('#main').innerHTML = VIEWS[r]();
  renderGuide(); renderModal();
  if (focus && (focus === 'mq' || focus === 'refundAmt' || focus === 'ansInp' || focus === 'invInp')) { var el = document.getElementById(focus); if (el) { el.focus(); var v = el.value; el.value = ''; el.value = v; } }
}
window.addEventListener('hashchange', function () { S.modal = null; render(); window.scrollTo(0, 0); });

/* ---------------- 동작 ---------------- */
var ACT = {
  role: function (id) { run('역할 바꾸는 중...', 300, function () { S.role = id; return id === 'staff' ? '운영진 역할로 봅니다. 매출·정산 메뉴가 사라집니다.' : '대표(최고 관리자) 역할로 봅니다.'; }); },
  kpi: function (id, el) {
    run('목록 여는 중...', 300, function () {
      if (id === 'orders') { S.ofilter = el.dataset.f || '전체'; S.osel = null; }
      if (id === 'inquiry') { S.qfilter = el.dataset.f || '전체'; S.qsel = null; }
      location.hash = id;
      return null;
    });
  },
  openOrder: function (id) { S.ofilter = '전체'; S.osel = id; S.oerr = ''; S.refundAmt = ''; go('orders'); },
  openSes: function (id) { S.psel = id; go('programs'); },
  ofilter: function (id) { S.ofilter = id; render(); },
  osel: function (id) { S.osel = id || null; S.oerr = ''; S.refundAmt = ''; S.inv = ''; render(); if (id && mobile()) window.scrollTo(0, 0); },
  farmDown: function (f) {
    run('직송 주문 파일 만드는 중...', 450, function () {
      var n = S.orders.filter(function (o) { return o.farm === f && (o.st === '결제 완료' || o.st === '배송 준비'); }).length;
      return f + ' 현지직송 ' + n + '건 파일을 만들었습니다. 시안이라 실제 파일은 내려받지 않습니다.';
    });
  },
  toReady: function (id) { run('상태 변경 중...', 350, function () { var o = order(id); o.st = '배송 준비'; o.hist.push([now(), '배송 준비로 변경 (' + roleName() + ')']); return id + ' 배송 준비로 바꿨습니다.'; }); },
  ship: function (id) {
    var v = S.inv.replace(/\s/g, '');
    if (!/^\d{12}$/.test(v)) { S.oerr = 'inv'; render(); return; }
    run('송장 저장·발송 안내 중...', 450, function () {
      var o = order(id); o.inv = v.replace(/(\d{4})(\d{4})(\d{4})/, '$1 $2 $3'); o.st = '발송'; S.inv = ''; S.oerr = '';
      var t = now(); o.hist.push([t, '송장 ' + o.inv + ' 입력, 발송 처리']);
      S.log.unshift({ at: t, kind: '발송 안내', to: o.m, ch: '알림톡', res: '성공' });
      return '발송 처리했습니다. ' + o.m + '님께 발송 안내 알림톡을 보냈습니다.';
    });
  },
  pickup: function (id) { run('방문수령 처리 중...', 350, function () { var o = order(id); o.st = '발송'; o.hist.push([now(), '방문수령 완료 (' + roleName() + ')']); return '방문수령 완료로 처리했습니다.'; }); },
  refund: function (id) {
    var o = order(id), left = total(o) - o.refunded;
    var raw = S.refundAmt.replace(/[,\s원]/g, '');
    var amt = raw === '' ? left : parseInt(raw, 10);
    if (!(amt >= 1 && amt <= left)) { S.oerr = 'amt'; render(); return; }
    run('환불 처리 중...', 550, function () {
      var t = now(), full = amt === left;
      o.refunded += amt;
      o.hist.push([t, '환불 요청 ' + won(amt) + ' (' + S.refundWhy + ')']);
      o.hist.push([t, '결제 대행사 환불 승인 확인']);
      o.hist.push([t, '매출에 환불 반영' + (full ? ', 주문 취소' : '')]);
      if (full) o.st = '취소';
      S.refunds.push({ d: '11-30', kind: '상품', ref: o.id, who: o.m, method: o.pay, amt: amt, why: S.refundWhy });
      S.log.unshift({ at: t, kind: '환불 완료', to: o.m, ch: '알림톡', res: '성공' });
      S.refundAmt = ''; S.oerr = '';
      return won(amt) + ' 환불 완료. 매출·정산에 반영했습니다.';
    });
  },
  psel: function (id) { S.psel = id || null; render(); if (id && mobile()) window.scrollTo(0, 0); },
  simRun: function (id) {
    if (S.busy) return;
    var s = ses(id), p = prog(s.pid);
    S.psel = id; s.sim = 0;
    busyOn('동시 신청 처리 중...');
    var step = function () {
      s.sim++;
      if (s.sim === 4) { s.apps.push({ n: '신○○', mid: 'M-1201', method: '카드', st: '확정' }); S.pays.push({ d: '11-30', kind: '프로그램', ref: s.id, method: '카드', amt: p.price }); }
      if (s.sim === 5) { s.apps.push({ n: '권○○', mid: 'M-1202', method: '카드', st: '정원 마감' }); s.st = '마감'; }
      render();
      if (s.sim < 6) setTimeout(step, 380);
      else { busyOff(); render(); toast('신○○ 확정, 권○○ 정원 마감. 남은 자리 0입니다.'); }
    };
    render();
    setTimeout(step, 380);
  },
  closeAsk: function (id) {
    var s = ses(id), p = prog(s.pid), c = conf(s);
    S.modal = { title: '폐강과 일괄 환불', ok: '폐강하고 ' + c + '명 환불', act: 'closeDo', id: id, body: '<p style="margin-top:0">' + p.name + ' ' + s.date + ' 회차를 폐강합니다.</p><ul style="padding-left:18px;margin:0"><li>신청자 ' + c + '명 결제 ' + won(c * p.price) + ' 전액 환불</li><li>신청자에게 폐강 안내 알림 발송</li><li>폐강 뒤에는 되돌릴 수 없습니다</li></ul>' };
    renderModal();
  },
  closeDo: function (id) {
    run('일괄 환불 처리 중...', 600, function () {
      var s = ses(id), p = prog(s.pid), t = now(), n = 0;
      s.apps.forEach(function (a) {
        if (a.st !== '확정') return;
        a.st = '환불 완료'; n++;
        S.refunds.push({ d: '11-30', kind: '프로그램', ref: s.id, who: a.n, method: a.method, amt: p.price, why: '인원 미달 폐강' });
      });
      s.st = '폐강';
      S.log.unshift({ at: t, kind: '폐강 안내', to: p.name + ' ' + s.date.slice(0, 5) + ' 신청자 ' + n + '명', ch: '알림톡', res: '성공' });
      return '폐강 처리, ' + n + '명 ' + won(n * p.price) + ' 환불 완료. 폐강 안내를 보냈습니다.';
    });
  },
  stayDate: function (id) { S.stayDate = id; render(); },
  unassign: function (id) { assign(id, ''); },
  stayCancelAsk: function (id) {
    var b = S.stays.filter(function (x) { return x.id === id; })[0];
    var amt = stayAmt(b), rate = 0.5, ref = Math.floor(amt * rate);
    S.modal = { title: '예약 취소', ok: '취소하고 ' + won(ref) + ' 환불', act: 'stayCancelDo', id: id, body: '<p style="margin-top:0">' + b.m + ' · ' + b.date + ' 입실 ' + b.n + '명 ' + b.nights + '박 (' + won(amt) + ')</p><table class="stmt"><tbody><tr><td>적용 규정</td><td>이용 3~6일 전 50%</td></tr><tr><td>환불 금액</td><td><b>' + won(ref) + '</b></td></tr><tr><td>위약금</td><td>' + won(amt - ref) + '</td></tr></tbody></table>' };
    renderModal();
  },
  stayCancelDo: function (id) {
    run('예약 취소·환불 처리 중...', 500, function () {
      var b = S.stays.filter(function (x) { return x.id === id; })[0];
      var ref = Math.floor(stayAmt(b) * 0.5);
      b.st = '취소'; b.room = ''; b.refund = ref;
      S.refunds.push({ d: '11-30', kind: '숙소', ref: b.id, who: b.m, method: METHODS[S.stays.indexOf(b) % 4], amt: ref, why: '고객 취소(50% 규정)' });
      S.log.unshift({ at: now(), kind: '예약 취소', to: b.m, ch: '알림톡', res: '성공' });
      return b.m + ' 예약 취소, ' + won(ref) + ' 환불했습니다.';
    });
  },
  qfilter: function (id) { S.qfilter = id; render(); },
  qsel: function (id) { S.qsel = id || null; S.ans = ''; S.qerr = false; render(); if (id && mobile()) window.scrollTo(0, 0); },
  fileDown: function (f) { run('열람 주소 만드는 중...', 350, function () { return f + ' 열람 주소(10분 유효)를 만들었습니다. 시안이라 실제 파일은 없습니다.'; }); },
  qstate: function (id) { run('상태 저장 중...', 300, function () { var q = S.inq.filter(function (x) { return x.id === id; })[0]; q.st = '처리 중'; return id + ' 처리 중으로 바꿨습니다.'; }); },
  answer: function (id) {
    if (!S.ans.trim()) { S.qerr = true; render(); return; }
    run('답변 등록·알림 발송 중...', 500, function () {
      var q = S.inq.filter(function (x) { return x.id === id; })[0], t = now();
      q.answer = S.ans.trim(); q.st = '답변 완료'; q.log.push([t.slice(0, 5) + ' ' + t.slice(6), '알림톡', '성공']);
      S.log.unshift({ at: t, kind: '문의 답변', to: q.m, ch: '알림톡', res: '성공' });
      S.ans = ''; S.qerr = false;
      return '답변을 등록하고 ' + q.m + '님께 알림톡을 보냈습니다. 미답변 ' + unans().length + '건 남음.';
    });
  },
  mclear: function () { S.mq = ''; render(); },
  mstop: function (id) { run('상태 변경 중...', 350, function () { var m = S.members.filter(function (x) { return x.id === id; })[0]; m.st = m.st === '정지' ? '정상' : '정지'; return m.n + '(' + id + ') ' + (m.st === '정지' ? '이용 정지' : '정지 해제') + ' 처리했습니다.'; }); },
  mleaveAsk: function (id) {
    var m = S.members.filter(function (x) { return x.id === id; })[0];
    S.modal = { title: '탈퇴 처리', ok: '탈퇴 처리', act: 'mleaveDo', id: id, body: '<p style="margin-top:0">' + m.n + '(' + id + ') 회원을 탈퇴 처리합니다. 로그인이 막히고, 개인정보는 보관 기간 30일 뒤 자동 삭제되며 삭제 기록이 남습니다.</p>' };
    renderModal();
  },
  mleaveDo: function (id) { run('탈퇴 처리 중...', 400, function () { var m = S.members.filter(function (x) { return x.id === id; })[0]; m.st = '탈퇴'; m.mk = ''; m.del = '12-30 자동 삭제 예정'; return m.n + '(' + id + ') 탈퇴 처리. 12-30 개인정보 자동 삭제 예정.'; }); },
  azRun: function () { run('권한 시험 실행 중...', 600, function () { S.azRun = now(); var s = azSummary(); return '권한 시험 ' + s.tot + '건 실행: 통과 ' + s.pass + ', 실패 ' + s.fail; }); },
  broadcast: function () {
    if (S.sendAt === 'night') return;
    run(S.sendAt === 'am' ? '예약 등록 중...' : '발송 중...', 550, function () {
      var mk = S.members.filter(function (m) { return m.mk && m.st === '정상'; }), t = now();
      if (S.sendAt === 'am') { S.log.unshift({ at: '12-01 09:00', kind: '광고(예약)', to: '수신 동의 ' + mk.length + '명', ch: '알림톡', res: '예약' }); return '내일 09:00 발송으로 예약했습니다.'; }
      mk.forEach(function (m, i) { S.log.unshift(i === 2 ? { at: t, kind: '광고', to: m.n + ' (' + m.id + ')', ch: '알림톡 실패 → 문자 대체', res: '성공', why: '알림톡 미수신 설정' } : { at: t, kind: '광고', to: m.n + ' (' + m.id + ')', ch: '알림톡', res: '성공' }); });
      return mk.length + '명 발송 완료. 알림톡 실패 1명은 문자로 대체 발송했습니다.';
    });
  },
  tplSave: function () { run('문구 저장 중...', 350, function () { return '자동 문자 문구 ' + S.tpl.length + '개를 저장했습니다.'; }); },
  xlsDown: function () { run('엑셀 파일 만드는 중...', 450, function () { return '매출·정산 엑셀을 만들었습니다. 시안이라 실제 파일은 내려받지 않습니다.'; }); },
  appr: function (id) { var p = id.split('|'); run(p[1] + ' 처리 중...', 350, function () { var a = S.approvals.filter(function (x) { return x.id === p[0]; })[0]; a.st = p[1]; return a.t + ' ' + p[1] + ' 처리했습니다. 요청한 회원에게 알림을 보냈습니다.'; }); },
  rollbackAsk: function () {
    var cur = S.deploys.filter(function (d) { return d.st === '운영 중'; })[0], prev = S.deploys[S.deploys.indexOf(cur) + 1];
    S.modal = { title: '직전 버전으로 되돌리기', ok: prev.v + '로 되돌리기', act: 'rollbackDo', body: '<p style="margin-top:0">운영 중인 <b>' + cur.v + '</b>(' + cur.t + ')를 내리고 <b>' + prev.v + '</b>로 되돌립니다.</p><p class="muted" style="margin-bottom:0">DB 구조 변경이 없는 배포라 데이터는 그대로입니다. 되돌린 뒤 원인을 고쳐 다시 배포합니다.</p>' };
    renderModal();
  },
  rollbackDo: function () {
    run('직전 버전으로 되돌리는 중...', 600, function () {
      var cur = S.deploys.filter(function (d) { return d.st === '운영 중'; })[0], prev = S.deploys[S.deploys.indexOf(cur) + 1];
      cur.st = '되돌림'; prev.st = '운영 중';
      return prev.v + '로 되돌렸습니다. 운영 서버 상태 확인 완료.';
    });
  },
  mclose: function () { S.modal = null; renderModal(); },
  mok: function () { var m = S.modal; S.modal = null; renderModal(); ACT[m.act](m.id); },
  guide: function () { S.guideOpen = !S.guideOpen; renderGuide(); },
  step: function (i) {
    i = +i; S.guideCur = i; var r = GUIDE[i][0];
    if (mobile()) S.guideOpen = false;
    if (i === 0) { S.role = 'owner'; }
    if (i === 1) { S.role = 'owner'; S.ofilter = '배송 준비'; S.osel = 'OD-1129-015'; S.refundAmt = ''; }
    if (i === 2) { S.psel = 'S1'; }
    if (i === 4) { S.qfilter = '미답변'; S.qsel = 'Q-203'; }
    if (i === 6) { S.role = 'staff'; toast('보는 역할을 운영진으로 바꿨습니다. 메뉴에 매출·정산이 없고, 주소로 들어가도 막힙니다.'); }
    if (i === 7 && S.role !== 'owner') { S.role = 'owner'; toast('되돌리기는 대표 권한이라 보는 역할을 대표로 바꿨습니다.'); }
    if (location.hash === '#' + r) render(); else location.hash = r;
  }
};
function roleName() { return S.role === 'owner' ? '대표' : '운영진'; }
function assign(bid, rid) {
  var b = S.stays.filter(function (x) { return x.id === bid; })[0];
  if (rid) {
    var r = ROOMS.filter(function (x) { return x[0] === rid; })[0];
    var ppl = roomOcc(rid, b.date).filter(function (x) { return x.id !== bid; }).reduce(function (s, x) { return s + x.n; }, 0);
    if (ppl + b.n > r[2]) { render(); toast(r[1] + ' 정원 ' + r[2] + '명을 넘어 배정할 수 없습니다. (현재 ' + ppl + '명 + ' + b.n + '명)', true); return; }
  }
  run('방 배정 저장 중...', 320, function () {
    b.room = rid; b.isNew = false;
    if (!rid) return b.m + ' 배정을 뺐습니다.';
    var occ = roomOcc(rid, b.date), sx = {}; occ.forEach(function (x) { sx[x.sex] = 1; });
    var nm = ROOMS.filter(function (x) { return x[0] === rid; })[0][1];
    return Object.keys(sx).length > 1 ? { msg: b.m + '님을 ' + nm + '에 배정했습니다. 성별이 섞여 있어 확인이 필요합니다.', err: true } : b.m + '님을 ' + nm + '에 배정했습니다.';
  });
}

document.addEventListener('click', function (e) {
  var nav = e.target.closest('[data-nav]');
  if (nav && S.route === nav.dataset.nav) { e.preventDefault(); render(); return; }
  var el = e.target.closest('[data-act]');
  if (!el || S.busy) return;
  if (el.tagName === 'SELECT' || el.tagName === 'INPUT') return;
  var a = el.dataset.act;
  if (ACT[a]) { e.preventDefault(); ACT[a](el.dataset.id, el); }
});
document.addEventListener('change', function (e) {
  var el = e.target, b = el.dataset.bind;
  if (!b) return;
  if (b === 'room') { assign(el.dataset.id, el.value); return; }
  if (b === 'grade') {
    var m = S.members.filter(function (x) { return x.id === el.dataset.id; })[0], g = el.value;
    if (g === '운영진' && !owner()) { render(); toast('운영진 등급은 대표만 부여할 수 있습니다. 서버가 403으로 거부했습니다.', true); return; }
    run('등급 변경 중...', 350, function () { var old = m.g; m.g = g; return m.n + '(' + m.id + ') 등급을 ' + old + '에서 ' + g + '(으)로 바꿨습니다.'; });
    return;
  }
  if (b === 'azMiss') { var on = el.checked; run('권한 시험 실행 중...', 500, function () { S.azMiss = on; S.azRun = now(); var s = azSummary(); return on ? { msg: '권한 누락 예시: 실패 ' + s.fail + '건이 나왔습니다.', err: true } : '누락 예시를 끄고 다시 실행했습니다. 실패 0건.'; }); return; }
  if (b === 'period') { S.period = el.value; run('기간 바꾸는 중...', 300, function () { return null; }); return; }
  if (b === 'sendAt') { S.sendAt = el.value; render(); return; }
  if (b === 'refundWhy') { S.refundWhy = el.value; return; }
});
document.addEventListener('input', function (e) {
  var el = e.target, b = el.dataset.bind;
  if (!b) return;
  if (b === 'mq') { S.mq = el.value; render(); return; }
  if (b === 'tpl') { S.tpl[+el.dataset.i][1] = el.value; return; }
  if (b === 'refundAmt' || b === 'inv' || b === 'ans' || b === 'msg') S[b] = el.value;
});
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && S.modal) { S.modal = null; renderModal(); }
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('tr[data-act]')) { e.preventDefault(); e.target.click(); }
});
/* 끌어다 놓기 (선택 상자로도 같은 일을 할 수 있음) */
document.addEventListener('dragstart', function (e) { var tr = e.target.closest && e.target.closest('tr[data-bid]'); if (tr) { e.dataTransfer.setData('text/plain', tr.dataset.bid); e.dataTransfer.effectAllowed = 'move'; } });
document.addEventListener('dragover', function (e) { var r = e.target.closest && e.target.closest('[data-room]'); if (r) { e.preventDefault(); r.classList.add('drop'); } });
document.addEventListener('dragleave', function (e) { var r = e.target.closest && e.target.closest('[data-room]'); if (r) r.classList.remove('drop'); });
document.addEventListener('drop', function (e) { var r = e.target.closest && e.target.closest('[data-room]'); if (!r) return; e.preventDefault(); r.classList.remove('drop'); var bid = e.dataTransfer.getData('text/plain'); if (bid) assign(bid, r.dataset.room); });
var lastMobile;
window.addEventListener('resize', function () { var m = mobile(); if (m !== lastMobile) { lastMobile = m; render(); } else renderGuide(); });

init();
lastMobile = mobile();
render();
