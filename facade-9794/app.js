(function () {
  'use strict';

  /* ---------- icons ---------- */
  var P = {
    scan: '<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><path d="M7 12h10"/>',
    zone: '<path d="M3 4h18v16H3z"/><path d="M3 11h9v9M12 4v7"/>',
    robot: '<path d="M6 8h12v10H6z"/><path d="M9 12h.01M15 12h.01M12 4v4M9 18v2M15 18v2"/>',
    api: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"/>',
    upload: '<path d="M12 15V4M7 9l5-5 5 5M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4"/>',
    image: '<path d="M4 4h16v16H4z"/><path d="M4 16l5-5 4 4 3-3 4 4M15 8.5h.01"/>',
    play: '<path d="M7 5l12 7-12 7z"/>',
    lock: '<path d="M6 11h12v9H6z"/><path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3"/>',
    alert: '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17h.01"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7M20 5v6h-6"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
    guide: '<path d="M5 4h11l3 3v13H5z"/><path d="M9 10h6M9 14h6"/>',
    empty: '<path d="M4 5h16v14H4z"/><path d="M4 9h16M9 13h6"/>',
    plug: '<path d="M9 3v5M15 3v5M7 8h10v4a5 5 0 0 1-10 0zM12 17v4"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>'
  };
  function ic(n, s) { s = s || 18; return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P[n] + '</svg>'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function won(n) { return Math.round(n).toLocaleString('ko-KR'); }
  function hangul(n) {
    var d = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'], u = ['', '십', '백', '천'], b = ['', '만', '억', '조'], s = '', i = 0;
    n = Math.round(n);
    while (n > 0) {
      var c = n % 10000, t = '';
      for (var k = 0; k < 4; k++) { var x = Math.floor(c / Math.pow(10, k)) % 10; if (x) t = d[x] + u[k] + t; }
      if (c) s = t + b[i] + s;
      n = Math.floor(n / 10000); i++;
    }
    return s || '영';
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function clock() { var t = new Date(); return pad(t.getHours()) + ':' + pad(t.getMinutes()) + ':' + pad(t.getSeconds()); }

  /* ---------- data ---------- */
  var TYPES = [
    { id: 'stain', name: '오염', color: '#A16207' },
    { id: 'crack', name: '균열', color: '#BE185D' },
    { id: 'eff', name: '백화', color: '#0E7490' },
    { id: 'att', name: '부착물', color: '#4D7C0F' }
  ];
  var TY = {}; TYPES.forEach(function (t) { TY[t.id] = t; });
  var DET = [
    { id: 'D01', t: 'stain', x: 80, y: 70, w: 150, h: 110, c: 0.91 },
    { id: 'D02', t: 'crack', x: 330, y: 140, w: 40, h: 120, c: 0.88 },
    { id: 'D03', t: 'att', x: 400, y: 62, w: 44, h: 32, c: 0.86 },
    { id: 'D04', t: 'stain', x: 470, y: 250, w: 110, h: 80, c: 0.84 },
    { id: 'D05', t: 'eff', x: 255, y: 300, w: 60, h: 60, c: 0.82 },
    { id: 'D06', t: 'stain', x: 260, y: 470, w: 120, h: 60, c: 0.80 },
    { id: 'D07', t: 'eff', x: 530, y: 100, w: 55, h: 55, c: 0.79 },
    { id: 'D08', t: 'stain', x: 600, y: 380, w: 90, h: 70, c: 0.77 },
    { id: 'D09', t: 'crack', x: 150, y: 330, w: 70, h: 30, c: 0.73 },
    { id: 'D10', t: 'att', x: 696, y: 296, w: 34, h: 44, c: 0.71 },
    { id: 'D11', t: 'crack', x: 640, y: 150, w: 30, h: 90, c: 0.69 }
  ];
  function loc(d) {
    var cy = d.y + d.h / 2, cx = d.x + d.w / 2;
    var f = 8 - Math.floor((cy - 60) / 60), col = Math.floor((cx - 60) / 68) + 1;
    return f + '층 · ' + col + '열';
  }
  var ZONES = [
    { id: 'A', name: 'A 일반 세척', work: '로봇 표준 세척(1회 왕복)', area: 1240, color: '#2563EB', op: 0.18 },
    { id: 'B', name: 'B 집중 세척', work: '오염·백화 부위 2회 세척', area: 386, color: '#EA8A00', op: 0.30 },
    { id: 'C', name: 'C 작업 제외', work: '간판·출입구 캐노피(로봇 진입 불가)', area: 58, color: '#4B5563', op: 0.42 }
  ];
  var HIST = [
    { id: 'AN-1206-015', bld: '○○ 오피스 A동 남측 입면', at: '2026-12-06 14:10', st: 'new', n: null },
    { id: 'AN-1203-011', bld: '△△ 타워 B동 동측 입면', at: '2026-12-03 10:42', st: 'done', n: 9 },
    { id: 'AN-1128-007', bld: '□□ 물류센터 2동 북측 입면', at: '2026-11-28 16:05', st: 'done', n: 7 }
  ];
  var ROBOTS = [
    { id: 'R1', name: '벽결 1호', st: 'work', bat: 72, floor: '7층', last: '14:32:05', job: 'B 집중 세척', why: '' },
    { id: 'R2', name: '벽결 2호', st: 'idle', bat: 95, floor: '지상(1층)', last: '14:31:48', job: '대기(충전 완료)', why: '' }
  ];
  var LOGS = [
    { no: 'IL-0412', d: '2026-12-06', t: '09:12', r: '벽결 2호', cause: '풍속 초과', det: '순간 풍속 12.4 m/s (기준 10 m/s)', rt: '09:40', by: '김○○' },
    { no: 'IL-0411', d: '2026-12-05', t: '16:05', r: '벽결 1호', cause: '로프 장력 이상', det: '좌측 로프 장력 기준 대비 +18%', rt: '16:22', by: '김○○' },
    { no: 'IL-0410', d: '2026-12-04', t: '11:47', r: '벽결 1호', cause: '통신 끊김', det: '제어기 응답 없음 30초', rt: '11:49', by: '자동 복구' },
    { no: 'IL-0409', d: '2026-12-02', t: '14:20', r: '벽결 2호', cause: '비상 정지', det: '옥상 비상 정지 스위치 작동', rt: '14:55', by: '김○○' },
    { no: 'IL-0408', d: '2026-11-28', t: '10:03', r: '벽결 1호', cause: '풍속 초과', det: '순간 풍속 11.1 m/s', rt: '10:31', by: '김○○' },
    { no: 'IL-0407', d: '2026-11-21', t: '15:36', r: '벽결 2호', cause: '로프 장력 이상', det: '우측 로프 장력 기준 대비 -15%', rt: '15:58', by: '김○○' },
    { no: 'IL-0406', d: '2026-11-12', t: '09:50', r: '벽결 1호', cause: '통신 끊김', det: '제어기 응답 없음 45초', rt: '09:52', by: '자동 복구' }
  ];
  var CAUSES = ['로프 장력 이상', '풍속 초과', '비상 정지', '통신 끊김'];
  var CDET = { '로프 장력 이상': '좌측 로프 장력 기준 대비 +22%', '풍속 초과': '순간 풍속 12.8 m/s (기준 10 m/s)', '비상 정지': '작업자 비상 정지 버튼 작동', '통신 끊김': '제어기 응답 없음 30초' };
  var PERIODS = [{ id: 'today', name: '오늘', from: '2026-12-06' }, { id: '7', name: '최근 7일', from: '2026-11-30' }, { id: '30', name: '최근 30일', from: '2026-11-07' }];

  var EPS = [
    { id: 'post', m: 'POST', path: '/analyses', name: '분석 요청', req: '{\n  "site_id": "ST-0031",\n  "facade": "south",\n  "image_id": "IMG-1206-015"\n}', res: '{\n  "analysis_id": "AN-1206-015",\n  "status": "queued",\n  "engine_version": "0.3-mock",\n  "estimated_sec": 2\n}' },
    { id: 'get', m: 'GET', path: '/analyses/{id}', name: '분석 결과', req: '', res: '{\n  "analysis_id": "AN-1206-015",\n  "status": "done",\n  "engine_version": "0.3-mock",\n  "image": { "width": 800, "height": 560 },\n  "detections": [\n    { "id": "D01", "type": "stain",\n      "confidence": 0.91,\n      "bbox": [80, 70, 150, 110] },\n    { "id": "D02", "type": "crack",\n      "confidence": 0.88,\n      "bbox": [330, 140, 40, 120] }\n  ]\n}' },
    { id: 'zones', m: 'GET', path: '/analyses/{id}/zones', name: '구역 분류', req: '', res: '{\n  "analysis_id": "AN-1206-015",\n  "zones": [\n    { "code": "A", "label": "일반 세척", "area_m2": 1240 },\n    { "code": "B", "label": "집중 세척", "area_m2": 386 },\n    { "code": "C", "label": "작업 제외", "area_m2": 58 }\n  ]\n}' },
    { id: 'robots', m: 'GET', path: '/robots', name: '로봇 상태', req: '', res: '{\n  "robots": [\n    { "id": "R1", "state": "working",\n      "battery": 72, "floor": 7,\n      "last_seen": "2026-12-06T14:32:05+09:00" },\n    { "id": "R2", "state": "idle",\n      "battery": 95, "floor": 1,\n      "last_seen": "2026-12-06T14:31:48+09:00" }\n  ]\n}' },
    { id: 'interlocks', m: 'GET', path: '/robots/{id}/interlocks', name: '인터록 로그', req: '', res: '{\n  "items": [\n    { "no": "IL-0412", "cause": "wind_over",\n      "occurred_at": "2026-12-06T09:12:00+09:00",\n      "released_at": "2026-12-06T09:40:00+09:00",\n      "released_by": "김○○" }\n  ]\n}' }
  ];
  var CMP = [
    ['analysis_id', 'string', 'string', 1], ['status', 'enum(queued, running, done, failed)', 'done', 1], ['engine_version', 'string', '0.3-mock', 1],
    ['image.width', 'integer', '800', 1], ['image.height', 'integer', '560', 1], ['detections[].id', 'string', 'D01', 1],
    ['detections[].type', 'enum(stain, crack, efflorescence, attachment)', 'stain', 1], ['detections[].confidence', 'number, 소수 2자리', '0.9134 (소수 4자리)', 0],
    ['detections[].bbox', 'integer[4] (x, y, w, h)', '[80, 70, 150, 110]', 1], ['zones[].code', 'enum(A, B, C)', 'A', 1],
    ['zones[].area_m2', 'number', '1240', 1], ['robots[].battery', 'integer 0~100', '72', 1], ['robots[].last_seen', 'string(ISO 8601)', '2026-12-06T14:32:05+09:00', 1]
  ];

  var NAV = [
    { id: 'analysis', name: '외벽 분석', icon: 'scan' },
    { id: 'zones', name: '구역 분류·견적', icon: 'zone' },
    { id: 'robots', name: '로봇 상태·인터록', icon: 'robot' },
    { id: 'api', name: 'API 명세·모의 서버', icon: 'api' }
  ];
  var GUIDE = [
    ['예시 외벽 불러오기', 'analysis'], ['분석 진행(업로드 → 분석 중 → 완료)', 'analysis'], ['탐지 결과 겹침·필터·상자 선택', 'analysis'],
    ['구역 분류와 견적', 'zones'], ['단가 바꿔 재계산', 'zones'], ['로봇 상태와 인터록 시연', 'robots'], ['API 명세와 비교 결과', 'api']
  ];

  var isMobile = function () { return window.innerWidth <= 760; };
  var st = {
    view: 'analysis', role: 'admin', target: 'mock',
    open: isMobile() ? null : 'AN-1206-015',
    phase: 'empty', img: null, imgName: '', filter: { stain: 1, crack: 1, eff: 1, att: 1 }, sel: null,
    prices: { A: 3200, B: 5800, C: 0 }, priceEdit: false, priceLog: '2026-12-01 김○○(관리자)',
    period: '7', ep: 'get', cmpAt: '2026-12-06 14:05', seq: 413,
    guideMin: window.innerWidth <= 1100, guideCur: -1
  };

  /* ---------- helpers ---------- */
  var $ = function (s) { return document.querySelector(s); };
  var busyT, toastT;
  function work(msg, ms, fn, done) {
    var b = $('#busy'); $('#busyMsg').textContent = msg; b.hidden = false;
    clearTimeout(busyT);
    busyT = setTimeout(function () { b.hidden = true; if (fn) fn(); render(); if (done) toast(done); }, ms);
  }
  function toast(msg, bad) {
    var t = $('#toast'); t.className = 'toast' + (bad ? ' bad' : ''); t.innerHTML = ic(bad ? 'alert' : 'check', 16) + '<span>' + esc(msg) + '</span>'; t.hidden = false;
    clearTimeout(toastT); toastT = setTimeout(function () { t.hidden = true; }, 1800);
  }
  function emptyBox(icon, title, text, btns) {
    return '<div class="empty">' + ic(icon, 36) + '<h3>' + title + '</h3><p>' + text + '</p><div class="row">' + btns + '</div></div>';
  }
  function zoneAmt(z) { return z.area * st.prices[z.id]; }
  function totals() { var s = 0; ZONES.forEach(function (z) { s += zoneAmt(z); }); var v = Math.floor(s * 0.1); return { s: s, v: v, t: s + v }; }

  /* ---------- facade SVG ---------- */
  function facade(inner) {
    var s = '<svg class="facade" viewBox="0 0 800 560" role="img" aria-label="가상 건물 외벽 이미지(예시)">';
    if (st.img && st.img !== 'sample') {
      s += '<rect width="800" height="560" fill="#ddd"/><image href="' + esc(st.img) + '" x="0" y="0" width="800" height="560" preserveAspectRatio="xMidYMid slice"/>';
    } else {
      s += '<rect width="800" height="560" fill="#EEF1F4"/><rect x="0" y="540" width="800" height="20" fill="#C9CDD3"/>';
      s += '<rect x="60" y="40" width="680" height="500" fill="#D8D3CA"/><rect x="52" y="36" width="696" height="24" fill="#C4BEB3"/>';
      for (var f = 0; f < 8; f++) {
        var y = 60 + f * 60;
        s += '<rect x="60" y="' + (y + 54) + '" width="680" height="6" fill="#C7C1B6"/>';
        s += '<text x="30" y="' + (y + 36) + '" font-size="15" fill="#6B7280" text-anchor="middle">' + (8 - f) + 'F</text>';
        for (var c = 0; c < 10; c++) {
          var x = 60 + c * 68 + 12;
          if (f === 7 && (c === 4 || c === 5)) continue;
          s += '<rect x="' + x + '" y="' + (y + 10) + '" width="44" height="38" fill="#9DB0C2"/><rect x="' + (x + 21) + '" y="' + (y + 10) + '" width="2" height="38" fill="#7F93A6"/>';
        }
      }
      s += '<rect x="340" y="490" width="120" height="50" fill="#6F8193"/><rect x="398" y="490" width="4" height="50" fill="#56667A"/><rect x="326" y="480" width="148" height="10" fill="#8A8F98"/>';
      s += '<rect x="606" y="66" width="128" height="40" fill="#F4F1EA" stroke="#A9A39A"/><text x="670" y="92" font-size="16" fill="#8A8F98" text-anchor="middle">간판</text>';
      // stains
      s += '<g fill="#5B5446" opacity=".35"><ellipse cx="150" cy="120" rx="70" ry="45"/><rect x="100" y="120" width="14" height="60"/><rect x="170" y="130" width="10" height="50"/></g>';
      s += '<g fill="#5B5446" opacity=".3"><ellipse cx="525" cy="290" rx="50" ry="34"/><ellipse cx="645" cy="415" rx="40" ry="30"/><rect x="260" y="500" width="120" height="30"/></g>';
      // cracks
      s += '<g fill="none" stroke="#3B3530" stroke-width="2.2"><polyline points="352,142 345,170 358,196 346,226 355,258"/><polyline points="152,348 172,338 190,352 218,340"/><polyline points="656,152 650,180 662,206 652,238"/></g>';
      // efflorescence
      s += '<g fill="#FFFFFF" opacity=".85"><rect x="266" y="306" width="10" height="48"/><rect x="284" y="310" width="8" height="40"/><rect x="300" y="306" width="9" height="44"/><rect x="540" y="108" width="9" height="42"/><rect x="558" y="112" width="8" height="36"/><rect x="573" y="108" width="8" height="40"/></g>';
      // attachments
      s += '<g fill="#5A4632"><ellipse cx="422" cy="80" rx="18" ry="11"/><rect x="704" y="302" width="18" height="32"/></g>';
    }
    return s + (inner || '') + '</svg>';
  }
  function boxes() {
    return DET.map(function (d) {
      var t = TY[d.t], on = st.filter[d.t], sel = st.sel === d.id;
      if (!on) return '';
      var lab = t.name + ' ' + d.c.toFixed(2), lw = lab.length * 10 + 12;
      var ly = d.y - 22 < 0 ? d.y + d.h : d.y - 22;
      return '<g class="box' + (sel ? ' sel' : '') + (st.sel && !sel ? ' dim' : '') + '" data-act="selBox" data-id="' + d.id + '" tabindex="0" role="button" aria-label="' + d.id + ' ' + lab + '">' +
        '<rect class="b" x="' + d.x + '" y="' + d.y + '" width="' + d.w + '" height="' + d.h + '" stroke="' + t.color + '"/>' +
        '<rect x="' + d.x + '" y="' + ly + '" width="' + lw + '" height="22" fill="' + t.color + '"/>' +
        '<text x="' + (d.x + 6) + '" y="' + (ly + 16) + '">' + lab + '</text></g>';
    }).join('');
  }
  function zoneLayer() {
    var a = ZONES[0], b = ZONES[1], c = ZONES[2];
    var g = '<path d="M60 60h680v480H60z M60 60h300v180H60z M440 240h300v120H440z M600 60h140v60H600z M326 480h148v60H326z" fill-rule="evenodd" fill="' + a.color + '" fill-opacity="' + a.op + '" stroke="' + a.color + '" stroke-width="2"/>';
    g += '<g fill="' + b.color + '" fill-opacity="' + b.op + '" stroke="' + b.color + '" stroke-width="2"><rect x="60" y="60" width="300" height="180"/><rect x="440" y="240" width="300" height="120"/></g>';
    g += '<g fill="' + c.color + '" fill-opacity="' + c.op + '" stroke="' + c.color + '" stroke-width="2"><rect x="600" y="60" width="140" height="60"/><rect x="326" y="480" width="148" height="60"/></g>';
    function lb(x, y, t, col) { return '<rect x="' + x + '" y="' + y + '" width="' + (t.length * 15 + 14) + '" height="26" fill="#fff" stroke="' + col + '" stroke-width="2"/><text x="' + (x + 7) + '" y="' + (y + 19) + '" font-size="16" font-weight="700" fill="' + col + '">' + t + '</text>'; }
    g += lb(80, 420, 'A 일반 세척', '#1D4ED8') + lb(76, 76, 'B 집중 세척', '#B45309') + lb(456, 254, 'B 집중 세척', '#B45309') + lb(610, 128, 'C 제외', '#374151') + lb(345, 448, 'C 제외', '#374151');
    return g;
  }

  /* ---------- views ---------- */
  function vAnalysis() {
    var h = '<div class="ttl"><h1>외벽 분석</h1><span>외벽 이미지를 올리면 모의 서버가 명세대로 탐지 결과를 돌려줍니다</span></div>';
    var showList = !isMobile() || !st.open;
    if (showList) {
      h += '<section class="pn" id="hist"><div class="ph"><h2>분석 목록</h2><button class="btn pri sm" data-act="open" data-id="AN-1206-015">' + ic('upload', 16) + '새 분석</button></div><div class="tw"><table><thead><tr><th>분석 ID</th><th>건물·입면</th><th>요청 시각</th><th>상태</th><th class="num">탐지</th></tr></thead><tbody>';
      HIST.forEach(function (r) {
        var cur = r.id === 'AN-1206-015' ? st.phase : 'done';
        var s = r.st === 'done' || cur === 'done' ? '<span class="st ok">완료</span>' : cur === 'empty' ? '<span class="st idle">이미지 대기</span>' : '<span class="st run">' + (cur === 'uploaded' ? '업로드됨' : '분석 중') + '</span>';
        var n = r.n != null ? r.n : (cur === 'done' ? DET.length : '-');
        h += '<tr class="click' + (st.open === r.id ? ' cur' : '') + '" data-act="open" data-id="' + r.id + '"><td>' + r.id + '</td><td>' + r.bld + '</td><td>' + r.at + '</td><td>' + s + '</td><td class="num">' + n + '</td></tr>';
      });
      h += '</tbody></table></div></section>';
    }
    if (!st.open) return h;
    if (st.open !== 'AN-1206-015') {
      return h + '<section class="pn" id="ws">' + emptyBox('info', '지난 분석은 이 시안에서 요약만 보관합니다', '오늘 요청한 AN-1206-015에서 업로드부터 견적까지 흐름을 확인해 주세요.', '<button class="btn pri" data-act="open" data-id="AN-1206-015">AN-1206-015 열기</button>' + (isMobile() ? '<button class="btn" data-act="closeWs">' + ic('list', 16) + '목록으로</button>' : '')) + '</section>';
    }
    var ph = st.phase;
    var steps = [['업로드', ph !== 'empty'], ['분석 중', ph === 'analyzing' || ph === 'done'], ['완료', ph === 'done']];
    h += '<div id="ws">';
    if (isMobile()) h += '<div class="row" style="margin-bottom:10px"><button class="btn" data-act="closeWs">' + ic('back', 16) + '분석 목록</button></div>';
    h += '<div class="steps" id="steps">' + steps.map(function (s, i) {
      var cls = s[1] && !(i === 1 && ph === 'analyzing') ? 'done' : '';
      if ((ph === 'empty' && i === 0) || (ph === 'uploaded' && i === 1) || (ph === 'analyzing' && i === 1)) cls = 'now';
      if (ph === 'done') cls = 'done';
      var sub = i === 0 ? (ph === 'empty' ? '대기' : (st.img === 'sample' ? '예시 외벽' : '파일')) : i === 1 ? (ph === 'analyzing' ? '진행 중' : ph === 'done' ? '1.8초' : '대기') : (ph === 'done' ? DET.length + '건 탐지' : '대기');
      return '<div class="' + cls + '" data-step="' + i + '"><i>' + (cls === 'done' ? ic('check', 14) : i + 1) + '</i>' + s[0] + '<small>' + sub + '</small></div>';
    }).join('') + '</div>';
    h += '<div class="work"><section class="stage" id="stage"><div class="ph"><h2>AN-1206-015 · ○○ 오피스 A동 남측 입면</h2><span class="meta">8층 · 이미지 800×560</span></div>';
    if (ph === 'empty') {
      h += emptyBox('image', '외벽 이미지를 올려 주세요', '예시 외벽을 불러오거나 가지고 있는 외벽 이미지 파일을 선택합니다.', '<button class="btn pri" data-act="sample">' + ic('image', 16) + '예시 외벽 불러오기</button><label class="btn file">' + ic('upload', 16) + '파일 선택<input type="file" id="file" accept="image/*"></label>');
    } else {
      h += '<div class="canvas">' + facade(ph === 'done' ? boxes() : '') + '</div>';
      if (st.img !== 'sample') h += '<div class="note" id="fileNote">선택한 이미지(' + esc(st.imgName) + ')를 표시했습니다. 탐지 상자와 수치는 예시 결과이며 이 이미지를 실제로 분석한 것이 아닙니다.</div>';
      if (ph === 'done') h += '<div class="engine" id="engineLine"><span>엔진 버전 <b>v0.3(모의)</b></span><span>응답 출처 <b>모의 서버</b></span><span>분석 ID AN-1206-015</span><span>완료 2026-12-06 ' + st.doneAt + '</span></div>';
      h += '<div class="row" style="padding:10px 14px">';
      if (ph === 'uploaded') h += '<button class="btn pri" data-act="analyze" id="analyzeBtn"' + (st.target === 'engine' ? ' disabled' : '') + '>' + ic('play', 16) + '분석 요청</button>';
      if (ph === 'done') h += '<a class="btn pri" href="#/zones">' + ic('zone', 16) + '구역 분류·견적 보기</a>';
      h += '<button class="btn" data-act="reset">' + ic('refresh', 16) + '다른 이미지</button></div>';
    }
    h += '</section><section class="pn" id="detPanel" style="margin:0"><div class="ph"><h2>탐지 목록</h2><span class="meta">' + (ph === 'done' ? '표시 ' + DET.filter(function (d) { return st.filter[d.t]; }).length + ' / ' + DET.length + '건' : '') + '</span></div>';
    if (ph !== 'done') {
      h += emptyBox('empty', '아직 탐지 결과가 없습니다', ph === 'uploaded' ? '분석을 요청하면 모의 서버가 결과를 돌려줍니다.' : ph === 'analyzing' ? '외벽 분석 중입니다.' : '먼저 외벽 이미지를 올려 주세요.',
        ph === 'uploaded' ? '<button class="btn pri" data-act="analyze"' + (st.target === 'engine' ? ' disabled' : '') + '>' + ic('play', 16) + '분석 요청</button>' : ph === 'empty' ? '<button class="btn pri" data-act="sample">' + ic('image', 16) + '예시 외벽 불러오기</button>' : '');
    } else {
      h += '<div class="filters" id="filters">' + TYPES.map(function (t) {
        var n = DET.filter(function (d) { return d.t === t.id; }).length;
        return '<button class="chip' + (st.filter[t.id] ? '' : ' off') + '" data-act="filter" data-id="' + t.id + '" aria-pressed="' + !!st.filter[t.id] + '"><span class="sw" style="background:' + t.color + '"></span>' + t.name + ' <b>' + n + '</b></button>';
      }).join('') + '</div>';
      var rows = DET.filter(function (d) { return st.filter[d.t]; });
      if (!rows.length) h += emptyBox('empty', '선택한 유형이 없습니다', '유형 필터를 하나 이상 켜 주세요.', '<button class="btn" data-act="filterAll">전체 유형 보기</button>');
      else {
        h += '<div class="tw"><table id="detTable"><thead><tr><th>ID</th><th>유형</th><th class="num">신뢰도</th><th>위치</th></tr></thead><tbody>';
        rows.forEach(function (d) {
          var t = TY[d.t];
          h += '<tr class="click' + (st.sel === d.id ? ' sel' : '') + '" data-act="selRow" data-id="' + d.id + '" data-row="' + d.id + '"><td>' + d.id + '</td><td><span class="sw" style="background:' + t.color + '"></span>' + t.name + '</td><td class="num">' + d.c.toFixed(2) + '</td><td>' + loc(d) + '</td></tr>';
        });
        h += '</tbody></table></div>';
      }
    }
    h += '</section></div></div>';
    return h;
  }

  function vZones() {
    var h = '<div class="ttl"><h1>구역 분류·견적</h1><span>탐지 결과로 작업 구역을 나누고 구역별 면적과 단가로 견적을 냅니다</span></div>';
    if (st.phase !== 'done') return h + '<section class="pn">' + emptyBox('zone', '아직 분석이 끝난 외벽이 없습니다', '외벽 분석을 마치면 같은 이미지에 구역이 칠해지고 견적이 계산됩니다.', '<a class="btn pri" href="#/analysis">' + ic('scan', 16) + '외벽 분석으로 이동</a>') + '</section>';
    var T = totals();
    h += '<div class="zgrid"><section class="stage" id="zoneMap"><div class="ph"><h2>작업 구역 지도</h2><span class="meta">AN-1206-015 · ○○ 오피스 A동 남측 입면</span></div><div class="canvas">' + facade(zoneLayer()) + '</div>';
    h += '<div class="legend">' + ZONES.map(function (z) { return '<span><span class="sw" style="background:' + z.color + ';opacity:.7"></span>' + z.name + ' ' + z.area.toLocaleString() + '㎡</span>'; }).join('') + '</div></section>';
    h += '<section class="pn quote" id="quote" style="margin:0"><div class="ph"><h2>외벽 청소 견적서 (예시)</h2><span class="meta">QT-1206-015</span></div>';
    h += '<dl class="qh"><dt>건물</dt><dd>○○ 오피스 A동 남측 입면(8층)</dd><dt>근거</dt><dd>분석 AN-1206-015 · 엔진 v0.3(모의)</dd><dt>작성</dt><dd>2026-12-06 · 김○○</dd></dl>';
    h += '<div class="tw"><table id="qTable"><thead><tr><th>구역</th><th class="num">면적(㎡)</th><th class="num">단가(원/㎡)</th><th class="num">금액(원)</th></tr></thead><tbody>';
    ZONES.forEach(function (z) {
      h += '<tr data-zone="' + z.id + '"><td><span class="sw" style="background:' + z.color + ';opacity:.7"></span><b>' + z.name + '</b><br><span style="font-size:12px;color:var(--ink3)">' + z.work + '</span></td><td class="num">' + z.area.toLocaleString() + '</td><td class="num" data-k="price">' + won(st.prices[z.id]) + '</td><td class="num" data-k="amt">' + won(zoneAmt(z)) + '</td></tr>';
    });
    h += '</tbody><tfoot><tr><td colspan="3">공급가액</td><td class="num" id="qSum">' + won(T.s) + '</td></tr><tr><td colspan="3">부가세(10%)</td><td class="num" id="qVat">' + won(T.v) + '</td></tr><tr><td colspan="3">합계</td><td class="num" id="qTot">' + won(T.t) + '</td></tr></tfoot></table></div>';
    h += '<div class="won"><span>합계 금액</span><b id="qHan">일금 ' + hangul(T.t) + '원정 (₩' + won(T.t) + ')</b></div>';
    h += '<div class="pricebar" id="priceBar"><span>' + ic('info', 14) + ' 단가는 관리자 설정 값입니다 · 마지막 변경 ' + st.priceLog + '</span>';
    if (st.role === 'admin') h += '<button class="btn" data-act="priceEdit" id="priceBtn">단가 설정</button>';
    else h += '<button class="btn" id="priceBtn" disabled>' + ic('lock', 14) + '단가 설정</button><span class="lock" id="lockMsg">' + ic('lock', 14) + '현장 담당자는 단가를 바꿀 수 없습니다(관리자 전용)</span>';
    h += '</div>';
    if (st.priceEdit && st.role === 'admin') {
      h += '<form class="pedit" id="pedit">' + ZONES.map(function (z) { return '<label>' + z.name + ' 단가(원/㎡)<input type="number" min="0" step="100" inputmode="numeric" name="' + z.id + '" value="' + st.prices[z.id] + '"></label>'; }).join('') +
        '<div class="row"><button class="btn pri" type="submit" id="priceSave">저장하고 다시 계산</button><button class="btn" type="button" data-act="priceCancel">취소</button></div></form>';
    }
    h += '</section></div>';
    return h;
  }

  function vRobots() {
    var h = '<div class="ttl"><h1>로봇 상태·안전 인터록</h1><span>○○ 오피스 A동 현장 · 모의 서버 응답 기준</span></div><div class="rgrid" id="robots">';
    var SN = { work: ['run', '작업 중'], idle: ['idle', '대기'], stop: ['stop', '정지'] };
    ROBOTS.forEach(function (r) {
      var s = SN[r.st];
      h += '<section class="rcard ' + (r.st === 'stop' ? 'stop' : r.st === 'idle' ? 'idle' : '') + '" data-robot="' + r.id + '"><div class="rh"><b>' + r.name + '</b><span class="st ' + s[0] + '" data-k="state">' + s[1] + '</span></div>';
      h += '<dl><div><dt>배터리</dt><dd>' + r.bat + '%<span class="bat"><i style="width:' + r.bat + '%"></i></span></dd></div><div><dt>현재 층</dt><dd>' + r.floor + '</dd></div><div><dt>마지막 통신</dt><dd>' + r.last + '</dd></div><div><dt>작업</dt><dd style="font-size:13px">' + r.job + '</dd></div></dl>';
      if (r.st === 'stop') h += '<div class="why">' + ic('alert', 14) + ' 인터록 정지: ' + r.why + ' · 해제 전까지 작업 재개 불가</div>';
      h += '</section>';
    });
    h += '</div>';
    var from = PERIODS.filter(function (p) { return p.id === st.period; })[0].from;
    var rows = LOGS.filter(function (l) { return l.d >= from; });
    var open = LOGS.filter(function (l) { return !l.rt; }).length;
    h += '<section class="pn" id="logs"><div class="ph"><div class="lt"><h2>안전 인터록 로그</h2><span class="cnt-open' + (open ? ' has' : '') + '" id="openCnt">미해제 ' + open + '건</span></div><div class="row"><div class="seg" role="group" aria-label="기간">' +
      PERIODS.map(function (p) { return '<button data-act="period" data-id="' + p.id + '" class="' + (st.period === p.id ? 'on' : '') + '">' + p.name + '</button>'; }).join('') +
      '</div><button class="btn warn" data-act="interlock" id="ilBtn">' + ic('alert', 16) + '인터록 발생 시연</button></div></div>';
    if (!rows.length) h += emptyBox('empty', '이 기간에 인터록 기록이 없습니다', '기간을 넓혀 지난 기록을 확인하세요.', '<button class="btn" data-act="period" data-id="30">최근 30일 보기</button>');
    else {
      h += '<div class="tw"><table id="logTable"><thead><tr><th>번호</th><th>발생 시각</th><th>로봇</th><th>원인</th><th>상세</th><th>해제 시각</th><th>해제자</th></tr></thead><tbody>';
      rows.forEach(function (l) {
        h += '<tr class="' + (l.rt ? '' : 'open') + '" data-log="' + l.no + '"><td>' + l.no + '</td><td>' + l.d.slice(5) + ' ' + l.t + '</td><td>' + l.r + '</td><td><b>' + l.cause + '</b></td><td>' + l.det + '</td>' +
          (l.rt ? '<td>' + l.rt + '</td><td>' + l.by + '</td>' : '<td><span class="st stop">미해제</span></td><td><button class="btn sm pri" data-act="release" data-id="' + l.no + '">해제</button></td>') + '</tr>';
      });
      h += '</tbody></table></div>';
    }
    h += '</section>';
    return h;
  }

  function vApi() {
    var base = st.target === 'mock' ? 'http://mock-server:8080/v1' : 'http://engine-test:9000/v1 (미연결)';
    var ep = EPS.filter(function (e) { return e.id === st.ep; })[0];
    var h = '<div class="ttl"><h1>API 명세·모의 서버</h1><span>엔진과 먼저 합의한 명세대로 모의 서버가 응답하고, 시험 엔진이 나오면 같은 명세로 비교합니다</span></div>';
    h += '<div class="agrid"><section class="pn eps" id="eps" style="margin:0"><div class="ph"><h2>엔드포인트</h2><span class="meta">명세 v1.2</span></div><div class="base">기준 주소 <code>' + base + '</code></div>' +
      EPS.map(function (e) { return '<button data-act="ep" data-id="' + e.id + '" class="' + (e.id === st.ep ? 'on' : '') + '"><span class="mth ' + (e.m === 'GET' ? 'g' : 'p') + '">' + e.m + '</span><span><code>' + e.path + '</code><small>' + e.name + '</small></span></button>'; }).join('') + '</section>';
    h += '<section class="pn" id="epDetail" style="margin:0"><div class="ph"><h2>' + ep.name + ' <code style="font-size:12px;color:var(--ink3);font-weight:400">' + ep.m + ' ' + ep.path + '</code></h2><span class="meta">응답 예시(일부) · ' + (st.target === 'mock' ? '모의 서버' : '명세 문서') + '</span></div><div class="pb">' +
      (ep.req ? '<h3 style="margin-bottom:6px">요청</h3><pre>' + esc(ep.req) + '</pre><h3 style="margin:12px 0 6px">응답 200</h3>' : '') + '<pre id="json">' + esc(ep.res) + '</pre></div></section></div>';
    h += '<section class="pn" id="cmp" style="margin-top:14px"><div class="ph"><h2>명세와 실제 응답 비교</h2><span class="meta">대상 GET /analyses/{id} · 마지막 실행 ' + st.cmpAt + '</span></div>';
    if (st.target === 'engine') {
      h += emptyBox('plug', '시험 엔진 미연결', '분석 엔진의 시험 주소가 아직 등록되지 않아 비교를 실행할 수 없습니다. 엔진 시험 주소가 나오면 같은 비교를 자동으로 실행합니다.', '<button class="btn pri" data-act="target" data-id="mock">모의 서버로 되돌리기</button>');
    } else {
      var okN = CMP.filter(function (c) { return c[3]; }).length;
      h += '<div class="sum" id="cmpSum"><span>검사 필드 <b>' + CMP.length + '</b>개</span><span style="color:var(--grn)">일치 <b>' + okN + '</b>개</span><span class="diff">차이 <b>' + (CMP.length - okN) + '</b>개 · confidence 소수점 자리</span><button class="btn sm" data-act="cmpRun" style="margin-left:auto">' + ic('refresh', 14) + '비교 다시 실행</button></div>';
      h += '<div class="tw"><table id="cmpTable"><thead><tr><th>필드</th><th>명세</th><th>실제 응답</th><th>결과</th><th>조치</th></tr></thead><tbody>';
      CMP.forEach(function (c) {
        h += '<tr class="' + (c[3] ? '' : 'open') + '"><td><code>' + c[0] + '</code></td><td>' + c[1] + '</td><td>' + esc(c[2]) + '</td><td>' + (c[3] ? '<span class="st ok">일치</span>' : '<span class="st stop">차이</span>') + '</td><td>' + (c[3] ? '-' : '화면은 소수 2자리로 반올림 표시, 엔진 담당에 명세 확인 요청') + '</td></tr>';
      });
      h += '</tbody></table></div>';
    }
    h += '</section>';
    return h;
  }

  /* ---------- render ---------- */
  function render() {
    document.querySelectorAll('.roles button').forEach(function (b) { b.classList.toggle('on', b.dataset.id === st.role); });
    document.querySelectorAll('.top .target button').forEach(function (b) { b.classList.toggle('on', b.dataset.id === st.target); });
    $('#nav').innerHTML = NAV.map(function (n) { return '<a href="#/' + n.id + '" class="' + (st.view === n.id ? 'on' : '') + '" data-nav="' + n.id + '">' + ic(n.icon, 18) + '<span>' + n.name + '</span></a>'; }).join('') +
      '<div class="navfoot"><b>○○ 오피스 A동</b>' + (st.role === 'admin' ? '관리자' : '현장 담당자') + ' 김○○</div>';
    $('#strip').innerHTML = st.target === 'engine' ? '<div class="strip" id="engineStrip">' + ic('alert', 16) + '<span>연결 대상: <b>분석 엔진(시험)</b> — <b>시험 엔진 미연결</b>. 엔진 시험 주소가 등록되지 않아 분석 요청을 보낼 수 없습니다.</span><button class="btn sm" data-act="target" data-id="mock">모의 서버로 되돌리기</button></div>' : '';
    var v = { analysis: vAnalysis, zones: vZones, robots: vRobots, api: vApi }[st.view];
    $('#view').innerHTML = v();
    var f = $('#file'); if (f) f.addEventListener('change', onFile);
    var pe = $('#pedit'); if (pe) pe.addEventListener('submit', onPrice);
    renderGuide();
  }
  function renderGuide() {
    var g = $('#guide');
    g.className = 'guide' + (st.guideMin ? ' min' : '');
    document.body.classList.toggle('guide-open', !st.guideMin);
    g.innerHTML = '<div class="gh"><b>' + ic('guide', 16) + '<span>시연 안내 7단계</span></b><button class="btn sm" data-act="guide" aria-expanded="' + !st.guideMin + '">' + (st.guideMin ? '펼치기' : '접기') + '</button></div>' +
      '<div class="gb"><ol>' + GUIDE.map(function (s, i) { return '<li class="' + (st.guideCur === i ? 'cur' : '') + '"><button data-act="gstep" data-id="' + i + '">' + s[0] + '</button></li>'; }).join('') + '</ol><div class="gnote">단계를 누르면 해당 화면으로 이동합니다.</div></div>';
  }

  function onFile(e) {
    var file = e.target.files && e.target.files[0]; if (!file) return;
    var url = URL.createObjectURL(file);
    work('이미지 업로드 중...', 400, function () { st.img = url; st.imgName = file.name; st.phase = 'uploaded'; st.sel = null; }, '이미지를 올렸습니다. 결과는 예시로 표시됩니다');
  }
  function onPrice(e) {
    e.preventDefault();
    var fd = new FormData(e.target), np = {};
    ZONES.forEach(function (z) { var v = parseInt(fd.get(z.id), 10); np[z.id] = isNaN(v) || v < 0 ? 0 : v; });
    work('견적 계산 중...', 500, function () { st.prices = np; st.priceEdit = false; st.priceLog = '2026-12-06 ' + clock().slice(0, 5) + ' 김○○(관리자)'; }, '단가를 바꿔 견적을 다시 계산했습니다');
  }

  var ACT = {
    role: function (id) { if (id === st.role) return; work('역할 전환 중...', 350, function () { st.role = id; st.priceEdit = false; }, (id === 'admin' ? '관리자' : '현장 담당자') + '로 보는 중입니다'); },
    target: function (id) {
      if (id === st.target) return;
      work(id === 'engine' ? '분석 엔진(시험) 연결 확인 중...' : '모의 서버 연결 중...', 500, function () { st.target = id; }, id === 'engine' ? '시험 엔진 미연결 — 모의 서버로 되돌릴 수 있습니다' : '모의 서버에 연결했습니다');
    },
    open: function (id) { work('분석 불러오는 중...', 300, function () { st.open = id; st.sel = null; }); },
    closeWs: function () { work('목록 불러오는 중...', 300, function () { st.open = null; }); },
    sample: function () { work('예시 외벽 불러오는 중...', 450, function () { st.img = 'sample'; st.imgName = ''; st.phase = 'uploaded'; st.sel = null; }, '예시 외벽을 올렸습니다'); },
    reset: function () { work('초기화 중...', 300, function () { st.img = null; st.phase = 'empty'; st.sel = null; }); },
    analyze: function () {
      if (st.target === 'engine') { toast('시험 엔진 미연결 — 모의 서버로 바꿔 주세요', true); return; }
      st.phase = 'analyzing'; render();
      work('외벽 분석 중... (모의 서버 응답 대기)', 600, function () { st.phase = 'done'; st.doneAt = clock(); st.filter = { stain: 1, crack: 1, eff: 1, att: 1 }; }, '분석 완료 — 탐지 ' + DET.length + '건');
    },
    filter: function (id) { st.filter[id] = st.filter[id] ? 0 : 1; if (st.sel && !st.filter[DET.filter(function (d) { return d.id === st.sel; })[0].t]) st.sel = null; render(); },
    filterAll: function () { st.filter = { stain: 1, crack: 1, eff: 1, att: 1 }; render(); },
    selBox: function (id) {
      st.sel = st.sel === id ? null : id; render();
      var r = document.querySelector('[data-row="' + id + '"]'); if (r && st.sel) r.scrollIntoView({ block: 'nearest' });
    },
    selRow: function (id) { st.sel = st.sel === id ? null : id; render(); },
    priceEdit: function () { st.priceEdit = true; render(); var i = document.querySelector('#pedit input'); if (i) i.focus(); },
    priceCancel: function () { st.priceEdit = false; render(); },
    period: function (id) { work('인터록 로그 조회 중...', 350, function () { st.period = id; }); },
    interlock: function () {
      var cause = CAUSES[(st.seq - 413) % CAUSES.length];
      work('인터록 신호 수신 중...', 500, function () {
        var t = clock();
        LOGS.unshift({ no: 'IL-0' + st.seq, d: '2026-12-06', t: t.slice(0, 5), r: '벽결 1호', cause: cause, det: CDET[cause], rt: '', by: '' });
        st.seq++;
        var r = ROBOTS[0]; r.st = 'stop'; r.why = cause; r.last = t;
      }, '벽결 1호 인터록 정지 — ' + cause);
    },
    release: function (id) {
      work('인터록 해제 처리 중...', 450, function () {
        var l = LOGS.filter(function (x) { return x.no === id; })[0]; l.rt = clock().slice(0, 5); l.by = '김○○';
        var r = ROBOTS.filter(function (x) { return x.name === l.r; })[0];
        if (!LOGS.some(function (x) { return !x.rt && x.r === r.name; })) { r.st = 'idle'; r.why = ''; r.job = '대기(인터록 해제 후 점검)'; }
      }, id + ' 해제했습니다');
    },
    ep: function (id) { work('응답 예시 불러오는 중...', 300, function () { st.ep = id; }); },
    cmpRun: function () { work('명세와 응답 비교 중...', 550, function () { st.cmpAt = '2026-12-06 ' + clock().slice(0, 5); }, '비교 완료 — 13개 중 12개 일치, 1개 차이'); },
    guide: function () { st.guideMin = !st.guideMin; renderGuide(); },
    gstep: function (id) {
      var i = +id; st.guideCur = i; var to = GUIDE[i][1];
      if (to === 'analysis' && !st.open) st.open = 'AN-1206-015';
      if (window.innerWidth <= 1100) st.guideMin = true;
      if (location.hash !== '#/' + to) location.hash = '#/' + to; else render();
      window.scrollTo(0, 0);
    }
  };

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]'); if (!el || el.disabled) return;
    var fn = ACT[el.dataset.act]; if (!fn) return;
    e.preventDefault(); fn(el.dataset.id);
  });
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('g.box')) { e.preventDefault(); ACT.selBox(e.target.dataset.id); }
  });
  function route() {
    var v = (location.hash.match(/^#\/(\w+)/) || [])[1];
    st.view = NAV.some(function (n) { return n.id === v; }) ? v : 'analysis';
    render();
  }
  window.addEventListener('hashchange', function () {
    var b = $('#busy'); $('#busyMsg').textContent = '화면 불러오는 중...'; b.hidden = false;
    clearTimeout(busyT); busyT = setTimeout(function () { b.hidden = true; route(); window.scrollTo(0, 0); }, 300);
  });
  route();
})();
