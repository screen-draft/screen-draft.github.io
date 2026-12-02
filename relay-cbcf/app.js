/* 바로닿음 | 현장 회신 — 정적 시안. 서버 없음, 상태는 메모리. */
(function () {
  'use strict';

  var DAY = 86400000, MIN = 60000;
  var SELF = 't2'; // 이 태블릿
  var RES = {
    defect: [{ k: 'bad', t: '불량 맞음', tone: 'bad', ic: 'alert' }, { k: 'ok', t: '정상', tone: 'ok', ic: 'check' }, { k: 'more', t: '추가 확인 필요', tone: 'warn', ic: 'refresh' }],
    ship: [{ k: 'can', t: '안내일 가능', tone: 'ok', ic: 'check' }, { k: 'late', t: '지연', tone: 'bad', ic: 'alert' }, { k: 'recheck', t: '확인 후 재회신', tone: 'warn', ic: 'refresh' }]
  };
  var TYPE = { defect: '불량 판정', ship: '배송 일정' };

  var S = {
    view: 'split', csTab: 'defect', fieldTab: 'now', adminTab: 'history',
    soundOn: false, muted: false, offline: false, lastBeep: 0, beeps: 0,
    csDenied: false, guideOpen: true, editing: null, editPick: null, editReason: '',
    author: '김○○', unresp: 15, unrespDraft: 15,
    flt: { period: '7', type: 'all' },
    csIds: [
      { id: 'cs-desk-01', co: '외주 CS 업체 A', issued: -62, state: 'on' }
    ],
    devices: [
      { id: 't1', name: '현장 태블릿 1', place: '포장 라인', token: 'f/K7mQ', state: 'on', last: -14 * MIN },
      { id: 't2', name: '현장 태블릿 2', place: '출고장', token: 'f/x9Rw', state: 'on', last: -3 * MIN },
      { id: 't3', name: '현장 태블릿 3', place: '검사실', token: 'f/P2tz', state: 'off', last: -128 * MIN }
    ],
    reqs: [], delays: [], confirm: null, zoom: null,
    dd: null, sd: null, seq: 21, photos: [], sampleN: 0, flash: null
  };

  /* ---------- helpers ---------- */
  function $(s) { return document.querySelector(s); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function ic(n, c) { return '<svg class="ic ' + (c || '') + '" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function md(ms) { var d = new Date(ms); return pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function hm(ms) { var d = new Date(ms); return pad(d.getHours()) + ':' + pad(d.getMinutes()); }
  function hms(ms) { var d = new Date(ms); return hm(ms) + ':' + pad(d.getSeconds()); }
  function dt(ms) { return md(ms) + ' ' + hm(ms); }
  function dur(sec) { sec = Math.max(0, Math.round(sec)); var m = Math.floor(sec / 60), s = sec % 60; return m ? m + '분 ' + s + '초' : s + '초'; }
  function clock(sec) { sec = Math.max(0, Math.floor(sec)); return Math.floor(sec / 60) + ':' + pad(sec % 60); }
  function dev(id) { for (var i = 0; i < S.devices.length; i++) if (S.devices[i].id === id) return S.devices[i]; return null; }
  function req(id) { for (var i = 0; i < S.reqs.length; i++) if (S.reqs[i].id === id) return S.reqs[i]; return null; }
  function resOf(r, k) { var a = RES[r.type]; for (var i = 0; i < a.length; i++) if (a[i].k === k) return a[i]; return null; }
  function nowId() { return 'RQ-' + md(Date.now()).replace('-', '') + '-' + String(S.seq++).padStart(3, '0'); }
  function wide() { return window.innerWidth >= 1101; }
  function narrow() { return window.innerWidth <= 760; }
  function openDelays() { return S.delays.filter(function (x) { var r = req(x.id); return r && r.status === 'wait'; }).length; }
  function csCur() { for (var i = 0; i < S.csIds.length; i++) if (S.csIds[i].state === 'on') return S.csIds[i]; return null; }

  /* ---------- 가상 제품 사진 (canvas) ---------- */
  function samplePhoto(k) {
    var c = document.createElement('canvas'); c.width = 480; c.height = 360;
    var g = c.getContext('2d');
    var bg = ['#D8D2C8', '#CBD3D8', '#E0D9CE'][k % 3];
    g.fillStyle = bg; g.fillRect(0, 0, 480, 360);
    // 잔무늬
    for (var i = 0; i < 900; i++) { g.fillStyle = 'rgba(0,0,0,' + (Math.random() * 0.05) + ')'; g.fillRect(Math.random() * 480, Math.random() * 360, 2, 2); }
    g.fillStyle = 'rgba(0,0,0,.12)'; g.beginPath(); g.ellipse(240, 300, 170, 26, 0, 0, Math.PI * 2); g.fill();
    g.lineJoin = 'round'; g.lineCap = 'round';
    if (k % 3 === 0) { // 밀폐용기, 뚜껑 패킹 들뜸
      g.fillStyle = '#EEF1F2'; g.strokeStyle = '#9AA4AA'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(90, 150); g.lineTo(390, 150); g.lineTo(372, 296); g.lineTo(108, 296); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = '#7FA7B3'; g.fillRect(78, 118, 324, 36); g.strokeStyle = '#4E7581'; g.strokeRect(78, 118, 324, 36);
      g.fillStyle = '#5D8794'; g.fillRect(70, 128, 18, 18); g.fillRect(392, 128, 18, 18);
      g.strokeStyle = '#E9E3D3'; g.lineWidth = 6; g.beginPath(); g.moveTo(84, 156); g.lineTo(250, 156);
      g.quadraticCurveTo(290, 176, 320, 166); g.quadraticCurveTo(350, 158, 396, 156); g.stroke();
      g.strokeStyle = '#D02B20'; g.lineWidth = 4; g.beginPath(); g.ellipse(300, 168, 50, 24, 0, 0, Math.PI * 2); g.stroke();
    } else if (k % 3 === 1) { // 접이식 빨래건조대 경첩 균열
      g.strokeStyle = '#B8C0C5'; g.lineWidth = 9;
      for (var j = 0; j < 6; j++) { g.beginPath(); g.moveTo(60, 90 + j * 34); g.lineTo(420, 90 + j * 34); g.stroke(); }
      g.strokeStyle = '#8D979D'; g.lineWidth = 12; g.beginPath(); g.moveTo(80, 70); g.lineTo(80, 290); g.moveTo(400, 70); g.lineTo(400, 290); g.stroke();
      g.fillStyle = '#5E686E'; g.fillRect(222, 150, 40, 52);
      g.strokeStyle = '#1E2326'; g.lineWidth = 2; g.beginPath(); g.moveTo(232, 152); g.lineTo(242, 172); g.lineTo(236, 184); g.lineTo(248, 200); g.stroke();
      g.strokeStyle = '#D02B20'; g.lineWidth = 4; g.beginPath(); g.arc(242, 176, 44, 0, Math.PI * 2); g.stroke();
    } else { // 진공 텀블러 찍힘
      g.fillStyle = '#AEB6BA'; g.strokeStyle = '#6F787D'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(180, 70); g.lineTo(300, 70); g.lineTo(292, 296); g.lineTo(188, 296); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = '#3F474C'; g.fillRect(174, 52, 132, 26);
      g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(200, 84, 14, 200);
      g.fillStyle = '#868F94'; g.beginPath(); g.ellipse(262, 232, 18, 12, -0.3, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#D02B20'; g.lineWidth = 4; g.beginPath(); g.arc(262, 232, 36, 0, Math.PI * 2); g.stroke();
    }
    g.fillStyle = 'rgba(20,24,28,.72)'; g.fillRect(0, 326, 480, 34);
    g.fillStyle = '#fff'; g.font = '600 15px sans-serif';
    g.fillText('예시 사진 · 가상 제품 (' + ['솔빛 밀폐용기', '솔빛 빨래건조대', '솔빛 진공 텀블러'][k % 3] + ')', 12, 348);
    return c.toDataURL('image/jpeg', 0.82);
  }

  /* ---------- 초기 데이터 ---------- */
  var DD = [
    { title: '솔빛 스테인리스 밀폐용기 3종 — 뚜껑 패킹 들뜸', sym: '고객이 받은 직후 대형 뚜껑의 실리콘 패킹 한쪽이 들떠 있어 잠기지 않는다고 함. 사용 전 상태라고 함.', dev: 't2' },
    { title: '솔빛 접이식 빨래건조대 — 경첩 부분 금', sym: '펼칠 때 오른쪽 경첩에서 소리가 나고 금이 보인다고 함. 배송 상자 겉면은 멀쩡했다고 함.', dev: 't2' }
  ];
  var SD = [
    { name: '김○○', tail: '4417', order: 'SB-20261128-0457', wb: '6402 1187 3350', wbDate: -4, promised: -1, ask: '안내받은 배송일이 지났는데 아직 못 받았다며 언제 도착하는지 문의함. 운송장 조회는 집하 이후 변동 없음.', dev: 't2' },
    { name: '김○○', tail: '9026', order: 'SB-20261130-0112', wb: '6402 1190 0784', wbDate: -2, promised: 1, ask: '이사 날짜 때문에 내일까지 꼭 받아야 한다고 함. 출고 여부 확인 요청.', dev: 't2' }
  ];
  function nextDD() { var d = DD[S.sampleN % DD.length]; S.dd = { title: d.title, sym: d.sym, dev: d.dev }; }
  function nextSD(i) { var d = SD[i % SD.length]; S.sd = { name: d.name, tail: d.tail, order: d.order, wb: d.wb, wbDate: md(Date.now() + d.wbDate * DAY), promised: md(Date.now() + d.promised * DAY), ask: d.ask, dev: d.dev, i: i }; }

  function seed() {
    var now = Date.now();
    var P = [samplePhoto(0), samplePhoto(1), samplePhoto(2)];
    var rows = [
      { d: -44, type: 'ship', dev: 't2', au: '박○○', title: '배송 일정 확인 — 솔빛 접이식 빨래건조대', res: 'can', memo: '오늘 오후 출고, 내일 도착 예정', took: 95, cust: ['최○○', '2281'], order: 'SB-20261016-0233' },
      { d: -38, type: 'defect', dev: 't1', au: '김○○', title: '솔빛 밀폐용기 대형 뚜껑 모서리 깨짐', res: 'bad', memo: '포장 라인 낙하 추정, 교환 진행', took: 140, ph: [0] },
      { d: -34, type: 'ship', dev: 't2', au: '이○○', title: '배송 일정 확인 — 솔빛 진공 텀블러 500', res: 'late', memo: '각인 공정 대기, 2일 늦게 출고', took: 210, cust: ['정○○', '7730'], order: 'SB-20261026-0871' },
      { d: -12, type: 'defect', dev: 't3', au: '박○○', title: '솔빛 진공 텀블러 바닥 찍힘', res: 'ok', memo: '출고 검사 사진상 정상, 배송 중 발생 추정', took: 310, ph: [2], late: true },
      { d: -6, type: 'ship', dev: 't1', au: '김○○', title: '배송 일정 확인 — 솔빛 밀폐용기 3종', res: 'recheck', memo: '집하 확인 후 다시 회신', took: 62, cust: ['한○○', '5184'], order: 'SB-20261124-0310' },
      { d: -3, type: 'defect', dev: 't2', au: '김○○', title: '솔빛 빨래건조대 다리 고무 빠짐', res: 'more', memo: '같은 로트 재고 확인 중', took: 48, ph: [1] },
      { d: -1, type: 'ship', dev: 't2', au: '이○○', title: '배송 일정 확인 — 솔빛 밀폐용기 3종', res: 'can', memo: '안내일 도착 가능', took: 37, cust: ['윤○○', '6652'], order: 'SB-20261129-0045' },
      { d: -0.12, type: 'defect', dev: 't2', au: '김○○', title: '솔빛 진공 텀블러 뚜껑 헛돎', res: 'bad', memo: '나사산 불량, 교환 출고', took: 55, ph: [2], edit: { from: 'ok', to: 'bad', why: '뚜껑을 다시 확인해 보니 나사산이 깎여 있음' } }
    ];
    var n = 1;
    rows.forEach(function (o) {
      var sent = now + o.d * DAY - 2 * 3600000 * (n % 3), base = new Date(sent);
      var r = {
        id: 'RQ-' + pad(base.getMonth() + 1) + pad(base.getDate()) + '-' + String(n + 3).padStart(3, '0'),
        type: o.type, dev: o.dev, author: o.au, title: o.title, sym: '', photos: (o.ph || []).map(function (i) { return P[i]; }),
        sentAt: sent, recvAt: sent + 800, status: 'done', acked: true, result: o.res, memo: o.memo,
        doneAt: sent + o.took * 1000, doneDev: o.dev, edits: [], late: !!o.late, csSeen: true, csId: 'cs-desk-01'
      };
      if (o.cust) { r.cust = { name: o.cust[0], tail: o.cust[1] }; r.order = o.order; r.wb = '6402 ' + (1000 + n * 37) + ' ' + (2000 + n * 211); r.ask = '배송 예정일 문의'; }
      if (o.edit) { r.result = o.edit.to; r.edits.push({ at: r.doneAt + 6 * MIN, from: o.edit.from, to: o.edit.to, why: o.edit.why, dev: o.dev }); }
      if (o.late) S.delays.push({ id: r.id, dev: r.dev, at: r.recvAt + 300000, sec: 300, title: r.title, seed: true });
      S.reqs.push(r); n++;
    });
    S.devices.forEach(function (d) { d.lastAt = now + d.last; });
    nextDD(); nextSD(0);
  }

  /* ---------- 소리 (Web Audio) ---------- */
  var ac = null;
  function enableSound() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!ac) ac = new AC();
      if (ac.resume) ac.resume();
    } catch (e) { ac = null; }
    S.soundOn = true; S.muted = false; S.lastBeep = 0;
    beep(true);
  }
  function beep(force) {
    if (!ac || !S.soundOn || S.muted) return;
    if (!force && !ringing()) return;
    var t = ac.currentTime;
    [880, 1175].forEach(function (f, i) {
      var o = ac.createOscillator(), g = ac.createGain(), st = t + i * 0.18;
      o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, st); g.gain.exponentialRampToValueAtTime(0.28, st + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, st + 0.16);
      o.connect(g); g.connect(ac.destination); o.start(st); o.stop(st + 0.18);
    });
    S.beeps++; S.lastBeep = Date.now();
    var ind = document.querySelectorAll('.ringing-dot'); ind.forEach(function (x) { x.classList.remove('pulse'); void x.offsetWidth; x.classList.add('pulse'); });
  }
  function selfOk() { var d = dev(SELF); return d && d.state !== 'revoked'; }
  function pendingSelf() { return S.reqs.filter(function (r) { return r.dev === SELF && r.status === 'wait' && r.recvAt; }); }
  function unacked() { return pendingSelf().filter(function (r) { return !r.acked; }); }
  function ringing() { return S.soundOn && !S.muted && !S.offline && selfOk() && unacked().length > 0; }

  /* ---------- 처리 표시·토스트 ---------- */
  var busyLock = false;
  function busy(text, ms, fn) {
    if (busyLock) return; busyLock = true;
    $('#busyT').textContent = text; $('#busy').hidden = false;
    setTimeout(function () { $('#busy').hidden = true; busyLock = false; fn(); }, ms || 400);
  }
  function toast(msg, tone) {
    var el = document.createElement('div'); el.className = 'toast ' + (tone || '');
    el.innerHTML = ic(tone === 'bad' ? 'alert' : tone === 'warn' ? 'clock' : 'check') + '<span>' + esc(msg) + '</span>';
    $('#toasts').appendChild(el);
    setTimeout(function () { el.classList.add('out'); setTimeout(function () { el.remove(); }, 250); }, 3400);
  }

  /* ---------- 상단 ---------- */
  function renderTop() {
    var lateN = openDelays();
    var unseen = S.reqs.filter(function (r) { return r.status === 'done' && !r.csSeen; }).length;
    var pend = pendingSelf().length;
    var items = [];
    if (wide()) items.push(['split', 'columns', '외주 CS와 현장 나란히', '']);
    items.push(['cs', 'user', '외주 CS', unseen ? '<span class="cnt" aria-label="새 결과 ' + unseen + '건">' + unseen + '</span>' : '']);
    items.push(['field', 'tab', '제조 현장', pend ? '<span class="cnt" aria-label="대기 ' + pend + '건">' + pend + '</span>' : '']);
    items.push(['admin', 'building', '본사 관리자', lateN ? '<span class="cnt bad" aria-label="지연 경고 ' + lateN + '건">' + lateN + '</span>' : '']);
    $('#viewsw').innerHTML = '<span class="vs-t">보는 화면</span>' + items.map(function (it) {
      return '<button type="button" data-act="view" data-id="' + it[0] + '" aria-pressed="' + (S.view === it[0]) + '" title="' + it[2] + '">' + ic(it[1]) + '<span class="lbl">' + it[2] + '</span>' + it[3] + '</button>';
    }).join('');
    var mb = $('#muteBtn');
    var off = S.muted || !S.soundOn;
    mb.innerHTML = ic(S.muted ? 'vol' : 'volx') + '<span class="lbl">' + (S.muted ? '소리 켜기' : '소리 끄기') + '</span>';
    mb.setAttribute('aria-pressed', S.muted ? 'true' : 'false');
    mb.title = S.muted ? '소리 다시 켜기' : '모든 알림음 한 번에 끄기';
    mb.classList.toggle('on', ringing());
    mb.dataset.state = off ? 'off' : 'on';
  }

  /* ---------- 외주 CS ---------- */
  function csPane() {
    var cur = csCur();
    if (!cur) {
      return '<div class="blocked">' + ic('lock', 'big') + '<h2>접속이 차단되었습니다</h2><p>이 공용 ID(cs-desk-01)는 본사 관리자가 폐기했습니다. 열려 있던 화면도 즉시 끊기고 다시 로그인할 수 없습니다.</p><p class="muted">업체가 바뀌면 본사에서 새 ID를 발급받아 사용합니다.</p><button type="button" class="btn" data-act="view" data-id="admin">' + ic('building') + '본사 관리자 화면으로 가 보기</button></div>';
    }
    if (S.csDenied) {
      return '<div class="blocked deny">' + ic('shield', 'big') + '<h2>권한이 없습니다</h2><p class="addr"><span class="muted">주소</span> <code>/admin/history</code></p><p>외주 CS ID로는 관리 메뉴와 전체 내려받기를 열 수 없습니다. 주소를 직접 넣어 들어와도 같은 화면이 나옵니다.</p><button type="button" class="btn pri" data-act="denyBack">' + ic('list') + '내 요청 목록으로</button></div>';
    }
    var unseen = S.reqs.filter(function (r) { return r.status === 'done' && !r.csSeen; });
    var h = '<div class="pane-h"><div><h2>' + ic('user') + '외주 CS</h2><p class="sub">공용 ID <b>' + esc(cur.id) + '</b> 로그인 중 · ' + esc(cur.co) + '</p></div>' +
      '<label class="author"><span>작성자 <em>필수</em></span><input data-bind="author" value="' + esc(S.author) + '" maxlength="10" autocomplete="off"></label></div>';
    if (unseen.length) {
      var u = unseen[unseen.length - 1], ro = resOf(u, u.result);
      h += '<div class="arrive" role="status">' + ic('bell') + '<div><b>결과 도착 ' + unseen.length + '건</b><span>' + esc(u.id) + ' · <strong class="t-' + ro.tone + '">' + esc(ro.t) + '</strong>' + (u.memo ? ' · “' + esc(u.memo) + '”' : '') + '</span></div><button type="button" class="btn sm" data-act="seeResults">목록 보기</button></div>';
    }
    var tabs = [['defect', 'box', '불량 판정 요청', '불량 판정'], ['ship', 'truck', '배송 일정 확인 요청', '배송 일정'], ['list', 'list', '내 요청 목록', '내 요청']];
    h += '<div class="tabs" role="tablist">' + tabs.map(function (t) {
      var b = t[0] === 'list' && unseen.length ? '<span class="cnt">' + unseen.length + '</span>' : '';
      return '<button type="button" role="tab" data-act="csTab" data-id="' + t[0] + '" aria-selected="' + (S.csTab === t[0]) + '">' + ic(t[1]) + '<span class="full">' + t[2] + '</span><span class="short">' + t[3] + '</span>' + b + '</button>';
    }).join('') + '</div>';
    h += '<div class="pane-b">';
    if (S.csTab === 'defect') h += defectForm();
    else if (S.csTab === 'ship') h += shipForm();
    else h += csList();
    h += '</div><div class="pane-f"><span>' + ic('lock') + '이 화면에는 전체 내려받기와 관리 메뉴가 없습니다.</span><button type="button" class="btn ghost sm" data-act="deny">관리 메뉴 주소로 직접 들어가 보기</button></div>';
    return h;
  }
  function devSelect(bind, val) {
    return '<select data-bind="' + bind + '" id="' + bind.replace('.', '-') + '">' + S.devices.map(function (d) {
      var st = d.state === 'revoked' ? ' (주소 폐기)' : d.id === SELF && S.offline ? ' (연결 끊김)' : d.state === 'off' ? ' (연결 끊김)' : '';
      return '<option value="' + d.id + '"' + (d.id === val ? ' selected' : '') + (d.state === 'revoked' ? ' disabled' : '') + '>' + esc(d.name + ' · ' + d.place + st) + '</option>';
    }).join('') + '</select>';
  }
  function formHead(kind) {
    return '<table class="slip"><tr><th>요청 번호</th><td>보내면 자동 부여</td><th>유형</th><td>' + TYPE[kind] + '</td></tr><tr><th>작성자</th><td>' + esc(S.author || '(입력 필요)') + '</td><th>보내는 곳</th><td>외주 CS · ' + esc(csCur().id) + '</td></tr></table>';
  }
  function defectForm() {
    var d = S.dd, h = formHead('defect');
    h += '<div class="fg"><label for="dd-dev">받을 현장 기기</label>' + devSelect('dd.dev', d.dev) + '</div>';
    h += '<div class="fg"><label for="dd-title">제목</label><input id="dd-title" data-bind="dd.title" value="' + esc(d.title) + '"><p class="err" id="err-title" hidden>제목을 입력하세요.</p></div>';
    h += '<div class="fg"><label for="dd-sym">증상</label><textarea id="dd-sym" data-bind="dd.sym" rows="3">' + esc(d.sym) + '</textarea></div>';
    h += '<div class="fg"><span class="lb">제품 사진 <span class="muted">(여러 장)</span></span>' +
      '<div class="paste" id="pasteZone" tabindex="0" aria-label="사진 붙여넣기 영역">' +
      (S.photos.length ? '<div class="thumbs">' + S.photos.map(function (p, i) {
        return '<figure class="th"><button type="button" class="th-img" data-act="zoom" data-id="draft|' + i + '" title="크게 보기"><img src="' + p.url + '" alt="붙인 사진 ' + (i + 1) + '"></button><figcaption>' + (p.kind === 'paste' ? '붙여넣기' : '예시') + '</figcaption><button type="button" class="th-x" data-act="rmPhoto" data-id="' + i + '" aria-label="사진 ' + (i + 1) + ' 빼기" title="빼기">' + ic('x') + '</button></figure>';
      }).join('') + '</div>' : '<div class="paste-empty">' + ic('clip') + '<span><b>Ctrl+V</b>로 캡처한 사진을 붙여 넣으세요</span></div>') +
      '<div class="paste-act"><button type="button" class="btn sm" data-act="sample">' + ic('img') + '예시 사진 넣기</button><span class="muted small">' + S.photos.length + '장</span></div></div>' +
      '<p class="note">' + ic('lock') + '사진은 이 브라우저 안에서만 미리 보며 어디에도 보내지 않습니다.</p></div>';
    h += '<div class="send"><button type="button" class="btn pri lg" data-act="sendDefect" id="sendDefect">' + ic('send') + '현장에 보내기</button><span class="muted small">보내면 받는 기기에 1초 안에 표시되고 울립니다</span></div>';
    return h;
  }
  function shipForm() {
    var d = S.sd, h = formHead('ship');
    h += '<div class="fg"><label for="sd-dev">받을 현장 기기</label>' + devSelect('sd.dev', d.dev) + '</div>';
    h += '<table class="slip wb"><caption>고객·운송장 정보</caption>' +
      '<tr><th>고객 성함</th><td><input data-bind="sd.name" value="' + esc(d.name) + '" aria-label="고객 성함"></td><th>연락처</th><td><span class="mask">가운데 가림 · 끝자리 ' + esc(d.tail) + '</span></td></tr>' +
      '<tr><th>주문번호</th><td><input data-bind="sd.order" value="' + esc(d.order) + '" aria-label="주문번호"></td><th>운송장번호</th><td><input data-bind="sd.wb" value="' + esc(d.wb) + '" aria-label="운송장번호"></td></tr>' +
      '<tr><th>운송장 등록일</th><td><input data-bind="sd.wbDate" value="' + esc(d.wbDate) + '" aria-label="운송장 등록일"></td><th>안내한 배송일</th><td><input data-bind="sd.promised" value="' + esc(d.promised) + '" aria-label="안내한 배송일"></td></tr></table>';
    h += '<div class="fg"><label for="sd-ask">문의 내용</label><textarea id="sd-ask" data-bind="sd.ask" rows="3">' + esc(d.ask) + '</textarea></div>';
    h += '<p class="note">' + ic('info') + '연락처는 처음부터 가운데를 가려 저장하고, 완료 30일 뒤 성함·연락처를 지웁니다.</p>';
    h += '<div class="send"><button type="button" class="btn pri lg" data-act="sendShip" id="sendShip">' + ic('send') + '현장에 보내기</button></div>';
    return h;
  }
  function stLabel(r) {
    if (r.status === 'done') { var ro = resOf(r, r.result); return '<span class="st st-' + ro.tone + '">' + ic(ro.ic) + ro.t + '</span>'; }
    if (!r.recvAt) return '<span class="st st-warn queued">' + ic('wifioff') + '전달 대기 (연결 끊김)</span>';
    if (r.late) return '<span class="st st-bad">' + ic('clock') + '지연 · 응답 없음</span>';
    if (r.acked) return '<span class="st st-info">' + ic('check') + '현장 확인함</span>';
    return '<span class="st st-wait">' + ic('clock') + '대기 중</span>';
  }
  function csList() {
    var cur = csCur();
    var list = S.reqs.filter(function (r) { return r.csId === cur.id && r.sentAt > Date.now() - 8 * DAY; }).sort(function (a, b) { return b.sentAt - a.sentAt; });
    if (!list.length) return empty('list', '보낸 요청이 없습니다', '불량 판정이나 배송 일정 확인을 현장에 보내면 여기에서 결과를 받습니다.', 'csTab', 'defect', '불량 판정 요청 쓰기');
    return '<ul class="rlist">' + list.map(function (r) {
      var res = '';
      if (r.status === 'done') {
        res = '<div class="r-res">' + (r.memo ? '<span class="memo">“' + esc(r.memo) + '”</span>' : '') + '<span class="muted">' + esc(dev(r.doneDev).name) + ' · ' + dt(r.doneAt) + '</span></div>';
        if (r.edits.length) res += '<div class="r-edit">' + ic('edit') + '현장에서 결과를 고침: ' + r.edits.map(function (e) { return esc(resOf(r, e.from).t) + ' → ' + esc(resOf(r, e.to).t) + ' (' + dt(e.at) + ')'; }).join(', ') + '</div>';
      }
      return '<li class="ri' + (r.status === 'done' && !r.csSeen ? ' fresh' : '') + '" data-rid="' + r.id + '">' +
        '<div class="r-top"><span class="ty ty-' + r.type + '">' + ic(r.type === 'defect' ? 'box' : 'truck') + TYPE[r.type] + '</span><span class="rid">' + r.id + '</span>' + (r.status === 'done' && !r.csSeen ? '<span class="new">새 결과</span>' : '') + stLabel(r) + '</div>' +
        '<div class="r-title">' + esc(r.title) + '</div>' +
        '<div class="r-meta muted">' + esc(r.author) + ' · ' + esc(dev(r.dev).name) + ' · 보냄 ' + dt(r.sentAt) + (r.photos.length ? ' · 사진 ' + r.photos.length + '장' : '') + '</div>' + res + '</li>';
    }).join('') + '</ul>';
  }
  function empty(icn, t, p, act, id, btn) {
    return '<div class="empty">' + ic(icn, 'big') + '<b>' + t + '</b><p>' + p + '</p>' + (act ? '<button type="button" class="btn" data-act="' + act + '" data-id="' + id + '">' + btn + '</button>' : '') + '</div>';
  }

  /* ---------- 제조 현장 ---------- */
  function fieldPane() {
    var d = dev(SELF);
    if (d.state === 'revoked') return '<div class="blocked">' + ic('lock', 'big') + '<h2>이 주소는 폐기되었습니다</h2><p>본사 관리자가 이 기기의 고유 URL을 폐기했습니다. 새 URL을 받아 홈 화면 바로가기를 바꿔 주세요.</p></div>';
    var pend = pendingSelf().sort(function (a, b) { return b.recvAt - a.recvAt; });
    var un = unacked().length;
    var h = '<div class="dev-strip"><span class="dv">' + ic('tab') + '<b>' + d.name + '</b> · ' + d.place + '</span>' +
      '<span class="dv-url">' + ic('link') + '로그인 없이 고유 URL로 접속 중 <code>…/' + d.token + '</code></span>' +
      '<span class="conn ' + (S.offline ? 'off' : 'on') + '">' + ic(S.offline ? 'wifioff' : 'wifi') + (S.offline ? '연결 끊김' : '연결됨') + '</span></div>';
    if (S.offline) h += '<div class="offband" role="alert">' + ic('wifioff', 'big') + '<div><b>연결 끊김</b><span>새 요청을 받을 수 없습니다. 자동으로 다시 연결하는 중이며, 그 사이 요청은 다시 연결되면 한꺼번에 들어옵니다.</span></div></div>';
    if (S.flash) h += '<div class="reband" role="status">' + ic('wifi') + '<b>' + esc(S.flash) + '</b></div>';
    if (!S.soundOn) h += '<div class="soundband" id="soundBand">' + ic('volx', 'big') + '<div><b>소리가 꺼져 있습니다</b><span>브라우저는 한 번도 누르지 않은 화면에서 소리를 막습니다. 아침에 화면을 열면 먼저 눌러 주세요.</span></div><button type="button" class="btn pri xl" data-act="enableSound" id="enableSound">' + ic('bell') + '알림 켜기</button></div>';
    else if (S.muted) h += '<div class="soundband muted-b">' + ic('volx', 'big') + '<div><b>소리 끔 상태</b><span>상단 ‘소리 켜기’를 누르면 다시 울립니다.</span></div></div>';
    h += '<div class="f-tool"><div class="f-tabs" role="tablist">' +
      '<button type="button" role="tab" data-act="fieldTab" data-id="now" aria-selected="' + (S.fieldTab === 'now') + '">' + ic('bell') + '새 요청 <span class="cnt">' + pend.length + '</span></button>' +
      '<button type="button" role="tab" data-act="fieldTab" data-id="history" aria-selected="' + (S.fieldTab === 'history') + '">' + ic('hist') + '지난 이력</button></div>' +
      '<div class="f-st">' + (S.soundOn && !S.muted ? '<span class="sound-on">' + ic('vol') + '알림 켜짐 · 확인 전까지 4초마다 반복 <em>시연용</em></span>' : '') +
      '<button type="button" class="toggle" data-act="toggleOffline" id="offToggle" aria-pressed="' + S.offline + '"><span class="sw" aria-hidden="true"></span>연결 끊김 시연</button></div></div>';
    if (un && S.soundOn && !S.muted && !S.offline) h += '<div class="ringbar"><span class="ringing-dot" aria-hidden="true"></span>알림 울리는 중 · 미확인 ' + un + '건</div>';
    h += '<div class="pane-b f-body">';
    if (S.fieldTab === 'now') {
      if (!pend.length) h += empty('bell', '새 요청이 없습니다', '외주 CS가 요청을 보내면 맨 위에 바로 뜨고, 확인을 누를 때까지 울립니다. 미응답 기준 ' + S.unresp + '초(시연용)가 지나면 다시 알립니다.', 'goCs', 'defect', '외주 CS 화면에서 요청 보내기');
      else h += pend.map(fieldCard).join('');
    } else h += fieldHistory();
    h += '</div>';
    return h;
  }
  function fieldCard(r) {
    var h = '<article class="fc' + (r.acked ? '' : ' unack') + (r.late ? ' late' : '') + '" data-rid="' + r.id + '">';
    if (r.late) h += '<div class="lateband">' + ic('alert') + '미응답 ' + S.unresp + '초 지남 <em>시연용 기준</em> · 다시 알림 · 본사에 지연 경고 보냄</div>';
    h += '<div class="fc-h"><span class="ty big ty-' + r.type + '">' + ic(r.type === 'defect' ? 'box' : 'truck') + TYPE[r.type] + '</span><span class="rid">' + r.id + '</span>' +
      '<span class="since">' + ic('clock') + '도착 <b data-since="' + r.recvAt + '">' + clock((Date.now() - r.recvAt) / 1000) + '</b> 전</span></div>';
    h += '<h3 class="fc-t">' + esc(r.title) + '</h3><p class="fc-from muted">' + esc(r.author) + ' (외주 CS) · ' + hms(r.recvAt) + ' 도착</p>';
    if (r.type === 'defect') {
      if (r.sym) h += '<p class="fc-sym">' + esc(r.sym) + '</p>';
      if (r.photos.length) h += '<div class="fc-ph">' + r.photos.map(function (p, i) { return '<button type="button" class="ph" data-act="zoom" data-id="' + r.id + '|' + i + '" title="눌러서 크게 보기"><img src="' + p + '" alt="제품 사진 ' + (i + 1) + '">' + '<span>' + ic('zoom') + '</span></button>'; }).join('') + '</div>';
    } else {
      h += '<table class="slip wb big"><tr><th>고객</th><td>' + esc(r.cust.name) + ' · 끝자리 ' + esc(r.cust.tail) + '</td><th>주문번호</th><td>' + esc(r.order) + '</td></tr>' +
        '<tr><th>운송장</th><td>' + esc(r.wb) + '</td><th>등록일 → 안내일</th><td>' + esc(r.wbDate) + ' → <b>' + esc(r.promised) + '</b></td></tr></table>';
      if (r.ask) h += '<p class="fc-sym">' + esc(r.ask) + '</p>';
    }
    if (!r.acked) h += '<button type="button" class="btn ack" data-act="ack" data-id="' + r.id + '">' + ic('volx') + '확인 · 소리 멈춤</button>';
    h += '<div class="fc-memo"><label for="memo-' + r.id + '">한 줄 메모 <span class="muted">(선택)</span></label><input id="memo-' + r.id + '" data-bind="memo:' + r.id + '" value="' + esc(r.memoDraft || '') + '" placeholder="예: 같은 로트 재고 확인함" maxlength="40"></div>';
    h += '<div class="resbtns">' + RES[r.type].map(function (o) {
      return '<button type="button" class="rb rb-' + o.tone + '" data-act="result" data-id="' + r.id + '|' + o.k + '">' + ic(o.ic) + o.t + '</button>';
    }).join('') + '</div>';
    return h + '</article>';
  }
  function fieldHistory() {
    var list = S.reqs.filter(function (r) { return r.dev === SELF && r.status === 'done'; }).sort(function (a, b) { return b.doneAt - a.doneAt; });
    if (!list.length) return empty('hist', '처리한 요청이 없습니다', '결과 버튼을 누른 요청이 여기에 쌓입니다.', 'fieldTab', 'now', '새 요청 보기');
    return '<div class="tw"><table class="tbl rt"><thead><tr><th>요청 번호</th><th>유형</th><th>제목</th><th>결과</th><th>처리</th><th><span class="sr">고치기</span></th></tr></thead><tbody>' + list.map(function (r) {
      var ro = resOf(r, r.result);
      var row = '<tr data-rid="' + r.id + '"><td data-l="요청 번호" class="num">' + r.id + '</td><td data-l="유형">' + TYPE[r.type] + '</td><td data-l="제목"><div class="cv">' + esc(r.title) + (r.memo ? '<div class="muted small">“' + esc(r.memo) + '”</div>' : '') +
        (r.edits.length ? '<div class="edit-log">' + r.edits.map(function (e) { return ic('edit') + '고친 기록 ' + dt(e.at) + ' · ' + esc(resOf(r, e.from).t) + ' → ' + esc(resOf(r, e.to).t) + (e.why ? ' · ' + esc(e.why) : ''); }).join('<br>') + '</div>' : '') +
        '</div></td><td data-l="결과"><span class="st st-' + ro.tone + '">' + ic(ro.ic) + ro.t + '</span></td><td data-l="처리" class="num">' + dt(r.doneAt) + '</td>' +
        '<td data-l="" class="act"><button type="button" class="btn sm" data-act="startEdit" data-id="' + r.id + '">' + ic('edit') + '고치기</button></td></tr>';
      if (S.editing === r.id) {
        row += '<tr class="edit-row"><td colspan="6"><div class="editbox"><b>잘못 처리한 결과 고치기</b><p class="muted small">고친 내용은 기록으로 남고 외주 CS 화면에도 표시됩니다.</p><div class="resbtns">' +
          RES[r.type].map(function (o) { return '<button type="button" class="rb rb-' + o.tone + '" data-act="editPick" data-id="' + o.k + '" aria-pressed="' + (S.editPick === o.k) + '"' + (o.k === r.result ? ' disabled' : '') + '>' + ic(o.ic) + o.t + (o.k === r.result ? ' (현재)' : '') + '</button>'; }).join('') +
          '</div><div class="fg"><label for="editReason">고친 이유</label><input id="editReason" data-bind="editReason" value="' + esc(S.editReason) + '" placeholder="예: 다시 보니 나사산이 깎여 있음"></div><p class="err" id="err-edit" hidden>바꿀 결과를 고르세요.</p>' +
          '<div class="row-btns"><button type="button" class="btn pri" data-act="saveEdit" data-id="' + r.id + '">' + ic('check') + '고친 결과 저장</button><button type="button" class="btn ghost" data-act="cancelEdit">취소</button></div></div></td></tr>';
      }
      return row;
    }).join('') + '</tbody></table></div>';
  }

  /* ---------- 본사 관리자 ---------- */
  function adminPane() {
    var lateN = openDelays();
    var tabs = [['history', 'list', '전체 이력', '이력', ''], ['delay', 'alert', '지연 경고', '지연', lateN ? '<span class="cnt bad">' + lateN + '</span>' : ''], ['accounts', 'user', '계정·기기', '계정·기기', ''], ['privacy', 'lock', '개인정보 정리', '개인정보', '']];
    var today = S.reqs.filter(function (r) { return md(r.sentAt) === md(Date.now()); });
    var doneT = today.filter(function (r) { return r.status === 'done'; });
    var avg = doneT.length ? doneT.reduce(function (s, r) { return s + (r.doneAt - r.recvAt) / 1000; }, 0) / doneT.length : 0;
    var offDev = S.devices.filter(function (d) { return d.state === 'off' || (d.id === SELF && S.offline); }).length;
    var h = '<div class="pane-h"><div><h2>' + ic('building') + '본사 관리자</h2><p class="sub">관리자 ID admin-01 · 전체 요청과 계정·기기를 관리합니다</p></div></div>';
    h += '<dl class="kpi"><div><dt>오늘 요청</dt><dd>' + today.length + '<small>건</small></dd></div><div><dt>현장 대기</dt><dd>' + S.reqs.filter(function (r) { return r.status === 'wait'; }).length + '<small>건</small></dd></div>' +
      '<div class="' + (lateN ? 'k-bad' : '') + '"><dt>지연 경고</dt><dd>' + lateN + '<small>건</small></dd></div><div><dt>오늘 평균 회신</dt><dd>' + (avg ? dur(avg) : '-') + '</dd></div>' +
      '<div class="' + (offDev ? 'k-warn' : '') + '"><dt>연결 끊긴 기기</dt><dd>' + offDev + '<small>대</small></dd></div></dl>';
    h += '<div class="tabs" role="tablist">' + tabs.map(function (t) { return '<button type="button" role="tab" data-act="adminTab" data-id="' + t[0] + '" aria-selected="' + (S.adminTab === t[0]) + '">' + ic(t[1]) + '<span class="full">' + t[2] + '</span><span class="short">' + t[3] + '</span>' + t[4] + '</button>'; }).join('') + '</div><div class="pane-b">';
    if (S.adminTab === 'history') h += adminHistory();
    else if (S.adminTab === 'delay') h += adminDelay();
    else if (S.adminTab === 'accounts') h += adminAccounts();
    else h += adminPrivacy();
    return h + '</div>';
  }
  function adminHistory() {
    var now = Date.now(), p = S.flt.period, t = S.flt.type;
    var list = S.reqs.filter(function (r) {
      if (t !== 'all' && r.type !== t) return false;
      if (p === 'today') return md(r.sentAt) === md(now);
      if (p !== 'all') return r.sentAt > now - parseInt(p, 10) * DAY;
      return true;
    }).sort(function (a, b) { return b.sentAt - a.sentAt; });
    var h = '<div class="filters"><label>기간 <select data-bind="flt.period" id="fltPeriod"><option value="today"' + (p === 'today' ? ' selected' : '') + '>오늘</option><option value="7"' + (p === '7' ? ' selected' : '') + '>최근 7일</option><option value="30"' + (p === '30' ? ' selected' : '') + '>최근 30일</option><option value="all"' + (p === 'all' ? ' selected' : '') + '>전체</option></select></label>' +
      '<label>유형 <select data-bind="flt.type" id="fltType"><option value="all">전체</option><option value="defect"' + (t === 'defect' ? ' selected' : '') + '>불량 판정</option><option value="ship"' + (t === 'ship' ? ' selected' : '') + '>배송 일정</option></select></label>' +
      '<span class="muted small" id="histCount">' + list.length + '건</span><button type="button" class="btn sm" data-act="csv">' + ic('dl') + 'CSV 내려받기</button></div>';
    if (!list.length) return h + empty('list', '조건에 맞는 요청이 없습니다', '기간을 넓히거나 유형을 전체로 바꿔 보세요.', 'fltReset', '', '필터 초기화');
    h += '<div class="tw"><table class="tbl rt" id="histTbl"><thead><tr><th>요청 번호</th><th>유형</th><th>작성자</th><th>받은 기기</th><th>처리 기기</th><th>요청 일시</th><th>처리 일시</th><th>걸린 시간</th><th>결과</th></tr></thead><tbody>' + list.map(function (r) {
      var took = r.status === 'done' ? dur((r.doneAt - r.recvAt) / 1000) : '-';
      return '<tr><td data-l="요청 번호" class="num">' + r.id + '</td><td data-l="유형">' + TYPE[r.type] + '</td><td data-l="작성자">' + esc(r.author) + '</td><td data-l="받은 기기">' + dev(r.dev).name + '</td><td data-l="처리 기기">' + (r.doneDev ? dev(r.doneDev).name : '-') + '</td>' +
        '<td data-l="요청 일시" class="num">' + dt(r.sentAt) + '</td><td data-l="처리 일시" class="num">' + (r.doneAt ? dt(r.doneAt) : '-') + '</td><td data-l="걸린 시간" class="num' + (r.late ? ' t-bad' : '') + '">' + took + '</td><td data-l="결과">' + stLabel(r) + (r.edits.length ? '<span class="muted small"> · 고침 ' + r.edits.length + '</span>' : '') + '</td></tr>';
    }).join('') + '</tbody></table></div>';
    return h;
  }
  function adminDelay() {
    var h = '<div class="setbox"><div><b>미응답 기준 시간</b><p class="muted small">기준 시간 안에 결과가 없으면 현장에 다시 알리고 이 목록에 지연 경고를 올립니다. <em class="demo">시연용 15초</em> 실제 운영은 분 단위로 정합니다.</p></div>' +
      '<label class="unr"><input type="number" min="5" max="3600" data-bind="unrespDraft" id="unrespIn" value="' + S.unrespDraft + '" aria-label="미응답 기준 시간(초)"><span>초</span></label><button type="button" class="btn" data-act="saveUnresp">저장</button></div>';
    var list = S.delays.slice().sort(function (a, b) { return b.at - a.at; });
    if (!list.length) return h + empty('clock', '지연 경고가 없습니다', '기준 시간 안에 모두 회신되었습니다.', '', '', '');
    h += '<ul class="dlist" id="delayList">' + list.map(function (x) {
      var r = req(x.id), done = r && r.status === 'done';
      return '<li class="' + (done ? 'done' : 'open') + '">' + ic(done ? 'check' : 'alert') + '<div><b>' + x.id + '</b> · ' + esc(dev(x.dev).name) + ' · ' + esc(x.title) + '<div class="muted small">' + dt(x.at) + ' 경고 · 기준 ' + dur(x.sec) + ' 넘게 응답 없음' + (x.seed ? '' : ' · 현장에 다시 알림') + '</div></div><span class="st ' + (done ? 'st-ok' : 'st-bad') + '">' + (done ? '처리 완료' : '응답 대기') + '</span></li>';
    }).join('') + '</ul>';
    return h;
  }
  function adminAccounts() {
    var h = '<section class="sec"><h3>' + ic('user') + '외주 CS 공용 ID</h3><p class="muted small">업체가 바뀌면 기존 ID를 폐기하고 새 ID를 발급합니다. 폐기한 ID로 열린 화면은 즉시 차단됩니다.</p>' +
      '<div class="tw"><table class="tbl rt" id="csTbl"><thead><tr><th>ID</th><th>업체</th><th>발급일</th><th>상태</th><th><span class="sr">관리</span></th></tr></thead><tbody>' + S.csIds.map(function (c) {
        var on = c.state === 'on';
        return '<tr><td data-l="ID" class="num"><b>' + c.id + '</b></td><td data-l="업체">' + esc(c.co) + '</td><td data-l="발급일" class="num">' + md(Date.now() + c.issued * DAY) + '</td><td data-l="상태">' + (on ? '<span class="st st-ok">' + ic('check') + '사용 중</span>' : '<span class="st st-bad">' + ic('lock') + '폐기됨</span>') + '</td>' +
          '<td data-l="" class="act">' + (on ? '<button type="button" class="btn danger sm" data-act="revokeCs" data-id="' + c.id + '">' + ic('trash') + '폐기</button>' : '') + '</td></tr>';
      }).join('') + '</tbody></table></div>' +
      (csCur() ? '' : '<button type="button" class="btn" data-act="issueCs">' + ic('plus') + '새 업체 ID 발급</button>') + '</section>';
    h += '<section class="sec"><h3>' + ic('tab') + '현장 기기 고유 URL</h3><p class="muted small">현장 기기는 로그인 없이 기기별 고유 URL로 접속합니다. 잃어버린 기기는 URL을 폐기하면 바로 끊깁니다.</p>' +
      '<div class="tw"><table class="tbl rt" id="devTbl"><thead><tr><th>기기</th><th>위치</th><th>고유 URL</th><th>연결 상태</th><th>마지막 응답</th><th><span class="sr">관리</span></th></tr></thead><tbody>' + S.devices.map(function (d) {
        var off = d.state === 'off' || (d.id === SELF && S.offline), rv = d.state === 'revoked';
        var stt = rv ? '<span class="st st-mute">' + ic('lock') + '폐기됨</span>' : off ? '<span class="st st-bad">' + ic('wifioff') + '연결 끊김</span>' : '<span class="st st-ok">' + ic('wifi') + '연결됨</span>';
        return '<tr data-dev="' + d.id + '"><td data-l="기기"><b>' + d.name + '</b>' + (d.id === SELF ? ' <span class="muted small">(시연 화면)</span>' : '') + '</td><td data-l="위치">' + d.place + '</td><td data-l="고유 URL"><code>…/' + d.token + '</code></td><td data-l="연결 상태">' + stt + '</td><td data-l="마지막 응답" class="num">' + dt(d.lastAt) + '</td>' +
          '<td data-l="" class="act">' + (rv ? '<button type="button" class="btn sm" data-act="issueDev" data-id="' + d.id + '">' + ic('refresh') + '새 URL 발급</button>' : '<button type="button" class="btn danger sm" data-act="revokeDev" data-id="' + d.id + '">' + ic('trash') + 'URL 폐기</button>') + '</td></tr>';
      }).join('') + '</tbody></table></div></section>';
    return h;
  }
  function adminPrivacy() {
    var now = Date.now();
    var list = S.reqs.filter(function (r) { return r.type === 'ship'; }).sort(function (a, b) { return a.sentAt - b.sentAt; });
    var h = '<p class="muted small">배송 일정 요청의 고객 성함·연락처는 완료 30일이 지나면 DB에서 영구 삭제하고 ‘정리됨’으로 표시합니다. 요청 번호·결과·처리 기록은 남습니다.</p>';
    h += '<div class="tw"><table class="tbl rt" id="privTbl"><thead><tr><th>요청 번호</th><th>완료일</th><th>고객 성함</th><th>연락처</th><th>주문번호</th><th>삭제 예정일</th><th>상태</th></tr></thead><tbody>' + list.map(function (r) {
      var gone = r.status === 'done' && now - r.doneAt > 30 * DAY;
      var due = r.doneAt ? md(r.doneAt + 30 * DAY) : '완료 후 30일';
      return '<tr class="' + (gone ? 'gone' : '') + '"><td data-l="요청 번호" class="num">' + r.id + '</td><td data-l="완료일" class="num">' + (r.doneAt ? md(r.doneAt) : '-') + '</td>' +
        '<td data-l="고객 성함">' + (gone ? '<span class="cleared">정리됨</span>' : esc(r.cust.name)) + '</td><td data-l="연락처">' + (gone ? '<span class="cleared">정리됨</span>' : '끝자리 ' + esc(r.cust.tail)) + '</td><td data-l="주문번호" class="num">' + esc(r.order) + '</td>' +
        '<td data-l="삭제 예정일" class="num">' + (gone ? md(r.doneAt + 30 * DAY) + ' 삭제함' : due) + '</td><td data-l="상태">' + (gone ? '<span class="st st-mute">' + ic('trash') + '정리됨</span>' : '<span class="st st-info">' + ic('clock') + '보관 중</span>') + '</td></tr>';
    }).join('') + '</tbody></table></div>';
    return h;
  }

  /* ---------- 시연 안내 ---------- */
  var STEPS = [
    ['현장에서 알림 켜기', '제조 현장 화면의 ‘알림 켜기’를 눌러 소리 차단을 풉니다.'],
    ['외주 CS에서 사진 붙여 불량 판정 요청', '캡처한 사진을 Ctrl+V로 붙이거나 ‘예시 사진 넣기’ 뒤 보내기.'],
    ['현장에 뜨고 울림', '현장 맨 위에 뜨고 확인 전까지 4초마다 울립니다(시연용).'],
    ['결과 버튼 누르기', '세 버튼 중 하나와 한 줄 메모로 회신합니다.'],
    ['외주 CS에 결과 도착', '외주 CS 목록에 결과와 메모가 바로 표시됩니다.'],
    ['배송 일정 요청을 보내고 응답하지 않기', '보낸 뒤 현장에서 아무것도 누르지 않습니다.'],
    ['재알림과 지연 경고', '15초(시연용) 뒤 현장이 다시 울리고 관리자에 지연 경고가 뜹니다.'],
    ['연결 끊김 시연', '켜면 큰 띠가 뜹니다. 그 사이 요청을 보내고 끄면 한꺼번에 들어옵니다.'],
    ['관리자에서 외주 CS ID 폐기', '폐기하면 외주 CS 화면이 즉시 차단됩니다.']
  ];
  function renderGuide() {
    var g = $('#guide');
    g.classList.toggle('min', !S.guideOpen);
    document.body.classList.toggle('guide-open', S.guideOpen && wide());
    if (!S.guideOpen) { g.innerHTML = '<button type="button" class="g-tog" data-act="guide" aria-expanded="false">' + ic('steps') + '시연 안내 9단계 펼치기</button>'; return; }
    g.innerHTML = '<div class="g-h"><b>' + ic('steps') + '시연 안내</b><button type="button" class="g-x" data-act="guide" aria-expanded="true" aria-label="시연 안내 접기" title="접기">' + ic('chev') + '<span>접기</span></button></div>' +
      '<ol>' + STEPS.map(function (s, i) { return '<li><button type="button" data-act="step" data-id="' + i + '"><span class="n">' + (i + 1) + '</span><span><b>' + s[0] + '</b><small>' + s[1] + '</small></span></button></li>'; }).join('') + '</ol>' +
      '<p class="g-f">단계를 누르면 해당 화면으로 이동합니다.</p>';
  }
  function goStep(i) {
    var sp = wide();
    var map = [
      [sp ? 'split' : 'field', function () { S.fieldTab = 'now'; }, '#enableSound, #soundBand, .f-tool'],
      [sp ? 'split' : 'cs', function () { S.csTab = 'defect'; }, '#pasteZone'],
      [sp ? 'split' : 'field', function () { S.fieldTab = 'now'; }, '.fc, .f-body'],
      [sp ? 'split' : 'field', function () { S.fieldTab = 'now'; }, '.resbtns, .f-body'],
      [sp ? 'split' : 'cs', function () { S.csTab = 'list'; }, '.rlist'],
      [sp ? 'split' : 'cs', function () { S.csTab = 'ship'; }, '#sendShip'],
      ['admin', function () { S.adminTab = 'delay'; }, '#delayList, .setbox'],
      [sp ? 'split' : 'field', function () { S.fieldTab = 'now'; }, '#offToggle'],
      ['admin', function () { S.adminTab = 'accounts'; }, '#csTbl']
    ][i];
    busy('화면 이동 중...', 300, function () {
      S.view = map[0]; S.csDenied = false; map[1](); render();
      if (narrow()) { S.guideOpen = false; renderGuide(); }
      var el = document.querySelector(map[2]);
      if (el) { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); el.classList.add('hl'); setTimeout(function () { el.classList.remove('hl'); }, 1600); }
    });
  }

  /* ---------- 모달 ---------- */
  function renderModal() {
    var m = $('#modal');
    if (S.zoom) {
      m.hidden = false;
      m.innerHTML = '<div class="mbg" data-act="closeModal"></div><div class="mbox zoom" role="dialog" aria-modal="true" aria-label="사진 크게 보기"><div class="m-h"><b>' + esc(S.zoom.cap) + '</b><button type="button" class="m-x" data-act="closeModal" aria-label="닫기" title="닫기">' + ic('x') + '</button></div><img src="' + S.zoom.url + '" alt="' + esc(S.zoom.cap) + '"></div>';
      m.querySelector('.m-x').focus();
    } else if (S.confirm) {
      var c = S.confirm; m.hidden = false;
      m.innerHTML = '<div class="mbg" data-act="closeModal"></div><div class="mbox" role="alertdialog" aria-modal="true" aria-labelledby="mT"><div class="m-h"><b id="mT">' + esc(c.title) + '</b></div><p>' + esc(c.body) + '</p><div class="row-btns end"><button type="button" class="btn ghost" data-act="closeModal">취소</button><button type="button" class="btn danger" data-act="' + c.act + '" data-id="' + c.id + '" id="confirmOk">' + esc(c.ok) + '</button></div></div>';
      m.querySelector('#confirmOk').focus();
    } else { m.hidden = true; m.innerHTML = ''; }
  }

  /* ---------- 렌더 ---------- */
  function render() {
    if (S.view === 'split' && !wide()) S.view = 'cs';
    var ae = document.activeElement, keep = ae && ae.dataset && ae.dataset.bind ? { b: ae.dataset.bind, s: ae.selectionStart, e: ae.selectionEnd } : null;
    renderTop();
    var a = $('#app'), h;
    if (S.view === 'split') h = '<div class="split"><section class="pane cs" aria-label="외주 CS 화면">' + csPane() + '</section><section class="pane field tablet" aria-label="제조 현장 화면">' + fieldPane() + '</section></div>';
    else if (S.view === 'cs') h = '<section class="pane cs solo" aria-label="외주 CS 화면">' + csPane() + '</section>';
    else if (S.view === 'field') h = '<section class="pane field solo" aria-label="제조 현장 화면">' + fieldPane() + '</section>';
    else h = '<section class="pane admin solo" aria-label="본사 관리자 화면">' + adminPane() + '</section>';
    a.innerHTML = h; a.dataset.view = S.view;
    renderGuide(); renderModal();
    if (keep) { var el = document.querySelector('[data-bind="' + keep.b + '"]'); if (el) { el.focus(); try { el.setSelectionRange(keep.s, keep.e); } catch (e) { } } }
  }

  /* ---------- 요청 처리 ---------- */
  function deliver(r) {
    r.recvAt = Date.now();
    if (r.dev === SELF) { S.lastBeep = 0; beep(); }
  }
  function send(kind) {
    var cur = csCur(); if (!cur) return;
    var auEl = document.querySelector('[data-bind="author"]');
    if (!S.author.trim()) { toast('작성자 이름을 입력하세요', 'bad'); if (auEl) { auEl.focus(); auEl.classList.add('invalid'); } return; }
    var d = kind === 'defect' ? S.dd : S.sd;
    if (kind === 'defect' && !d.title.trim()) { var e = $('#err-title'); if (e) e.hidden = false; $('#dd-title').focus(); return; }
    var target = dev(d.dev);
    busy('요청 보내는 중...', 450, function () {
      var r = { id: nowId(), type: kind, dev: d.dev, author: S.author.trim(), title: kind === 'defect' ? d.title : '배송 일정 확인 — 주문 ' + d.order, sym: kind === 'defect' ? d.sym : '', photos: kind === 'defect' ? S.photos.map(function (p) { return p.url; }) : [], sentAt: Date.now(), recvAt: null, status: 'wait', acked: false, result: null, memo: '', edits: [], late: false, csSeen: true, csId: cur.id };
      if (kind === 'ship') { r.cust = { name: d.name, tail: d.tail }; r.order = d.order; r.wb = d.wb; r.wbDate = d.wbDate; r.promised = d.promised; r.ask = d.ask; }
      S.reqs.push(r);
      var queued = (r.dev === SELF && S.offline) || target.state === 'off';
      if (!queued) deliver(r);
      if (kind === 'defect') { S.photos = []; S.sampleN++; nextDD(); } else nextSD((S.sd.i || 0) + 1);
      S.csTab = 'list';
      render();
      toast(queued ? r.id + ' 보냄 · ' + target.name + ' 연결이 끊겨 다시 연결되면 전달됩니다' : r.id + ' 보냄 · ' + target.name + '에 바로 표시되었습니다', queued ? 'warn' : '');
    });
  }

  var actions = {
    view: function (id) { S.view = id; S.csDenied = false; if (narrow()) window.scrollTo(0, 0); render(); },
    csTab: function (id) { S.view = S.view === 'split' ? 'split' : 'cs'; S.csTab = id; if (id === 'list') markSeenLater(); render(); },
    fieldTab: function (id) { S.fieldTab = id; S.editing = null; render(); },
    adminTab: function (id) { busy('불러오는 중...', 300, function () { S.adminTab = id; render(); }); },
    goCs: function () { S.view = wide() ? 'split' : 'cs'; S.csTab = 'defect'; render(); var z = $('#pasteZone'); if (z) z.scrollIntoView({ block: 'center' }); },
    enableSound: function () { enableSound(); render(); toast('알림을 켰습니다 · 새 요청이 오면 확인 전까지 반복해서 울립니다'); },
    toggleMute: function () {
      S.muted = !S.muted;
      if (!S.muted && !S.soundOn) { render(); toast('현장 화면에서 ‘알림 켜기’를 먼저 눌러 주세요', 'warn'); return; }
      render(); toast(S.muted ? '모든 알림음을 껐습니다' : '알림음을 다시 켰습니다', S.muted ? 'warn' : '');
    },
    sample: function () { var k = S.photos.length + S.sampleN; S.photos.push({ url: samplePhoto(k), kind: 'sample' }); render(); },
    rmPhoto: function (i) { var p = S.photos.splice(+i, 1)[0]; if (p && p.kind === 'paste') { /* 미리보기에서만 사용 */ } render(); },
    sendDefect: function () { send('defect'); },
    sendShip: function () { send('ship'); },
    ack: function (id) { var r = req(id); r.acked = true; render(); toast(r.id + ' 확인 · 소리를 멈췄습니다'); },
    result: function (v) {
      var p = v.split('|'), r = req(p[0]), o = resOf(r, p[1]);
      busy('회신 보내는 중...', 450, function () {
        r.status = 'done'; r.acked = true; r.result = o.k; r.memo = (r.memoDraft || '').trim(); r.doneAt = Date.now(); r.doneDev = SELF; r.csSeen = false;
        dev(SELF).lastAt = r.doneAt;
        render(); toast(r.id + ' ‘' + o.t + '’ 회신 · 외주 CS 화면에 결과가 도착했습니다');
      });
    },
    startEdit: function (id) { S.editing = S.editing === id ? null : id; S.editPick = null; S.editReason = ''; render(); },
    cancelEdit: function () { S.editing = null; render(); },
    editPick: function (k) { S.editPick = k; render(); },
    saveEdit: function (id) {
      var r = req(id);
      if (!S.editPick) { $('#err-edit').hidden = false; return; }
      busy('저장 중...', 400, function () {
        r.edits.push({ at: Date.now(), from: r.result, to: S.editPick, why: S.editReason.trim(), dev: SELF });
        r.result = S.editPick; r.csSeen = false; S.editing = null; S.editPick = null; S.editReason = '';
        render(); toast(r.id + ' 결과를 고쳤습니다 · 고친 기록이 남고 외주 CS에도 표시됩니다');
      });
    },
    zoom: function (v) {
      var p = v.split('|'), url, cap;
      if (p[0] === 'draft') { url = S.photos[+p[1]].url; cap = '붙인 사진 ' + (+p[1] + 1); }
      else { var r = req(p[0]); url = r.photos[+p[1]]; cap = r.id + ' 사진 ' + (+p[1] + 1) + ' / ' + r.photos.length; }
      S.zoom = { url: url, cap: cap }; renderModal();
    },
    closeModal: function () { S.zoom = null; S.confirm = null; renderModal(); },
    toggleOffline: function () {
      if (!S.offline) {
        busy('연결 끊는 중...', 300, function () { S.offline = true; S.flash = null; render(); toast('연결 끊김 시연 · 외주 CS에서 요청을 보내 보세요', 'bad'); });
      } else {
        busy('다시 연결하는 중...', 500, function () {
          S.offline = false;
          var q = S.reqs.filter(function (r) { return r.dev === SELF && r.status === 'wait' && !r.recvAt; });
          q.forEach(function (r) { r.recvAt = Date.now(); });
          S.flash = '다시 연결됨, 그 사이 요청 ' + q.length + '건';
          S.fieldTab = 'now'; S.lastBeep = 0;
          render(); if (q.length) beep();
          toast(S.flash, q.length ? 'warn' : '');
          setTimeout(function () { S.flash = null; if (!S.offline) render(); }, 8000);
        });
      }
    },
    deny: function () { busy('주소 여는 중...', 350, function () { S.csDenied = true; if (S.view !== 'split') S.view = 'cs'; render(); }); },
    denyBack: function () { S.csDenied = false; S.csTab = 'list'; render(); },
    seeResults: function () { S.view = S.view === 'split' ? 'split' : 'cs'; S.csTab = 'list'; render(); markSeenLater(); var f = document.querySelector('.ri.fresh'); if (f) f.scrollIntoView({ block: 'center' }); },
    revokeCs: function (id) { S.confirm = { title: id + ' 폐기', body: '폐기하면 이 ID로 열려 있는 외주 CS 화면이 즉시 차단되고 다시 로그인할 수 없습니다.', act: 'doRevokeCs', id: id, ok: '폐기' }; renderModal(); },
    doRevokeCs: function (id) {
      S.confirm = null; renderModal();
      busy('ID 폐기 중...', 450, function () {
        S.csIds.forEach(function (c) { if (c.id === id) c.state = 'revoked'; });
        render(); toast(id + ' 폐기 · 외주 CS 화면이 즉시 차단되었습니다', 'warn');
      });
    },
    issueCs: function () {
      busy('ID 발급 중...', 450, function () { S.csIds.push({ id: 'cs-desk-02', co: '외주 CS 업체 B', issued: 0, state: 'on' }); S.reqs.forEach(function (r) { if (r.csId === 'cs-desk-01') r.csId = 'cs-desk-02'; }); render(); toast('cs-desk-02 발급 · 새 업체가 이 ID로 로그인합니다'); });
    },
    revokeDev: function (id) { var d = dev(id); S.confirm = { title: d.name + ' URL 폐기', body: '폐기하면 이 주소로 열린 현장 화면이 즉시 끊깁니다. 새 URL을 발급해 기기 바로가기를 바꿔야 합니다.', act: 'doRevokeDev', id: id, ok: 'URL 폐기' }; renderModal(); },
    doRevokeDev: function (id) { S.confirm = null; renderModal(); busy('URL 폐기 중...', 400, function () { dev(id).state = 'revoked'; render(); toast(dev(id).name + ' URL을 폐기했습니다', 'warn'); }); },
    issueDev: function (id) { busy('URL 발급 중...', 400, function () { var d = dev(id); d.state = 'on'; d.token = 'f/' + Math.random().toString(36).slice(2, 6); d.lastAt = Date.now(); render(); toast(d.name + ' 새 URL을 발급했습니다'); }); },
    saveUnresp: function () {
      var v = parseInt(S.unrespDraft, 10);
      if (!(v >= 5)) { toast('5초 이상으로 입력하세요', 'bad'); return; }
      busy('저장 중...', 350, function () { S.unresp = v; render(); toast('미응답 기준 시간을 ' + v + '초로 바꿨습니다'); });
    },
    csv: function () { var n = $('#histCount').textContent; busy('CSV 만드는 중...', 500, function () { toast('시연이라 파일은 만들지 않습니다 · 실제로는 조건에 맞는 ' + n + '을 CSV로 내려받습니다'); }); },
    fltReset: function () { S.flt = { period: 'all', type: 'all' }; render(); },
    guide: function () { S.guideOpen = !S.guideOpen; renderGuide(); },
    step: function (i) { goStep(+i); }
  };
  var seenT = null;
  function markSeenLater() {
    clearTimeout(seenT);
    seenT = setTimeout(function () { var ch = false; S.reqs.forEach(function (r) { if (r.status === 'done' && !r.csSeen) { r.csSeen = true; ch = true; } }); if (ch && (S.view === 'cs' || S.view === 'split') && S.csTab === 'list') render(); else if (ch) renderTop(); }, 6000);
  }

  /* ---------- 이벤트 ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
    var f = actions[b.dataset.act]; if (f) { e.preventDefault(); f(b.dataset.id, b); }
  });
  function setBind(el) {
    var k = el.dataset.bind, v = el.value;
    if (k.indexOf('memo:') === 0) { req(k.slice(5)).memoDraft = v; return; }
    var p = k.split('.');
    if (p.length === 2) S[p[0]][p[1]] = v; else S[k] = v;
    if (k === 'author') el.classList.remove('invalid');
    if (k === 'dd.title') { var er = $('#err-title'); if (er) er.hidden = true; }
  }
  document.addEventListener('input', function (e) { if (e.target.dataset && e.target.dataset.bind) setBind(e.target); });
  document.addEventListener('change', function (e) {
    var el = e.target; if (!el.dataset || !el.dataset.bind) return;
    setBind(el);
    if (el.dataset.bind.indexOf('flt.') === 0) busy('불러오는 중...', 300, render);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && (S.zoom || S.confirm)) actions.closeModal(); });

  // Ctrl+V 이미지 붙여넣기: 브라우저 안 미리보기만, 전송 없음
  document.addEventListener('paste', function (e) {
    if (!csCur() || S.csDenied || !(S.view === 'cs' || S.view === 'split')) return;
    var cd = e.clipboardData; if (!cd) return;
    var files = [];
    var items = cd.items || [];
    for (var i = 0; i < items.length; i++) { if (items[i].kind === 'file' && /^image\//.test(items[i].type)) { var f = items[i].getAsFile(); if (f) files.push(f); } }
    if (!files.length && cd.files) for (var j = 0; j < cd.files.length; j++) if (/^image\//.test(cd.files[j].type)) files.push(cd.files[j]);
    if (!files.length) return;
    e.preventDefault();
    files.forEach(function (f) { S.photos.push({ url: URL.createObjectURL(f), kind: 'paste' }); });
    S.csTab = 'defect'; render();
    toast('사진 ' + files.length + '장을 붙였습니다 · 브라우저 안에서만 미리 봅니다');
  });

  var lastWide = wide();
  window.addEventListener('resize', function () { var w = wide(); if (w !== lastWide) { lastWide = w; if (w && S.view === 'cs') S.view = 'split'; render(); } });

  /* ---------- 주기 확인: 반복 알림·미응답 ---------- */
  setInterval(function () {
    var now = Date.now(), changed = false;
    if (ringing() && now - S.lastBeep >= 4000) beep();
    S.reqs.forEach(function (r) {
      if (r.status !== 'wait' || !r.recvAt || r.late) return;
      if (r.dev === SELF && S.offline) return;
      if (now - r.recvAt >= S.unresp * 1000) {
        r.late = true; changed = true;
        S.delays.push({ id: r.id, dev: r.dev, at: now, sec: S.unresp, title: r.title });
        if (r.dev === SELF) { r.acked = false; S.lastBeep = 0; }
        toast(r.id + ' 미응답 ' + S.unresp + '초 · 현장에 다시 알리고 본사에 지연 경고를 보냈습니다', 'bad');
      }
    });
    if (changed) { render(); beep(); }
    document.querySelectorAll('[data-since]').forEach(function (el) { el.textContent = clock((now - +el.dataset.since) / 1000); });
  }, 250);

  /* ---------- 시작 ---------- */
  seed();
  if (!wide()) { S.view = 'cs'; S.csTab = narrow() ? 'list' : 'defect'; }
  if (narrow()) S.guideOpen = false;
  render();
  window.__relay = S; // 검증용 읽기
})();
