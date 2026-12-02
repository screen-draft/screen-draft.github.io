(function () {
'use strict';

/* ================= 아이콘 (선 아이콘 한 세트) ================= */
const IC = {
  edit: '<path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M14 6l4 4"/>',
  bank: '<path d="M4 5h16v4H4zM4 11h16v4H4zM4 17h16v3H4z"/>',
  book: '<path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1z"/><path d="M12 6v14"/>',
  table: '<path d="M4 5h16v14H4zM4 10h16M10 5v14"/>',
  chart: '<path d="M4 20V4M4 20h16"/><path d="M8 16v-5M12 16V8M16 16v-3"/>',
  check: '<path d="M5 12l5 5L19 7"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  minus: '<path d="M6 12h12"/>',
  alert: '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.5"/>',
  pen: '<path d="M4 20h4L19 9l-4-4L4 16v4z"/>',
  clip: '<path d="M8 4h8v3H8z"/><path d="M6 6H5v15h14V6h-1"/><path d="M9 13l2 2 4-4"/>',
  image: '<path d="M4 5h16v14H4z"/><path d="M4 16l5-5 4 4 3-3 4 4"/><circle cx="15" cy="9" r="1.5"/>',
  text: '<path d="M5 6h14M5 11h14M5 16h9"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  print: '<path d="M7 9V4h10v5"/><path d="M5 9h14v7h-2v4H7v-4H5z"/><path d="M9 15h6"/>',
  file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>',
  down: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  undo: '<path d="M9 7L5 11l4 4"/><path d="M5 11h9a5 5 0 010 10h-3"/>',
  lock: '<path d="M6 11h12v9H6z"/><path d="M9 11V8a3 3 0 016 0v3"/>',
  history: '<path d="M4 12a8 8 0 108-8"/><path d="M4 5v4h4"/><path d="M12 8v4l3 2"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  quote: '<path d="M5 7h5v5H7l-2 4M14 7h5v5h-3l-2 4"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="M16 16l4 4"/>',
  chev: '<path d="M9 6l6 6-6 6"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h1M4 12h1M4 18h1"/>',
  refresh: '<path d="M20 11a8 8 0 10-2 6"/><path d="M20 5v6h-6"/>',
  stamp: '<path d="M9 4h6v6l2 3H7l2-3z"/><path d="M5 16h14v3H5z"/>'
};
const ic = (n, cls) => `<svg class="ic ${cls || ''}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
const NUM = ['', '①', '②', '③', '④', '⑤'];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ================= 가상 학교 ================= */
const SCHOOLS = { s1: '단비골고등학교', s2: '여울목고등학교', s3: '새솔뜰고등학교' };
const SHORT = { s1: '단비골고', s2: '여울목고', s3: '새솔뜰고' };

/* ================= 지문 (시안용으로 새로 쓴 글) =================
   문단 → 문장(시는 행) 배열. {㉠|...} 는 원문자 + 밑줄 */
const PASSAGES = {
  P: {
    id: 'P', title: '옥상의 저녁', genre: '현대시', kind: '시', how: '글자 붙여넣기', set: '다음 시를 읽고 물음에 답하시오.',
    paras: [
      ['해 지는 옥상에서', '어머니는 빨래를 걷는다'],
      ['낮 동안 바람이 입어 본 셔츠들이', '한 벌씩 접혀 {㉠|품으로 돌아온다}', '마른 소매 끝에', '아직 남은 햇빛 한 줌을', '털지 않고 개어 넣는다'],
      ['나는 계단 끝에 서서', '비어 가는 빨랫줄을 본다', '줄은 가벼워질수록', '더 오래 흔들린다'],
      ['{㉡|내일도 저 줄은 젖은 것들을 기다리겠지}', '불 켜진 창마다', '누군가 하루를 개고 있다']
    ]
  },
  N: {
    id: 'N', title: '열쇠 가게', genre: '현대 소설', kind: '소설', how: '글자 붙여넣기', set: '다음 글을 읽고 물음에 답하시오.',
    paras: [
      ['시장 입구의 열쇠 가게는 폭이 두 걸음밖에 되지 않았다.', '윤재는 학교가 끝나면 그 좁은 가게 안쪽 의자에 앉아 할아버지가 열쇠 깎는 소리를 들었다.', '쇠가 갈리는 소리는 날카로웠지만, 할아버지의 손은 언제나 느렸다.'],
      ['“빨리 깎으면 안 돼요?”'],
      ['윤재가 묻자 할아버지는 깎던 열쇠를 불빛에 비춰 보았다.'],
      ['“열쇠는 문에 맞아야 하는 게 아니라, 그 집 사람 손에 맞아야 하는 거다.”'],
      ['윤재는 그 말이 무슨 뜻인지 몰랐다.', '그날 저녁, 허리가 굽은 할머니 한 분이 녹슨 열쇠를 들고 왔다.', '할아버지는 새 열쇠를 깎은 뒤에도 한참 동안 줄로 끝을 다듬었다.', '{㉠|할머니가 열쇠를 꽂고 돌리는 시늉을 몇 번이나 해 보이고서야 할아버지는 열쇠를 내주었다.}'],
      ['할머니가 돌아간 뒤 윤재는 작업대에 남은 쇳가루를 쓸어 모았다.', '{㉡|손바닥 위의 가루는 생각보다 무거웠다.}']
    ]
  },
  E: {
    id: 'E', title: '종이는 왜 약해지는가', genre: '독서(설명문)', kind: '설명문', how: '시험지 캡처', set: '다음 글을 읽고 물음에 답하시오.',
    paras: [
      ['오래된 책장을 넘기면 종이가 누렇게 바래 있거나 모서리가 쉽게 부서지는 경우가 있다.', '이는 종이를 이루는 섬유소가 시간이 지나며 끊어지기 때문이다.', '섬유소는 포도당이 사슬처럼 길게 이어진 물질인데, 이 사슬이 짧게 끊길수록 종이는 질기던 성질을 잃는다.'],
      ['사슬을 끊는 주된 원인은 산이다.', '19세기 이후 대량으로 생산된 종이에는 잉크 번짐을 막으려고 넣은 첨가제가 많았는데, 이 첨가제가 공기 중의 수분과 만나 산을 만들어 냈다.', '{㉠|산은 섬유소 사슬 사이에 물 분자가 끼어들어 결합을 끊는 반응을 빠르게 한다.}', '그래서 산성 종이는 같은 해에 만든 다른 종이보다 훨씬 빨리 약해진다.'],
      ['습도와 온도도 열화의 속도를 좌우한다.', '물은 사슬을 끊는 반응에 직접 쓰이므로, 공기가 습할수록 반응이 잦아진다.', '온도가 높으면 분자의 움직임이 활발해져 같은 반응이 더 자주 일어난다.', '다만 습도를 지나치게 낮추면 종이가 수축하며 갈라질 수 있어, 서고에서는 {㉡|습도를 일정한 범위 안에 묶어 두는 방식}을 쓴다.', '[그림]은 습도에 따라 종이가 처음 강도의 절반을 잃기까지 걸리는 기간을 비교한 것이다.', '@FIG'],
      ['이미 산성화된 책은 알칼리성 물질을 종이에 스며들게 해 산을 중화하는 탈산 처리를 거치기도 한다.', '탈산 처리는 앞으로의 열화를 늦출 뿐, 이미 끊어진 사슬을 다시 잇지는 못한다.', '따라서 보존의 핵심은 손상된 뒤의 복원보다 손상이 진행되는 조건을 미리 관리하는 데 있다.']
    ]
  }
};
const FIG = { title: '[그림] 상대 습도별 강도 반감 기간(가상 수치)', bars: [['30%', 120], ['50%', 70], ['70%', 35]] };
const plainOf = s => s.replace(/\{(.)\|([^}]*)\}/g, '$1$2');

/* ================= 문항 (직접 풀어 정답 유일성 확인) =================
   ev: 선지별 근거. v: ok(지문과 일치) / no(지문과 어긋남) / none(지문에 근거 없음) / read(해석 타당) */
const ITEMS = [
  { id: 'P1', p: 'P', diff: '중', type: '표현상 특징', pts: 2,
    stem: '윗글의 표현상 특징으로 가장 적절한 것은?',
    ch: ['명령형 어미를 반복하여 화자의 의지를 강조하고 있다.', '사물에 사람의 행위를 부여하여 대상을 생동감 있게 그리고 있다.', '계절의 변화에 따라 시상을 전개하고 있다.', '반어적 표현을 통해 대상에 대한 비판 의식을 드러내고 있다.', '청각적 심상을 중심으로 시적 분위기를 형성하고 있다.'],
    ans: 2, solver: 2,
    exp: '‘바람이 입어 본 셔츠’, ‘젖은 것들을 기다리겠지’처럼 바람과 빨랫줄에 사람의 행위를 부여했다. 명령형·반어·계절 변화는 없고, 심상은 주로 시각적이다.',
    ev: [{ v: 'no', k: '어머니는 빨래를 걷는다', w: '평서형 서술만 있고 명령형 어미가 없다.' }, { v: 'ok', k: '낮 동안 바람이 입어 본 셔츠들이', w: '바람이 셔츠를 ‘입어 본’ 것으로 표현했다.' }, { v: 'no', k: '해 지는 옥상에서', w: '하루 저녁의 장면이며 계절은 바뀌지 않는다.' }, { v: 'none', k: '누군가 하루를 개고 있다', w: '대상을 비판하는 반어가 드러나지 않는다.' }, { v: 'no', k: '더 오래 흔들린다', w: '흔들리는 줄, 불 켜진 창 등 시각적 심상이 중심이다.' }],
    checks: { solve: 'ok', ground: 'ok', outside: 'ok', dup: 'ok' } },
  { id: 'P2', p: 'P', diff: '상', type: '시어의 의미', pts: 3,
    stem: '㉠, ㉡에 대한 이해로 적절하지 않은 것은?',
    ch: ['㉠에서 셔츠가 ‘돌아온다’고 표현하여 빨래를 걷는 일을 귀가처럼 그리고 있다.', '㉠의 ‘품’은 어머니가 마른 빨래를 거두어 안는 모습과 관련된다.', '㉡에서 화자는 빨랫줄이 다음 날에도 쓰일 것이라고 짐작하고 있다.', '㉡은 같은 일상이 내일도 이어질 것이라는 인식을 드러낸다.', '㉡에서 화자는 빨랫줄이 더 이상 쓰이지 않을 것을 안타까워하고 있다.'],
    ans: 5, solver: 5,
    exp: '㉡의 ‘내일도 … 기다리겠지’는 빨랫줄이 다음 날에도 쓰일 것이라는 짐작이다. 더 이상 쓰이지 않을 것이라는 안타까움은 지문과 어긋난다.',
    ev: [{ v: 'read', k: '품으로 돌아온다', w: '‘돌아온다’는 집으로 돌아오는 움직임을 떠올리게 한다.' }, { v: 'read', k: '어머니는 빨래를 걷는다', w: '걷은 빨래가 어머니의 품에 안기는 장면이다.' }, { v: 'ok', k: '내일도 저 줄은', w: '‘-겠지’로 내일의 쓰임을 짐작한다.' }, { v: 'ok', k: '내일도 저 줄은', w: '‘내일도’가 반복되는 일상을 가리킨다.' }, { v: 'no', k: '내일도 저 줄은', w: '‘내일도 기다리겠지’와 정반대의 진술이다.' }],
    checks: { solve: 'ok', ground: 'ok', outside: 'ok', dup: 'ok' } },
  { id: 'N1', p: 'N', diff: '하', type: '내용 이해', pts: 2,
    stem: '윗글에 대한 이해로 가장 적절한 것은?',
    ch: ['윤재는 할아버지의 말을 듣자마자 그 뜻을 이해했다.', '할아버지는 새 열쇠를 깎자마자 할머니에게 내주었다.', '열쇠 가게는 시장 입구에 있으며 폭이 좁다.', '할머니는 새 열쇠를 깎아 달라는 부탁을 거절당했다.', '윤재는 작업대의 쇳가루를 치우지 않고 가게를 나섰다.'],
    ans: 3, solver: 3,
    exp: '첫 문장에서 가게가 시장 입구에 있고 폭이 두 걸음밖에 되지 않는다고 했다. 나머지는 모두 지문의 서술과 어긋난다.',
    ev: [{ v: 'no', k: '그 말이 무슨 뜻인지 몰랐다', w: '뜻을 몰랐다고 서술한다.' }, { v: 'no', k: '한참 동안 줄로 끝을 다듬었다', w: '깎은 뒤에도 한참 다듬었다.' }, { v: 'ok', k: '시장 입구의 열쇠 가게는', w: '위치와 폭이 그대로 서술되어 있다.' }, { v: 'no', k: '열쇠를 내주었다', w: '열쇠를 깎아 내주었다.' }, { v: 'no', k: '쇳가루를 쓸어 모았다', w: '쇳가루를 쓸어 모았다.' }],
    checks: { solve: 'ok', ground: 'ok', outside: 'ok', dup: 'ok' } },
  { id: 'N2', p: 'N', diff: '중', type: '인물의 말과 생각', pts: 2,
    stem: '할아버지의 말에 담긴 생각으로 가장 적절한 것은?',
    ch: ['열쇠는 빨리 깎을수록 쓰는 사람에게 편하다.', '물건을 만들 때는 그것을 쓸 사람의 형편까지 헤아려야 한다.', '오래된 열쇠는 새것으로 바꾸지 않는 것이 좋다.', '열쇠는 모양보다 재료가 더 중요하다.', '손님의 쓰임보다 만드는 사람의 기준이 앞서야 한다.'],
    ans: 2, solver: 2,
    exp: '‘문에 맞아야 하는 게 아니라 그 집 사람 손에 맞아야 한다’는 말은 쓰는 사람을 헤아려야 한다는 생각이다. 할머니가 돌리는 시늉을 확인한 뒤 열쇠를 내주는 행동이 이를 뒷받침한다.',
    ev: [{ v: 'no', k: '할아버지의 손은 언제나 느렸다', w: '빨리 깎자는 물음에 오히려 천천히 깎는다.' }, { v: 'ok', k: '그 집 사람 손에 맞아야 하는 거다', w: '쓰는 사람의 손을 기준으로 삼는다.' }, { v: 'none', k: '녹슨 열쇠를 들고 왔다', w: '새 열쇠를 깎아 주므로 근거가 없다.' }, { v: 'none', k: '그 집 사람 손에 맞아야 하는 거다', w: '재료에 대한 언급이 없다.' }, { v: 'no', k: '돌리는 시늉을 몇 번이나 해 보이고서야', w: '손님이 쓰는 모습을 먼저 확인한다.' }],
    checks: { solve: 'ok', ground: 'ok', outside: 'ok', dup: 'ok' } },
  { id: 'N3', p: 'N', diff: '상', type: '장면의 의미', pts: 3,
    stem: '㉠, ㉡에 대한 설명으로 적절하지 않은 것은?',
    ch: ['㉠에서 할아버지는 할머니가 열쇠를 다루는 손놀림을 확인하고 있다.', '㉠은 앞서 할아버지가 한 말이 행동으로 드러나는 장면이다.', '㉡은 윤재가 할아버지의 일을 새롭게 느끼기 시작했음을 암시한다.', '㉡의 ‘무거웠다’는 쇳가루의 무게만이 아니라 윤재가 받은 느낌과도 관련된다.', '㉠과 ㉡은 모두 윤재가 할아버지에게 불만을 드러내는 장면이다.'],
    ans: 5, solver: 5,
    exp: '㉠은 할아버지의 행동, ㉡은 윤재의 감각을 그린 장면으로, 어느 쪽에도 윤재의 불만은 드러나지 않는다.',
    ev: [{ v: 'ok', k: '돌리는 시늉을 몇 번이나 해 보이고서야', w: '돌리는 시늉을 본 뒤에 내준다.' }, { v: 'read', k: '그 집 사람 손에 맞아야 하는 거다', w: '앞의 말과 행동이 이어진다.' }, { v: 'read', k: '손바닥 위의 가루는 생각보다 무거웠다', w: '‘생각보다’가 인식의 변화를 암시한다.' }, { v: 'read', k: '손바닥 위의 가루는 생각보다 무거웠다', w: '실제 무게 이상의 의미로 읽을 수 있다.' }, { v: 'no', k: '쇳가루를 쓸어 모았다', w: '윤재는 불만 없이 쇳가루를 치운다.' }],
    checks: { solve: 'ok', ground: 'warn', outside: 'ok', dup: 'ok' },
    warn: '선지 ③·④가 해석에 기대는 선지입니다. 정답은 하나로 모였지만 원장 확인을 권합니다.' },
  { id: 'E1', p: 'E', diff: '하', type: '내용 일치', pts: 2,
    stem: '윗글에 대한 이해로 적절하지 않은 것은?',
    ch: ['섬유소의 사슬이 짧게 끊길수록 종이는 질긴 성질을 잃는다.', '종이에 넣은 첨가제가 공기 중의 수분과 만나 산이 생길 수 있다.', '온도가 높아지면 섬유소 사슬이 끊기는 반응이 더 자주 일어난다.', '탈산 처리를 하면 이미 끊어진 섬유소 사슬이 다시 이어진다.', '서고의 습도를 지나치게 낮추면 종이가 갈라질 수 있다.'],
    ans: 4, solver: 4,
    exp: '마지막 문단에서 탈산 처리는 앞으로의 열화를 늦출 뿐 이미 끊어진 사슬을 다시 잇지는 못한다고 했다.',
    ev: [{ v: 'ok', k: '이 사슬이 짧게 끊길수록', w: '첫 문단 셋째 문장과 같다.' }, { v: 'ok', k: '이 첨가제가 공기 중의 수분과 만나', w: '둘째 문단 둘째 문장과 같다.' }, { v: 'ok', k: '온도가 높으면 분자의 움직임이', w: '‘같은 반응’은 사슬을 끊는 반응이다.' }, { v: 'no', k: '이미 끊어진 사슬을 다시 잇지는 못한다', w: '지문과 정반대의 진술이다.' }, { v: 'ok', k: '습도를 지나치게 낮추면', w: '수축하며 갈라질 수 있다고 했다.' }],
    checks: { solve: 'ok', ground: 'ok', outside: 'ok', dup: 'ok' } },
  { id: 'E2', p: 'E', diff: '상', type: '자료 적용', pts: 3,
    stem: '윗글과 [그림]을 바탕으로 추론한 내용으로 가장 적절한 것은?',
    ch: ['습도를 30%보다 더 낮추면 강도가 절반이 되기까지의 기간이 계속 길어질 것이다.', '습도 70%의 서고에 둔 종이는 습도 30%의 서고에 둔 종이보다 강도가 절반이 되기까지의 기간이 짧다.', '습도가 같다면 산성 종이와 산성이 아닌 종이는 같은 속도로 약해진다.', '탈산 처리를 한 종이는 습도의 영향을 받지 않는다.', '온도는 습도와 달리 섬유소 사슬이 끊기는 반응에 영향을 주지 않는다.'],
    ans: 2, solver: 2,
    exp: '[그림]에서 습도 70%의 반감 기간(35년)은 30%(120년)보다 짧고, 셋째 문단의 ‘공기가 습할수록 반응이 잦아진다’와도 맞는다. ①은 지나치게 낮추면 갈라진다는 서술과 어긋난다.',
    ev: [{ v: 'no', k: '습도를 지나치게 낮추면', w: '지나치게 낮추면 갈라질 수 있다고 했다.' }, { v: 'ok', k: '공기가 습할수록 반응이 잦아진다', w: '[그림]의 70%가 30%보다 짧다.' }, { v: 'no', k: '산성 종이는 같은 해에 만든 다른 종이보다', w: '산성 종이가 훨씬 빨리 약해진다.' }, { v: 'none', k: '앞으로의 열화를 늦출 뿐', w: '습도의 영향이 사라진다는 근거가 없다.' }, { v: 'no', k: '온도가 높으면 분자의 움직임이', w: '온도도 반응 빈도에 영향을 준다.' }],
    checks: { solve: 'ok', ground: 'ok', outside: 'ok', dup: 'ok' },
    regen: {
      first: { ch4: '탈산 처리를 한 산성 종이는 처리하지 않은 산성 종이보다 앞으로의 열화가 느리게 진행된다.', gen: 2, solver: 4 },
      why: '검증 AI가 ②와 ④ 사이에서 갈렸습니다. 1차 선지 ④는 마지막 문단 ‘앞으로의 열화를 늦출 뿐’에 근거해 참이 되므로 정답이 둘입니다.',
      fix: '선지 ④를 ‘탈산 처리를 한 종이는 습도의 영향을 받지 않는다.’(지문에 근거 없음)로 바꿔 다시 만들었습니다.'
    } },
  { id: 'E3', p: 'E', diff: '중', type: '이유 추론', pts: 2,
    stem: '㉡의 이유로 가장 적절한 것은?',
    ch: ['습도가 높으면 사슬이 끊기는 반응이 잦아지고, 지나치게 낮으면 종이가 수축해 갈라질 수 있기 때문이다.', '습도가 일정하면 탈산 처리를 하지 않아도 산이 저절로 중화되기 때문이다.', '습도가 낮을수록 첨가제가 더 많은 산을 만들어 내기 때문이다.', '습도를 일정하게 유지하면 이미 끊어진 사슬이 다시 이어지기 때문이다.', '습도를 조절하면 온도가 열화에 주는 영향이 모두 사라지기 때문이다.'],
    ans: 1, solver: 1,
    exp: '셋째 문단은 습할수록 반응이 잦아지고, 지나치게 건조하면 수축해 갈라진다는 두 조건을 들어 ㉡을 설명한다.',
    ev: [{ v: 'ok', k: '다만 습도를 지나치게 낮추면', w: '양쪽 조건이 모두 서술되어 있다.' }, { v: 'none', k: '산을 중화하는 탈산 처리', w: '중화는 탈산 처리로만 설명된다.' }, { v: 'no', k: '이 첨가제가 공기 중의 수분과 만나', w: '수분과 만나 산이 생기므로 방향이 반대다.' }, { v: 'no', k: '이미 끊어진 사슬을 다시 잇지는 못한다', w: '끊어진 사슬은 다시 잇지 못한다.' }, { v: 'none', k: '온도가 높으면 분자의 움직임이', w: '온도의 영향이 사라진다는 서술이 없다.' }],
    checks: { solve: 'ok', ground: 'ok', outside: 'ok', dup: 'ok' } }
];
/* 문제 은행 기출 문항(가상 학교 기출을 가정해 직접 쓴 문항) */
const BANK_ONLY = [
  { id: 'B1', p: 'E', diff: '하', type: '내용 일치', pts: 2, stem: '윗글의 내용과 일치하는 것은?',
    ch: ['섬유소는 포도당이 사슬처럼 길게 이어진 물질이다.', '19세기 이전의 종이에는 첨가제가 전혀 들어가지 않았다.', '탈산 처리는 종이 속의 산을 더 강하게 만드는 처리이다.', '습도가 높을수록 종이는 강도를 더 오래 유지한다.', '온도는 분자의 움직임과 관계가 없다.'],
    ans: 1, exp: '첫 문단 셋째 문장의 진술과 같다. ②는 지문에서 알 수 없고, ③·④·⑤는 지문과 어긋난다.' },
  { id: 'B2', p: 'P', diff: '하', type: '화자 파악', pts: 2, stem: '윗글의 화자에 대한 설명으로 가장 적절한 것은?',
    ch: ['화자는 옥상에서 직접 빨래를 걷고 있다.', '화자는 계단 끝에서 빨랫줄을 바라보고 있다.', '화자는 이른 아침의 풍경을 묘사하고 있다.', '화자는 어머니에게 말을 건네고 있다.', '화자는 빨래가 마르지 않은 것을 걱정하고 있다.'],
    ans: 2, exp: '‘나는 계단 끝에 서서 / 비어 가는 빨랫줄을 본다’. 빨래를 걷는 사람은 어머니이고, 시간은 해 지는 저녁이며, 소매는 말라 있다.' },
  { id: 'B3', p: 'N', diff: '중', type: '서술상 특징', pts: 2, stem: '윗글의 서술상 특징으로 가장 적절한 것은?',
    ch: ['작품 밖의 서술자가 윤재의 시선을 따라 사건을 전달하고 있다.', '작품 속 인물인 ‘나’가 자신의 경험을 고백하고 있다.', '여러 인물의 내면을 번갈아 드러내고 있다.', '과거와 현재를 빈번하게 교차하고 있다.', '대화 없이 서술로만 사건을 전개하고 있다.'],
    ans: 1, exp: '‘윤재는 … 몰랐다’처럼 작품 밖 서술자가 윤재의 시선과 내면을 중심으로 전달한다. ‘나’는 등장하지 않고 대화도 있다.' }
];
const BANK = [
  { ref: 'B1', school: 's1', grade: '2', src: '기출', from: '2026 1학기 중간' },
  { ref: 'B2', school: 's2', grade: '2', src: '기출', from: '2026 1학기 기말' },
  { ref: 'B3', school: 's3', grade: '1', src: '기출', from: '2026 1학기 기말' },
  { ref: 'P1', school: 's2', grade: '2', src: '생성', from: '11-18 세트' },
  { ref: 'P2', school: 's2', grade: '2', src: '생성', from: '11-18 세트' },
  { ref: 'N1', school: 's3', grade: '1', src: '생성', from: '11-20 세트' },
  { ref: 'N2', school: 's3', grade: '1', src: '생성', from: '11-20 세트', lock: '김○○ 선생님이 고치는 중' },
  { ref: 'N3', school: 's3', grade: '1', src: '생성', from: '11-20 세트' },
  { ref: 'E1', school: 's1', grade: '2', src: '생성', from: '11-25 세트' },
  { ref: 'E2', school: 's1', grade: '2', src: '생성', from: '11-25 세트' },
  { ref: 'E3', school: 's1', grade: '2', src: '생성', from: '11-25 세트' }
];
const ALL = {}; ITEMS.concat(BANK_ONLY).forEach(q => { ALL[q.id] = q; });
const REASONS = ['정답 시비', '근거 부족', '학교 시험과 결이 다름', '난이도 안 맞음', '기타'];

/* 출제 계획에 쓰는 지문별 유형 */
const PLAN_TYPES = {
  P: { 하: '화자 파악', 중: '표현상 특징', 상: '시어의 의미(㉠·㉡)' },
  N: { 하: '내용 이해', 중: '인물의 말과 생각', 상: '장면의 의미(㉠·㉡)' },
  E: { 하: '내용 일치', 중: '이유 추론(㉡)', 상: '자료 적용([그림])' }
};
const FORM = {
  P: { 하: '가장 적절한 것', 중: '가장 적절한 것', 상: '적절하지 않은 것' },
  N: { 하: '가장 적절한 것', 중: '가장 적절한 것', 상: '적절하지 않은 것' },
  E: { 하: '적절하지 않은 것', 중: '가장 적절한 것', 상: '가장 적절한 것 · 자료 결합' }
};

/* ================= 수업 자료 ================= */
const LESSON = {
  P: { analysis: ['1연: 해 지는 옥상, 빨래를 걷는 어머니 — 시간과 공간 제시', '2연: 셔츠가 ‘품으로 돌아오는’ 장면 — 빨래 걷기를 귀가처럼 그림', '3연: 계단 끝의 화자, 가벼워질수록 오래 흔들리는 줄', '4연: 내일도 이어질 일상, 창마다 하루를 개는 사람들로 확장'],
    points: ['‘바람이 입어 본 셔츠’ — 사물에 사람의 행위를 부여한 표현', '‘햇빛 한 줌을 털지 않고 개어 넣는다’ — 하루의 온기를 간직하는 태도', '‘하루를 개고 있다’ — 빨래를 개는 행위를 하루를 정리하는 일로 넓힘'],
    asks: ['화자가 서 있는 위치는 어디이며, 그 거리는 어떤 효과를 내는가?', '‘줄은 가벼워질수록 더 오래 흔들린다’를 화자의 마음과 연결해 보자.', '마지막 연에서 시선이 어디로 옮겨 가는가?'],
    blanks: [['낮 동안 ', '바람', '이 입어 본 셔츠들이'], ['마른 소매 끝에 아직 남은 ', '햇빛', ' 한 줌을'], ['불 켜진 창마다 누군가 ', '하루', '를 개고 있다']],
    sq: ['화자가 바라보는 대상 두 가지를 쓰시오.', '㉡에서 ‘-겠지’가 드러내는 화자의 태도를 한 문장으로 쓰시오.'] },
  N: { analysis: ['발단: 좁은 열쇠 가게, 느린 할아버지의 손과 윤재의 의문', '전개: “그 집 사람 손에 맞아야 한다”는 할아버지의 말', '절정: 할머니가 돌리는 시늉을 확인한 뒤에야 열쇠를 내줌(㉠)', '결말: 쇳가루가 ‘생각보다 무거웠다’ — 윤재의 깨달음 암시(㉡)'],
    points: ['말(장인의 기준) → 행동(㉠) → 감각(㉡)의 순서로 의미가 쌓임', '‘느렸다’와 ‘빨리 깎으면’의 대비', '작품 밖 서술자가 윤재의 시선을 따라감'],
    asks: ['할아버지는 왜 깎은 열쇠를 바로 내주지 않았을까?', '‘생각보다 무거웠다’에서 ‘생각’은 언제의 생각인가?', '윤재의 물음과 할아버지의 대답은 어떤 생각의 차이를 보여 주는가?'],
    blanks: [['열쇠는 문에 맞아야 하는 게 아니라, 그 집 사람 ', '손', '에 맞아야 하는 거다.'], ['할아버지는 새 열쇠를 깎은 뒤에도 한참 동안 ', '줄', '로 끝을 다듬었다.'], ['손바닥 위의 가루는 생각보다 ', '무거웠다', '.']],
    sq: ['할아버지의 말과 ㉠의 행동이 어떻게 이어지는지 쓰시오.', '윗글의 서술자 위치를 쓰시오.'] },
  E: { analysis: ['1문단: 종이가 약해지는 까닭 — 섬유소 사슬이 끊어짐', '2문단: 주된 원인인 산 — 첨가제와 수분이 산을 만듦', '3문단: 습도와 온도의 영향, 습도를 일정한 범위로 묶는 이유, [그림]', '4문단: 탈산 처리의 효과와 한계 → 보존은 조건 관리가 핵심'],
    points: ['원인(산) → 조건(습도·온도) → 대응(탈산 처리) 순의 구성', '‘늦출 뿐 다시 잇지는 못한다’ — 한계 진술에 주의', '[그림]은 셋째 문단의 ‘습할수록 반응이 잦아진다’와 함께 읽기'],
    asks: ['습도를 낮출수록 좋기만 한 것이 아닌 이유는?', '탈산 처리가 할 수 있는 일과 할 수 없는 일을 나누어 보자.', '[그림]의 세 막대를 셋째 문단의 어느 문장과 연결할 수 있는가?'],
    blanks: [['섬유소는 ', '포도당', '이 사슬처럼 길게 이어진 물질이다.'], ['사슬을 끊는 주된 원인은 ', '산', '이다.'], ['탈산 처리는 앞으로의 열화를 늦출 뿐, 이미 끊어진 사슬을 다시 ', '잇지', '는 못한다.']],
    sq: ['㉡의 방식을 쓰는 두 가지 이유를 쓰시오.', '마지막 문단의 중심 문장을 찾아 쓰시오.'] }
};

/* ================= 출제 경향표 (기출 초안 → 원장 확정) ================= */
const TREND = {
  s1: { exams: 6, status: '초안',
    types: [['내용 일치·불일치', 32], ['자료·보기 적용', 24], ['표현상 특징', 18], ['어휘·문맥', 14], ['서술상 특징', 12]],
    phrases: [['윗글에 대한 이해로 적절하지 않은 것은?', 17], ['윗글을 바탕으로 [그림]을 이해한 내용으로 가장 적절한 것은?', 9], ['㉠의 이유로 가장 적절한 것은?', 6]],
    form: [['선지 평균 길이', '34자'], ['선지 끝맺음', '‘-다.’ 평서형 100%'], ['자료 결합 문항', '회차당 2~3개'], ['정답 번호', '①~⑤ 고르게(회차당 최대 5개)']],
    level: ['상: 자료와 지문 두 곳을 함께 읽어야 풀리는 문항, 3점', '중: 밑줄 친 부분의 이유·의미 추론', '하: 문단 단위 내용 일치'] },
  s2: { exams: 5, status: '확정',
    types: [['표현상 특징', 30], ['시어·시구의 의미', 26], ['화자·정서', 20], ['외적 준거 감상', 16], ['내용 일치', 8]],
    phrases: [['윗글의 표현상 특징으로 가장 적절한 것은?', 14], ['㉠, ㉡에 대한 이해로 적절하지 않은 것은?', 11], ['<보기>를 바탕으로 윗글을 감상한 내용으로 적절하지 않은 것은?', 8]],
    form: [['선지 평균 길이', '29자'], ['선지 끝맺음', '‘-고 있다.’ 72%'], ['외적 준거 문항', '회차당 1~2개'], ['정답 번호', '③ 쏠림 없음']],
    level: ['상: 두 시어를 묶어 묻는 문항', '중: 표현법과 효과 연결', '하: 화자의 위치·상황'] },
  s3: { exams: 4, status: '초안',
    types: [['내용 이해', 34], ['인물의 말과 행동', 26], ['서술상 특징', 20], ['장면의 의미', 12], ['어휘', 8]],
    phrases: [['윗글에 대한 이해로 가장 적절한 것은?', 12], ['윗글의 서술상 특징으로 가장 적절한 것은?', 7], ['[A]에 나타난 인물의 심리로 가장 적절한 것은?', 5]],
    form: [['선지 평균 길이', '31자'], ['선지 끝맺음', '‘-다.’ 평서형'], ['구간 표시 [A]', '회차당 1개'], ['정답 번호', '고르게']],
    level: ['상: 장면의 상징적 의미', '중: 인물의 말에 담긴 생각', '하: 사건의 순서와 사실 확인'] }
};

/* ================= 품질 현황 (예시 수치) ================= */
const WEEKS = [['10-13', 61, 18], ['10-20', 64, 17], ['10-27', 66, 15], ['11-03', 70, 14], ['11-10', 73, 12], ['11-17', 76, 11], ['11-24', 79, 9], ['12-01', 82, 8]];
const PAST_REASONS = { '정답 시비': 9, '근거 부족': 14, '학교 시험과 결이 다름': 11, '난이도 안 맞음': 7, '기타': 3 };
const SAMPLES = [
  ['표본 01', '독서(인문)', 8, 1, 0, 7], ['표본 02', '독서(과학)', 8, 2, 0, 7], ['표본 03', '현대시', 6, 0, 0, 5], ['표본 04', '현대 소설', 8, 1, 0, 6],
  ['표본 05', '고전 시가', 6, 2, 0, 4], ['표본 06', '독서(사회)', 8, 1, 0, 7], ['표본 07', '고전 소설', 8, 3, 0, 6], ['표본 08', '수필', 6, 0, 0, 5],
  ['표본 09', '독서(기술)', 8, 1, 0, 7], ['표본 10', '극', 6, 1, 0, 5]
];

/* ================= 상태 ================= */
const S = {
  slotE: { state: 'empty' },            // empty → review → confirmed
  extra: [],
  school: 's1', grade: '2',
  counts: { P: { 상: 1, 중: 1, 하: 0 }, N: { 상: 1, 중: 1, 하: 1 }, E: { 상: 1, 중: 1, 하: 1 } },
  mix: false, planShown: false, generated: false,
  st: {}, reason: {}, edited: {}, pickReason: null, openHist: {}, openEv: {}, editing: null,
  dirty: false, pdf: null,
  bankSel: new Set(), bankF: { school: '', grade: '', diff: '', type: '', src: '' }, bankEdit: null,
  lessonP: null,
  trend: 's1', trendEdit: null,
  guideMin: window.innerWidth < 1101
};
const isMobile = () => window.innerWidth < 760;

/* ================= 공통 ================= */
const $ = s => document.querySelector(s);
const view = $('#view');
let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600); }
function busy(msg, ms, fn) {
  $('#busyText').textContent = msg; $('#busy').hidden = false;
  setTimeout(() => { $('#busy').hidden = true; fn && fn(); }, ms || 450);
}
function busySeq(steps, fn) {
  let i = 0; const next = () => { if (i >= steps.length) { $('#busy').hidden = true; fn && fn(); return; } $('#busyText').textContent = steps[i][0]; $('#busy').hidden = false; setTimeout(next, steps[i++][1]); }; next();
}
const lbl = (kind, text, icon) => `<span class="lb lb-${kind}">${icon ? ic(icon) : ''}${esc(text)}</span>`;
function empty(icon, msg, act, btn) { return `<div class="empty">${ic(icon, 'big')}<p>${esc(msg)}</p><button class="btn" data-act="${act}">${esc(btn)}</button></div>`; }
function actBtn(act, id, icon, text, cls) { return `<button class="btn ${cls || ''} ib" data-act="${act}" data-id="${id}" aria-label="${esc(text)}" title="${esc(text)}" data-tip="${esc(text)}">${ic(icon)}<span class="bl">${esc(text)}</span></button>`; }

/* 지문 HTML */
function sentHTML(s) {
  return esc(s).replace(/\{(.)\|([^}]*)\}/g, '<span class="cm">$1</span><u>$2</u>');
}
function figHTML() { return `<figure class="fig"><img src="${FIG_URL}" alt="${esc(FIG.title)}"><figcaption>${esc(FIG.title)}</figcaption></figure>`; }
function passageHTML(p, opt) {
  const P = PASSAGES[p]; opt = opt || {};
  if (P.kind === '시') {
    return `<div class="psg poem">${P.title ? `<div class="ptitle">${esc(P.title)}</div>` : ''}${P.paras.map((st, pi) => `<p>${st.map((l, si) => `<span class="s" data-s="${p}-${pi}-${si}">${sentHTML(l)}</span>`).join('<br>')}</p>`).join('')}<div class="pby">시안용 창작 시</div></div>`;
  }
  return `<div class="psg prose">${P.paras.map((pa, pi) => `<p>${pa.map((s, si) => s === '@FIG' ? (opt.noFig ? '' : `</p>${figHTML()}<p class="cont">`) : `<span class="s" data-s="${p}-${pi}-${si}">${sentHTML(s)}</span>`).join(' ')}</p>`).join('').replace(/<p class="cont">\s*<\/p>/g, '')}<div class="pby">시안용으로 새로 쓴 ${P.kind === '소설' ? '소설 장면' : '설명문'}</div></div>`;
}
function findSent(p, key) {
  const P = PASSAGES[p];
  for (let pi = 0; pi < P.paras.length; pi++) for (let si = 0; si < P.paras[pi].length; si++) if (plainOf(P.paras[pi][si]).includes(key)) return { id: `${p}-${pi}-${si}`, text: plainOf(P.paras[pi][si]) };
  return null;
}

/* ================= 시험지 캡처 예시(캔버스로 그린 가상 시험지) ================= */
const CAP = (function () {
  const W = 1000, pad = 60, lh = 38, font = '21px "AppleMyungjo","Batang","Noto Serif KR",serif';
  const c = document.createElement('canvas'); const x = c.getContext('2d');
  // 1차: 줄 계산
  function tokens(s) { const out = []; let u = false; s.replace(/\{(.)\|([^}]*)\}|([^{]+)/g, (m, cm, ut, pl) => { if (cm) { out.push({ ch: cm, u: false }); for (const ch of ut) out.push({ ch, u: true }); } else for (const ch of pl) out.push({ ch, u: false }); }); return out; }
  function layout() {
    x.font = font; const lines = []; const maxW = W - pad * 2;
    PASSAGES.E.paras.forEach(pa => {
      const toks = []; let first = true;
      pa.forEach(s => { if (s === '@FIG') return; if (!first) toks.push({ ch: ' ', u: false }); first = false; toks.push(...tokens(s)); });
      // 문단 → 줄
      const words = []; let w = [];
      toks.forEach(t => { w.push(t); if (t.ch === ' ') { words.push(w); w = []; } }); if (w.length) words.push(w);
      let line = [], lw = x.measureText('　').width;
      words.forEach(wd => { const ww = wd.reduce((a, t) => a + x.measureText(t.ch).width, 0); if (lw + ww > maxW && line.length) { lines.push({ t: line }); line = []; lw = 0; } line.push(...wd); lw += ww; });
      if (line.length) lines.push({ t: line, last: true });
      lines.push({ gap: true });
    });
    return lines;
  }
  const lines = layout();
  // 그림 앞 문장을 그림 위치에서 분리하기 위해 단순화: 그림은 셋째 문단 뒤에 둔다
  const flat = []; lines.forEach(l => { if (l.fig) return; flat.push(l); });
  const figAfter = (() => { let g = 0; for (let i = 0; i < flat.length; i++) { if (flat[i].gap) { g++; if (g === 3) return i; } } return flat.length; })();
  const figH = 300; const H = 150 + flat.length * lh + figH + 80;
  c.width = W; c.height = H;
  x.fillStyle = '#fbfbfa'; x.fillRect(0, 0, W, H);
  x.fillStyle = '#222'; x.font = 'bold 20px "AppleMyungjo","Batang",serif';
  x.fillText('2026학년도 1학기 중간고사  국어 2학년   단비골고등학교', pad, 50);
  x.strokeStyle = '#333'; x.lineWidth = 2; x.beginPath(); x.moveTo(pad, 66); x.lineTo(W - pad, 66); x.stroke();
  x.font = font; x.fillText('[6~8] 다음 글을 읽고 물음에 답하시오.', pad, 110);
  let y = 160, figRect = null;
  flat.forEach((l, i) => {
    if (l.gap) { y += 8; if (i === figAfter) { figRect = drawFig(pad + 120, y + 4); y += figH; } return; }
    let xx = pad + (l.indent ? 0 : 0);
    if (i === 0 || flat[i - 1].gap) xx += x.measureText('　').width;
    x.font = font; x.fillStyle = '#1a1a1a';
    l.t.forEach(t => { const tw = x.measureText(t.ch).width; x.fillText(t.ch, xx, y); if (t.u) { x.fillRect(xx, y + 6, tw, 1.6); } xx += tw; });
    y += lh;
  });
  function drawFig(fx, fy) {
    const fw = 520, fh = 250; x.strokeStyle = '#444'; x.lineWidth = 1.4; x.strokeRect(fx, fy, fw, fh);
    x.font = 'bold 17px "AppleMyungjo","Batang",serif'; x.fillStyle = '#222'; x.fillText('[그림] 상대 습도별 강도 반감 기간', fx + 16, fy + 28);
    const bx = fx + 70, by = fy + fh - 40, maxH = 135; x.beginPath(); x.moveTo(bx - 10, by); x.lineTo(fx + fw - 30, by); x.moveTo(bx - 10, by); x.lineTo(bx - 10, by - maxH - 10); x.stroke();
    x.font = '15px "AppleMyungjo","Batang",serif';
    FIG.bars.forEach((b, i) => { const h = b[1] / 120 * maxH; const xx = bx + 30 + i * 140; x.fillStyle = i === 0 ? '#555' : i === 1 ? '#888' : '#b4b4b4'; x.fillRect(xx, by - h, 64, h); x.fillStyle = '#222'; x.fillText(b[1] + '년', xx + 10, by - h - 8); x.fillText('습도 ' + b[0], xx - 2, by + 22); });
    x.fillText('(년)', bx - 50, by - maxH);
    return { x: fx, y: fy, w: fw, h: fh };
  }
  // 캡처 느낌: 가장자리 그늘
  const g = x.createLinearGradient(0, 0, W, 0); g.addColorStop(0, 'rgba(0,0,0,.05)'); g.addColorStop(.04, 'rgba(0,0,0,0)'); g.addColorStop(.96, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.05)'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  // 잘라 낸 그림
  const fc = document.createElement('canvas'); fc.width = figRect.w + 8; fc.height = figRect.h + 8;
  fc.getContext('2d').drawImage(c, figRect.x - 4, figRect.y - 4, fc.width, fc.height, 0, 0, fc.width, fc.height);
  return { url: c.toDataURL('image/png'), fig: fc.toDataURL('image/png'), rect: figRect, W, H };
})();
const FIG_URL = CAP.fig;

/* ================= 내비게이션 ================= */
const MENU = [
  ['make', '변형 문제 만들기', '만들기', 'edit', 'input'],
  ['bank', '문제 은행', '문제 은행', 'bank', 'bank'],
  ['lesson', '수업 자료', '수업 자료', 'book', 'lesson'],
  ['trend', '출제 경향표', '경향표', 'table', 'trend'],
  ['quality', '품질 현황', '품질', 'chart', 'quality']
];
const MAKE = [['input', '① 지문 입력'], ['plan', '② 출제 설정'], ['result', '③ 결과와 검증'], ['pdf', '④ PDF 미리보기']];
function route() { const h = (location.hash || '#input').slice(1); return ['input', 'plan', 'result', 'pdf', 'bank', 'lesson', 'trend', 'quality'].includes(h) ? h : 'input'; }
function renderNav() {
  const r = route(); const grp = MAKE.some(m => m[0] === r) ? 'make' : r;
  $('#nav').innerHTML = MENU.map(m => `<a href="#${m[4]}" data-grp="${m[0]}" ${grp === m[0] ? 'aria-current="page"' : ''}>${ic(m[3])}<span class="lg">${m[1]}</span><span class="sm">${m[2]}</span></a>`).join('');
}
function steps() {
  const r = route();
  return `<ol class="steps">${MAKE.map((m, i) => `<li><a href="#${m[0]}" ${r === m[0] ? 'aria-current="step"' : ''}>${m[1]}</a></li>`).join('')}</ol>`;
}

/* ================= ① 지문 입력 ================= */
function vInput() {
  const rows = [
    { n: 1, p: 'P', how: '글자 붙여넣기', len: PASSAGES.P.paras.flat().join('').length, st: lbl('ok', '확인 완료', 'check') },
    { n: 2, p: 'N', how: '글자 붙여넣기', len: PASSAGES.N.paras.flat().join('').length, st: lbl('ok', '확인 완료', 'check') },
    { n: 3, p: 'E', how: '시험지 캡처', len: S.slotE.state === 'empty' ? 0 : PASSAGES.E.paras.flat().join('').length, st: S.slotE.state === 'confirmed' ? lbl('ok', '확인 완료', 'check') : S.slotE.state === 'review' ? lbl('warn', '확인 필요 ' + flagsLeft() + '곳', 'alert') : lbl('mute', '캡처 대기', 'image') }
  ];
  S.extra.forEach((e, i) => rows.push({ n: 4 + i, p: null, title: e.title, how: '글자 붙여넣기', len: e.text.length, st: lbl('mute', '시안 결과에 미반영', 'minus') }));
  const list = `<section class="blk list-first"><h2>지문 목록 <small>${rows.length}개</small></h2>
    <div class="tbl-wrap"><table class="tbl rows-m"><thead><tr><th>번호</th><th>지문</th><th>입력 방식</th><th class="num">글자 수</th><th>상태</th></tr></thead><tbody>
    ${rows.map(r => `<tr data-row="${r.p || 'x'}"><td class="num" data-l="번호">지문 ${r.n}</td><td data-l="지문"><b>${esc(r.p ? PASSAGES[r.p].title : r.title)}</b><span class="mute"> · ${esc(r.p ? PASSAGES[r.p].genre : '직접 입력')}</span></td><td data-l="입력 방식">${r.how}</td><td class="num" data-l="글자 수">${r.len ? r.len.toLocaleString() : '-'}</td><td data-l="상태">${r.st}</td></tr>`).join('')}
    </tbody></table></div></section>`;
  const inputs = `<section class="blk two">
    <div class="pane"><h3>${ic('text')} 글자 붙여넣기</h3>
      <label class="fl" for="txtIn">지문 글자</label>
      <textarea id="txtIn" rows="5" placeholder="한글 파일이나 PDF에서 복사한 지문을 붙여 넣으세요."></textarea>
      <div class="row"><button class="btn" data-act="addText">${ic('plus')}지문 추가</button></div></div>
    <div class="pane"><h3>${ic('image')} 시험지 캡처 붙여넣기 <kbd>Ctrl</kbd>+<kbd>V</kbd></h3>
      <div id="pasteZone" class="paste" tabindex="0" aria-label="시험지 캡처 붙여넣기 영역">
        <p>화면 캡처를 복사한 뒤 이 화면에서 <b>Ctrl+V</b>를 누르세요.<br><span class="mute">이미지는 이 브라우저 안에서만 열리고 밖으로 보내지 않습니다.</span></p>
        <button class="btn pri" data-act="useExample">${ic('image')}예시 캡처 쓰기</button>
      </div></div></section>`;
  let cmp = '';
  if (S.slotE.state !== 'empty') {
    const ocr = ocrHTML();
    cmp = `<section class="blk" id="compare"><div class="hd"><h2>지문 3 · 원본과 읽은 글자 비교</h2>
      <div class="row">${S.slotE.state === 'confirmed' ? lbl('ok', '확정됨', 'check') : `<span class="mute small">확인 필요 ${flagsLeft()}곳을 고친 뒤 확정하세요</span><button class="btn pri" data-act="confirmE" ${flagsLeft() ? 'disabled' : ''} id="confirmBtn">${ic('check')}지문 확정</button>`}</div></div>
      ${S.slotE.src === 'paste' ? `<p class="note">${ic('alert')}붙여 넣은 이미지를 왼쪽에 그대로 보여 줍니다. 시안에는 글자 인식 기능이 없어 오른쪽은 예시 결과입니다.</p>` : ''}
      <div class="cmp"><div class="orig"><div class="cap">원본 이미지${S.slotE.src === 'paste' ? ' (붙여 넣은 캡처)' : ' (예시 캡처)'}</div><img id="origImg" src="${S.slotE.url}" alt="시험지 캡처 원본"></div>
      <div class="read"><div class="cap">읽은 글자 · 밑줄과 원문자 유지</div><div class="paper">${ocr}</div>
      <div class="cropped"><div class="cap">${ic('image')}도표는 잘라 낸 그림으로 붙였습니다</div><img src="${FIG_URL}" alt="잘라 낸 그림: ${esc(FIG.title)}"></div></div></div></section>`;
  }
  view.innerHTML = `${steps()}<div class="ph"><h1>지문 입력</h1><p>지문을 글자나 시험지 캡처로 넣습니다. 여러 지문을 넣으면 지문마다 문항을 만듭니다.</p></div>
    <div class="stack">${list}${inputs}</div>${cmp}
    <div class="next"><a class="btn pri" href="#plan">${ic('chev')}다음: 출제 설정</a></div>`;
}
const FLAGS = [
  { id: 'f1', find: '섬유소는 포도당이', bad: '섬유초는', good: '섬유소는', rest: ' 포도당이', note: '받침이 흐려 ‘초’로 읽음' },
  { id: 'f2', find: '<span class="cm">㉡</span>', bad: '◎', good: '㉡', rest: '', note: '원문자를 다른 기호로 읽음' }
];
function flagsLeft() { return FLAGS.filter(f => !S.slotE[f.id]).length; }
function ocrHTML() {
  let h = passageHTML('E', { noFig: false }).replace(/<figure[\s\S]*?<\/figure>/, `<div class="figslot">${ic('image')}[그림] 자리 — 아래 잘라 낸 그림으로 붙음</div>`);
  FLAGS.forEach(f => {
    const v = S.slotE[f.id];
    const btn = v ? `<button class="flag fixed" data-act="flag" data-id="${f.id}" title="고친 곳">${esc(v)}</button>${esc(f.rest)}`
      : `<button class="flag" data-act="flag" data-id="${f.id}" aria-expanded="${S.flagOpen === f.id}">${esc(f.bad)}<span class="fl-tag">확인 필요</span></button>${esc(f.rest)}${S.flagOpen === f.id ? `<span class="pop" role="dialog" aria-label="읽은 글자 고치기"><span class="mute small">${esc(f.note)}</span><button class="btn sm" data-act="fix" data-id="${f.id}|${f.good}">‘${esc(f.good)}’로 고치기</button><button class="btn sm ghost" data-act="fix" data-id="${f.id}|${f.bad}">읽은 그대로 두기</button></span>` : ''}`;
    h = h.replace(f.find, f.id === 'f2' ? btn : btn);
  });
  return h;
}

/* ================= ② 출제 설정 ================= */
function planRows() {
  const rows = []; let n = 1;
  ['P', 'N', 'E'].forEach(p => {
    ['하', '중', '상'].forEach(d => { for (let i = 0; i < (+S.counts[p][d] || 0); i++) rows.push({ n: n++, p, d, type: PLAN_TYPES[p][d] + (i ? ' (같은 유형 추가)' : ''), form: FORM[p][d], src: '생성' }); });
    if (p === 'P' && S.mix) rows.push({ n: n++, p, d: '하', type: '화자 파악', form: '가장 적절한 것', src: '문제 은행(' + SHORT.s2 + ' 기출)' });
  });
  return rows;
}
function vPlan() {
  const tot = { 상: 0, 중: 0, 하: 0 }; ['P', 'N', 'E'].forEach(p => ['상', '중', '하'].forEach(d => tot[d] += +S.counts[p][d] || 0));
  const all = tot.상 + tot.중 + tot.하;
  const rows = S.planShown ? planRows() : [];
  view.innerHTML = `${steps()}<div class="ph"><h1>출제 설정</h1><p>학교와 학년을 고르고, 지문마다 난이도별 문항 수를 넣습니다. 학교별 출제 경향표가 유형과 발문 형식의 기준이 됩니다.</p></div>
    <section class="blk"><div class="frm">
      <div><label class="fl" for="selSchool">학교</label><select id="selSchool" data-bind="school">${Object.keys(SCHOOLS).map(k => `<option value="${k}" ${S.school === k ? 'selected' : ''}>${SCHOOLS[k]}</option>`).join('')}</select></div>
      <div><label class="fl" for="selGrade">학년</label><select id="selGrade" data-bind="grade">${['1', '2', '3'].map(g => `<option value="${g}" ${S.grade === g ? 'selected' : ''}>${g}학년</option>`).join('')}</select></div>
      <div class="hint">${ic('table')}<span>${SHORT[S.school]} 경향표: ${TREND[S.school].status === '확정' ? lbl('ok', '원장 확정', 'check') : lbl('warn', '초안 · 확정 전', 'alert')}</span></div>
    </div>
    <div class="tbl-wrap"><table class="tbl cnt rows-m"><thead><tr><th>지문</th><th class="num">상</th><th class="num">중</th><th class="num">하</th><th class="num">합계</th></tr></thead><tbody>
    ${['P', 'N', 'E'].map((p, i) => `<tr><td data-l="지문"><b>지문 ${i + 1}</b> ${esc(PASSAGES[p].title)}${p === 'E' && S.slotE.state !== 'confirmed' ? ' ' + lbl('warn', '캡처 확인 전', 'alert') : ''}</td>${['상', '중', '하'].map(d => `<td class="num" data-l="${d}"><input type="number" min="0" max="3" inputmode="numeric" aria-label="지문 ${i + 1} ${d} 문항 수" data-bind="cnt" data-p="${p}" data-d="${d}" value="${S.counts[p][d]}"></td>`).join('')}<td class="num" data-l="합계">${['상', '중', '하'].reduce((a, d) => a + (+S.counts[p][d] || 0), 0)}</td></tr>`).join('')}
    </tbody><tfoot><tr><td>합계</td><td class="num">${tot.상}</td><td class="num">${tot.중}</td><td class="num">${tot.하}</td><td class="num"><b>${all}</b></td></tr></tfoot></table></div>
    <label class="chk"><input type="checkbox" data-bind="mix" ${S.mix ? 'checked' : ''}> 문제 은행 기존 문항 섞기 <span class="mute">(같은 지문의 ${SHORT.s2} 기출 1문항)</span></label>
    <div class="row"><button class="btn pri" data-act="showPlan">${ic('table')}출제 계획 보기</button></div></section>
    ${S.planShown ? `<section class="blk" id="planBox"><div class="hd"><h2>출제 계획 <small>${SHORT[S.school]} ${S.grade}학년 · ${rows.length}문항</small></h2></div>
      <div class="tbl-wrap"><table class="tbl rows-m" id="planTbl"><thead><tr><th class="num">번호</th><th>지문</th><th>유형</th><th>난이도</th><th>발문 형식</th><th>출처</th></tr></thead><tbody>
      ${rows.map(r => `<tr><td class="num" data-l="번호">${r.n}</td><td data-l="지문">${esc(PASSAGES[r.p].title)}</td><td data-l="유형">${esc(r.type)}</td><td data-l="난이도"><span class="df df-${r.d}">${r.d}</span></td><td data-l="발문 형식">${esc(r.form)}</td><td data-l="출처">${r.src === '생성' ? '생성' : lbl('mute', r.src)}</td></tr>`).join('')}
      </tbody></table></div>
      <p class="note">${ic('alert')}정답 번호는 ①~⑤가 고르게 나오도록 배정하고, 결과 화면에서 실제 분포를 다시 셉니다.${all !== 8 ? ' 시안은 미리 준비한 8문항으로 결과를 보여 줍니다.' : ''}</p>
      <div class="row"><button class="btn pri" data-act="generate">${ic('refresh')}문항 만들고 검증하기</button></div></section>` : ''}`;
}

/* ================= ③ 결과와 검증 ================= */
function setItems() {
  const ids = ITEMS.map(q => q.id); if (S.mix) ids.splice(2, 0, 'B2');
  return ids.map(id => ALL[id]);
}
function activeItems() { return setItems().filter(q => S.st[q.id] !== 'out'); }
function numbering(list) { const m = {}; list.forEach((q, i) => { m[q.id] = i + 1; }); return m; }
function dist(list) { const d = [0, 0, 0, 0, 0, 0]; list.forEach(q => d[q.ans]++); return d; }
function vResult() {
  const all = setItems(), act = activeItems(), num = numbering(act), d = dist(act);
  const gen = all.filter(q => !q.id.startsWith('B')).length;
  const pass = all.filter(q => q.checks && Object.values(q.checks).every(v => v === 'ok')).length;
  const regen = all.filter(q => q.regen).length;
  const adopt = all.filter(q => S.st[q.id] === 'adopt').length, out = all.filter(q => S.st[q.id] === 'out').length;
  const maxD = Math.max(...d.slice(1)), minD = Math.min(...d.slice(1));
  const sum = `<section class="sum" id="sum">
    <dl><div data-k="gen"><dt>생성</dt><dd class="v">${gen}</dd><dd class="u">문항</dd></div>
    <div data-k="pass"><dt>자동 검사 통과</dt><dd class="v">${pass}</dd><dd class="u">/ ${gen}</dd></div>
    <div data-k="regen"><dt>다시 만든 문항</dt><dd class="v">${regen}</dd><dd class="u">문항</dd></div>
    <div data-k="adopt"><dt>채택</dt><dd class="v">${adopt}</dd><dd class="u">문항</dd></div>
    <div data-k="out"><dt>제외</dt><dd class="v">${out}</dd><dd class="u">문항</dd></div>
    <div data-k="total"><dt>시험지에 들어갈 문항</dt><dd class="v">${act.length}</dd><dd class="u">문항</dd></div></dl>
    <div class="dist" id="dist" aria-label="정답 번호 분포"><div class="dh">정답 번호 분포 ${maxD - minD >= 2 ? lbl('warn', NUM[d.indexOf(maxD)] + ' 쏠림', 'alert') : lbl('ok', '고르게', 'check')}</div>
    ${[1, 2, 3, 4, 5].map(i => `<div class="dr" data-n="${i}"><span class="dn">${NUM[i]}</span><span class="dbar"><i style="width:${act.length ? d[i] / Math.max(3, maxD) * 100 : 0}%"></i></span><span class="dc">${d[i]}</span></div>`).join('')}</div>
  </section>`;
  const groups = [];
  all.forEach(q => { const g = groups[groups.length - 1]; if (g && g.p === q.p) g.items.push(q); else groups.push({ p: q.p, items: [q] }); });
  const cards = groups.map(g => {
    const nums = g.items.filter(q => num[q.id]).map(q => num[q.id]);
    const rng = nums.length ? `[${nums[0]}${nums.length > 1 ? '~' + nums[nums.length - 1] : ''}]` : '[제외됨]';
    return `<div class="grp"><div class="gh"><span class="rng">${rng}</span> ${esc(PASSAGES[g.p].title)} <span class="mute">${esc(PASSAGES[g.p].genre)}</span>
      <button class="btn sm ghost show-m" data-act="psgOpen" data-id="${g.p}">${ic('eye')}지문 보기</button></div>
      ${S.psgOpen === g.p && isMobile() ? `<div class="psgm">${passageHTML(g.p)}</div>` : ''}
      ${g.items.map(q => card(q, num[q.id])).join('')}</div>`;
  }).join('');
  const panes = ['P', 'N', 'E'].map(p => `<div class="pp ${S.psgTab === p || (!S.psgTab && p === 'P') ? 'on' : ''}" data-pp="${p}">${passageHTML(p)}</div>`).join('');
  view.innerHTML = `${steps()}<div class="ph"><h1>결과와 검증</h1><p>문항마다 다른 AI가 정답을 모르는 상태로 풀어 본 결과와 선지별 근거를 함께 보여 줍니다. 원장이 채택·수정·제외를 고릅니다.</p></div>
    ${sum}
    <div class="pdfbar ${S.dirty ? 'dirty' : ''}" id="pdfbar">${S.dirty ? `${ic('alert')}<span>문항이 바뀌었습니다. 번호를 다시 매겼고 PDF에 반영하려면 다시 만드세요.</span>` : `<span class="mute">${S.pdf ? 'PDF가 최신 상태입니다.' : '검토를 마치면 PDF를 만듭니다.'}</span>`}
      <button class="btn ${S.dirty || !S.pdf ? 'pen' : ''}" data-act="rebuild" id="rebuildBtn">${ic('print')}${S.pdf ? 'PDF 다시 만들기' : 'PDF 만들기'}</button></div>
    ${act.length ? '' : empty('list', '시험지에 들어갈 문항이 없습니다. 제외한 문항을 되돌리거나 다시 만드세요.', 'restoreAll', '제외 모두 되돌리기')}
    <div class="res"><div class="cards">${cards}</div>
    <aside class="psgpane" aria-label="지문"><div class="tabs" role="tablist">${['P', 'N', 'E'].map((p, i) => `<button role="tab" data-act="psgTab" data-id="${p}" aria-selected="${(S.psgTab || 'P') === p}">지문 ${i + 1}</button>`).join('')}</div><div class="ppw">${panes}</div><p class="mute small">선지의 ‘근거’를 누르면 지문의 근거 문장이 붉은 펜으로 표시됩니다.</p></aside></div>`;
  if (S.hl) applyHL(S.hl.p, S.hl.s);
}
function chk(kind, ok, text, warnText) {
  return ok === 'ok' ? lbl('ok', text, 'check') : ok === 'warn' ? lbl('warn', warnText, 'alert') : lbl('bad', warnText, 'x');
}
function card(q, n) {
  const st = S.st[q.id], out = st === 'out', isBank = q.id.startsWith('B');
  if (out) {
    return `<article class="qc out" data-q="${q.id}"><div class="qh"><span class="qn">${ic('minus')}</span><span class="qs">${esc(S.edited[q.id] || q.stem)}</span></div>
      <div class="qline">${lbl('mute', '제외 · ' + S.reason[q.id], 'x')}<button class="btn sm ghost" data-act="restore" data-id="${q.id}">${ic('undo')}되돌리기</button></div></article>`;
  }
  const checks = isBank ? `<div class="checks">${lbl('mute', '문제 은행 · ' + SHORT.s2 + ' 기출', 'bank')}</div>` : `<div class="checks" aria-label="자동 검사 결과">
    ${q.solver === q.ans ? lbl('ok', `검증 AI 풀이 일치 ${NUM[q.solver]}`, 'check') : lbl('bad', `검증 AI 풀이 불일치 ${NUM[q.solver]}`, 'x')}
    ${chk('ground', q.checks.ground, '선지 근거 5/5', '해석 선지 확인 권장')}
    ${chk('out', q.checks.outside, '지문 밖 내용 없음', '지문 밖 내용')}
    ${chk('dup', q.checks.dup, '기출 중복 없음', '기출 유사')}
    ${q.regen ? lbl('warn', '1차 불합격 → 다시 만듦', 'history') : ''}</div>`;
  const evOpen = S.openEv[q.id];
  const chs = q.ch.map((c, i) => {
    const e = q.ev && q.ev[i]; const isAns = q.ans === i + 1;
    const vt = e ? { ok: '지문과 일치', no: '지문과 어긋남', none: '지문에 근거 없음', read: '해석 타당' }[e.v] : '';
    return `<li class="${isAns ? 'ans' : ''}"><span class="cn">${NUM[i + 1]}</span><span class="ct">${esc(c)}</span>
      ${e ? `<button class="evb" data-act="ev" data-id="${q.id}|${i}" aria-label="${NUM[i + 1]} 근거 보기" ${evOpen === i ? 'aria-expanded="true"' : ''}>${ic('quote')}<span class="bl">근거</span></button>` : ''}
      ${e && evOpen === i ? `<div class="evx"><span class="ev-${e.v}">${esc(vt)}</span> ${esc(e.w)}<q>${esc((findSent(q.p, e.k) || {}).text || '')}</q></div>` : ''}</li>`;
  }).join('');
  const hist = q.regen ? `<div class="hist"><button class="hbtn" data-act="hist" data-id="${q.id}" aria-expanded="${!!S.openHist[q.id]}">${ic('history')}다시 만든 이력 ${S.openHist[q.id] ? '접기' : '펼치기'}</button>
    ${S.openHist[q.id] ? `<ol class="tl" id="hist-${q.id}">
      <li class="bad"><b>1차 생성</b> 생성 AI 정답 ${NUM[q.regen.first.gen]} · <span class="lb lb-bad">${ic('x')}검증 AI 풀이 ${NUM[q.regen.first.solver]} 불일치</span><div class="old">1차 선지 ④ <s>${esc(q.regen.first.ch4)}</s></div><div>${esc(q.regen.why)}</div></li>
      <li class="bad"><b>불합격</b> 정답이 하나로 모이지 않아 선생님께 보내지 않음</li>
      <li><b>선지 수정 후 다시 만듦</b> ${esc(q.regen.fix)}</li>
      <li class="ok"><b>2차 검사</b> <span class="lb lb-ok">${ic('check')}검증 AI 풀이 ${NUM[q.solver]} 일치</span> 선지 근거 5/5 · 통과</li></ol>` : ''}</div>` : '';
  const warn = q.warn ? `<p class="wline">${ic('alert')}${esc(q.warn)}</p>` : '';
  const reasonPick = S.pickReason === q.id ? `<div class="reasons" role="group" aria-label="제외 사유"><span class="mute small">제외 사유를 고르세요</span>${REASONS.map(r => `<button class="btn sm" data-act="exclude" data-id="${q.id}|${r}">${r}</button>`).join('')}<button class="btn sm ghost" data-act="cancelEx" data-id="${q.id}">취소</button></div>` : '';
  const editing = S.editing === q.id ? `<div class="editbox"><label class="fl" for="ed-${q.id}">발문 수정</label><textarea id="ed-${q.id}" rows="2">${esc(S.edited[q.id] || q.stem)}</textarea><div class="row"><button class="btn pri sm" data-act="saveEdit" data-id="${q.id}">저장</button><button class="btn sm ghost" data-act="cancelEdit" data-id="${q.id}">취소</button></div></div>` : '';
  return `<article class="qc ${st === 'adopt' ? 'adopted' : ''}" data-q="${q.id}">
    <div class="qh"><span class="qn" data-num>${n}.</span><span class="qs">${esc(S.edited[q.id] || q.stem)} <span class="pts">[${q.pts}점]</span></span></div>
    <div class="meta"><span class="df df-${q.diff}">${q.diff}</span> ${esc(q.type)} ${S.edited[q.id] ? lbl('mute', '수정함', 'pen') : ''} ${st === 'adopt' ? lbl('ok', '채택', 'check') : ''}</div>
    ${checks}${warn}
    <ol class="chs">${chs}</ol>
    <div class="ansx"><span class="pen-a">정답 ${NUM[q.ans]}</span> <span class="xp">${esc(q.exp)}</span></div>
    ${hist}${editing}
    <div class="acts">${actBtn('adopt', q.id, 'check', st === 'adopt' ? '채택 취소' : '채택', st === 'adopt' ? 'on' : '')}${actBtn('edit', q.id, 'pen', '수정')}${actBtn('askEx', q.id, 'x', '제외')}</div>
    ${reasonPick}</article>`;
}
function applyHL(p, sid) {
  document.querySelectorAll('.psgpane .s.hl').forEach(e => e.classList.remove('hl'));
  const el = document.querySelector(`.psgpane .pp[data-pp="${p}"] .s[data-s="${sid}"]`);
  if (el) { el.classList.add('hl'); }
}

/* ================= ④ PDF 미리보기 ================= */
function buildPdf(from) {
  if (from === 'bank') {
    const refs = BANK.filter(b => S.bankSel.has(b.ref)).map(b => ALL[b.ref]);
    const order = ['P', 'N', 'E']; refs.sort((a, b) => order.indexOf(a.p) - order.indexOf(b.p));
    S.pdf = { from: 'bank', items: refs.map(q => ({ q, stem: q.stem })), title: '문제 은행 묶음', at: now() };
  } else {
    S.pdf = { from: 'set', items: activeItems().map(q => ({ q, stem: S.edited[q.id] || q.stem })), title: '2학기 기말 대비 변형 문제', at: now() };
    S.dirty = false;
  }
}
function now() { const d = new Date(); return `12-02 ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; }
function pdfBlocks(items) {
  const blocks = []; let i = 0;
  while (i < items.length) {
    const p = items[i].q.p; let j = i; while (j < items.length && items[j].q.p === p) j++;
    const a = i + 1, b = j;
    blocks.push(`<div class="pb set"><div class="sh">[${a}${b > a ? '~' + b : ''}] ${esc(PASSAGES[p].set)}</div><div class="pbox">${passageHTML(p)}</div></div>`);
    for (let k = i; k < j; k++) {
      const it = items[k];
      blocks.push(`<div class="pb q"><div class="qq"><b>${k + 1}.</b> ${esc(it.stem)} <span class="pts">[${it.q.pts}점]</span></div><ol class="pch">${it.q.ch.map((c, ci) => `<li><span>${NUM[ci + 1]}</span>${esc(c)}</li>`).join('')}</ol></div>`);
    }
    i = j;
  }
  return blocks;
}
function headHTML(first, page, total) {
  const sch = S.pdf.from === 'bank' ? '학교 혼합' : SCHOOLS[S.school];
  if (!first) return `<div class="phd small"><span>먹줄 국어 · ${esc(S.pdf.title)}</span><span>${page} / ${total}</span></div>`;
  return `<div class="phd"><div class="pl"><span class="mark" aria-hidden="true"><i></i></span><b>먹줄 국어</b></div>
    <div class="pt"><div class="t1">2026학년도 ${esc(S.pdf.title)}</div><div class="t2">${esc(sch)} ${S.pdf.from === 'bank' ? '' : S.grade + '학년 '}· 국어 · ${S.pdf.items.length}문항</div></div>
    <div class="pn"><span>이름</span><i></i><span class="pg">${page} / ${total}</span></div></div>`;
}
function vPdf() {
  if (!S.pdf) { view.innerHTML = `${steps()}<div class="ph"><h1>PDF 미리보기</h1></div>${empty('print', '아직 만든 PDF가 없습니다. 결과 화면에서 문항을 확인한 뒤 PDF를 만드세요.', 'makePdf', 'PDF 만들기')}`; return; }
  const items = S.pdf.items;
  const ansHTML = `<div class="pb"><div class="ah">정답과 해설</div><table class="atbl"><tr>${items.map((_, i) => `<th>${i + 1}</th>`).join('')}</tr><tr>${items.map(it => `<td>${NUM[it.q.ans]}</td>`).join('')}</tr></table></div>` +
    items.map((it, i) => `<div class="pb ex"><b>${i + 1}. 정답 ${NUM[it.q.ans]}</b> ${esc(it.q.exp)}</div>`).join('');
  const bar = `${steps()}<div class="ph row-sb"><div><h1>PDF 미리보기</h1><p>${S.pdf.from === 'bank' ? '문제 은행에서 고른 문항을 묶었습니다.' : '지문과 문제가 먼저, 다음 장에 정답과 해설이 나옵니다.'} <span class="mute">만든 시각 ${S.pdf.at}</span></p></div>
    <div class="row"><button class="btn" data-act="print">${ic('print')}인쇄</button><button class="btn" data-act="dlPdf">${ic('down')}PDF 내려받기</button></div></div>
    ${S.dirty && S.pdf.from === 'set' ? `<div class="pdfbar dirty">${ic('alert')}<span>결과 화면에서 문항이 바뀌었습니다. 이 PDF는 이전 상태입니다.</span><button class="btn pen" data-act="rebuild">${ic('print')}PDF 다시 만들기</button></div>` : ''}`;
  if (isMobile()) {
    view.innerHTML = bar + `<div class="sheets mono" id="sheets"><div class="sheet flow">${headHTML(true, 1, 2)}<div class="col">${pdfBlocks(items).join('')}</div></div><div class="sheet flow">${headHTML(false, 2, 2)}<div class="col">${ansHTML}</div></div></div>`;
    return;
  }
  // 2단 편집: 블록 높이를 재어 단과 쪽을 나눈다
  view.innerHTML = bar + '<div class="sheets" id="sheets"></div>';
  const m = $('#measure'); m.className = 'measure sheetm';
  const colH1 = 1123 - 56 - 48 - 118, colH = 1123 - 56 - 48 - 44;
  function paginate(blocks, notFirst) {
    const pages = [[[]]]; let used = 0, first = !notFirst;
    blocks.forEach(b => {
      m.innerHTML = `<div class="col">${b}</div>`; const h = m.firstChild.offsetHeight + 4;
      const cap = first ? colH1 : colH;
      if (used + h > cap && pages[pages.length - 1][pages[pages.length - 1].length - 1].length) {
        if (pages[pages.length - 1].length === 1) pages[pages.length - 1].push([]); else { pages.push([[]]); first = false; }
        used = 0;
      }
      const pg = pages[pages.length - 1]; pg[pg.length - 1].push(b); used += h;
    });
    return pages;
  }
  const q = paginate(pdfBlocks(items));
  const tmp = document.createElement('div'); tmp.innerHTML = ansHTML;
  const a = paginate([...tmp.children].map(x => x.outerHTML), true);
  m.innerHTML = '';
  const total = q.length + a.length;
  const html = q.map((pg, i) => `<div class="sheet ${i === 0 ? 'p1' : ''}" data-page="${i + 1}">${headHTML(i === 0, i + 1, total)}<div class="cols"><div class="col">${(pg[0] || []).join('')}</div><div class="col">${(pg[1] || []).join('')}</div></div></div>`).join('') +
    a.map((pg, i) => `<div class="sheet ans" data-page="${q.length + i + 1}">${headHTML(false, q.length + i + 1, total)}<div class="cols"><div class="col">${(pg[0] || []).join('')}</div><div class="col">${(pg[1] || []).join('')}</div></div></div>`).join('');
  $('#sheets').innerHTML = html;
}

/* ================= 문제 은행 ================= */
function bankRows() {
  const f = S.bankF;
  return BANK.filter(b => { const q = ALL[b.ref]; return (!f.school || b.school === f.school) && (!f.grade || b.grade === f.grade) && (!f.diff || q.diff === f.diff) && (!f.type || q.type === f.type) && (!f.src || b.src === f.src); });
}
function vBank() {
  const rows = bankRows(); const types = [...new Set(BANK.map(b => ALL[b.ref].type))];
  const sel = (k, label, opts) => `<div><label class="fl" for="bf-${k}">${label}</label><select id="bf-${k}" data-bind="bf" data-k="${k}"><option value="">전체</option>${opts.map(o => `<option value="${o[0]}" ${S.bankF[k] === o[0] ? 'selected' : ''}>${o[1]}</option>`).join('')}</select></div>`;
  const ed = S.bankEdit ? bankEditor() : '';
  view.innerHTML = `<div class="ph"><h1>문제 은행</h1><p>기출 문항과 만든 문항을 함께 쌓아 둡니다. 6명이 같이 보고 고치며, 다른 사람이 고치는 중인 문항은 표시됩니다.</p></div>
    <section class="blk"><details class="fdet" ${isMobile() && !S.bankFOpen ? '' : 'open'}><summary>${ic('search')}검색 조건 <span class="mute small">학교·학년·난이도·유형·출처${Object.values(S.bankF).filter(Boolean).length ? ' · ' + Object.values(S.bankF).filter(Boolean).length + '개 적용' : ''}</span></summary><div class="frm f5">${sel('school', '학교', Object.keys(SCHOOLS).map(k => [k, SHORT[k]]))}${sel('grade', '학년', [['1', '1학년'], ['2', '2학년'], ['3', '3학년']])}${sel('diff', '난이도', [['상', '상'], ['중', '중'], ['하', '하']])}${sel('type', '유형', types.map(t => [t, t]))}${sel('src', '출처', [['기출', '기출'], ['생성', '생성']])}</div></details></section>
    <div class="selbar"><span><b id="selN">${S.bankSel.size}</b>문항 선택 · 조건에 맞는 문항 ${rows.length}개</span><button class="btn pri" data-act="bundle" id="bundleBtn" ${S.bankSel.size ? '' : 'disabled'}>${ic('print')}선택 문항 PDF로 묶기</button></div>
    ${ed}
    ${rows.length ? `<div class="tbl-wrap"><table class="tbl bank rows-m" id="bankTbl"><thead><tr><th class="ck"><span class="sr">선택</span></th><th>발문 · 지문</th><th>학교·학년</th><th>난이도</th><th>유형</th><th>출처</th><th class="num">정답</th><th>수정</th></tr></thead><tbody>
      ${rows.map(b => { const q = ALL[b.ref]; return `<tr data-b="${b.ref}" class="${S.bankSel.has(b.ref) ? 'sel' : ''}"><td class="ck" data-l="선택"><label class="cbx"><input type="checkbox" data-bind="bsel" data-id="${b.ref}" ${S.bankSel.has(b.ref) ? 'checked' : ''} aria-label="${esc(q.stem)} 선택"></label></td>
        <td data-l="발문" class="stem">${esc(S.edited['bank-' + b.ref] || q.stem)}<span class="sub2">${esc(PASSAGES[q.p].title)}</span>${b.lock ? `<div>${lbl('lock', b.lock, 'lock')}</div>` : ''}</td><td data-l="학교·학년">${SHORT[b.school]} ${b.grade}학년</td><td data-l="난이도"><span class="df df-${q.diff}">${q.diff}</span></td><td data-l="유형">${esc(q.type)}</td>
        <td data-l="출처">${b.src === '기출' ? lbl('src', '기출', 'stamp') : lbl('gen', '생성', 'edit')} <span class="mute small">${esc(b.from)}</span></td><td class="num" data-l="정답">${NUM[q.ans]}</td>
        <td data-l="수정">${actBtn('bankEdit', b.ref, b.lock ? 'lock' : 'pen', b.lock ? '고치는 중 · 보기' : '수정', 'sm')}</td></tr>`; }).join('')}
      </tbody></table></div>` : empty('search', '조건에 맞는 문항이 없습니다.', 'resetBank', '필터 초기화')}`;
}
function bankEditor() {
  const b = BANK.find(x => x.ref === S.bankEdit), q = ALL[b.ref];
  return `<section class="blk drawer" id="bankEditor"><div class="hd"><h2>${b.lock ? '문항 보기 (읽기 전용)' : '문항 수정'}</h2><button class="btn sm ghost" data-act="closeBankEdit">${ic('x')}닫기</button></div>
    ${b.lock ? `<p class="note lockn">${ic('lock')}${esc(b.lock)}입니다. 저장이 끝나면 수정할 수 있습니다. 서로 덮어쓰지 않도록 지금은 읽기 전용으로 엽니다.</p>` : ''}
    <label class="fl" for="beStem">발문</label><textarea id="beStem" rows="2" ${b.lock ? 'readonly' : ''}>${esc(S.edited['bank-' + b.ref] || q.stem)}</textarea>
    <ol class="chs plain">${q.ch.map((c, i) => `<li class="${q.ans === i + 1 ? 'ans' : ''}"><span class="cn">${NUM[i + 1]}</span><span class="ct">${esc(c)}</span></li>`).join('')}</ol>
    <div class="row"><button class="btn pri" data-act="bankSave" ${b.lock ? 'disabled' : ''}>${ic('check')}저장</button><span class="mute small">저장하면 수정 이력에 김○○ 원장 이름과 시각이 남습니다.</span></div></section>`;
}

/* ================= 수업 자료 ================= */
function vLesson() {
  const p = S.lessonP || (isMobile() ? null : 'P');
  const pick = `<section class="blk list-first"><h2>지문 고르기</h2><ul class="plist">${['P', 'N', 'E'].map(k => `<li><button class="${p === k ? 'on' : ''}" data-act="lesson" data-id="${k}" ${p === k ? 'aria-current="true"' : ''}><b>${esc(PASSAGES[k].title)}</b><span class="mute">${esc(PASSAGES[k].genre)}</span>${ic('chev')}</button></li>`).join('')}</ul></section>`;
  if (!p) { view.innerHTML = `<div class="ph"><h1>수업 자료</h1><p>지문을 고르면 교사용 분석 자료와 학생용 학습지를 나란히 보여 줍니다.</p></div>${pick}`; return; }
  const L = LESSON[p], P = PASSAGES[p];
  view.innerHTML = `<div class="ph row-sb"><div><h1>수업 자료</h1><p>지문을 고르면 교사용 분석 자료와 학생용 학습지를 나란히 보여 줍니다.</p></div>
    <div class="row"><button class="btn" data-act="dlLesson" data-id="PDF">${ic('down')}PDF 내려받기</button><button class="btn" data-act="dlLesson" data-id="워드">${ic('file')}워드 내려받기</button></div></div>
    <div class="lesson">${pick}
    <div class="lsheets" id="lessonView">
      <div class="lsheet"><div class="lt"><span>교사용</span><b>${esc(P.title)}</b> <span class="mute">${esc(P.genre)}</span></div>
        <h4>지문 분석</h4><ol>${L.analysis.map(a => `<li>${esc(a)}</li>`).join('')}</ol>
        <h4>설명 포인트</h4><ul>${L.points.map(a => `<li>${esc(a)}</li>`).join('')}</ul>
        <h4>발문 예시</h4><ol class="ask">${L.asks.map(a => `<li>${esc(a)}</li>`).join('')}</ol></div>
      <div class="lsheet stu"><div class="lt"><span>학생용</span><b>${esc(P.title)}</b> <span class="mute">학습지</span><span class="nm">이름 <i></i></span></div>
        <h4>빈칸 채우기</h4><ol>${L.blanks.map(b => `<li>${esc(b[0])}<span class="blank" aria-label="빈칸">${'　'.repeat(Math.max(2, b[1].length))}</span>${esc(b[2])}</li>`).join('')}</ol>
        <h4>생각해 보기</h4><ol>${L.sq.map(a => `<li>${esc(a)}<div class="lines"><i></i><i></i></div></li>`).join('')}</ol>
        <p class="mute small">빈칸 정답은 교사용 PDF 끝에 붙습니다.</p></div>
    </div></div>`;
}

/* ================= 출제 경향표 ================= */
function vTrend() {
  const k = S.trend, T = TREND[k];
  const stIdx = T.status === '확정' ? 2 : T.status === '확인 중' ? 1 : 0;
  const ed = (sec, i, val) => S.trendEdit === `${sec}|${i}` ? `<span class="ined"><input id="trIn" value="${esc(val)}" aria-label="항목 수정"><button class="btn sm pri" data-act="trSave" data-id="${sec}|${i}">저장</button></span>` : `<span>${esc(val)}</span><button class="icb" data-act="trEdit" data-id="${sec}|${i}" aria-label="항목 수정" title="항목 수정" data-tip="항목 수정">${ic('pen')}</button>`;
  view.innerHTML = `<div class="ph"><h1>출제 경향표</h1><p>학교별 기출 시험지에서 초안을 뽑고 원장이 고쳐 확정합니다. 확정된 표가 문항 생성 지시와 검증 기준이 됩니다.</p></div>
    <div class="tabs big" role="tablist">${Object.keys(SCHOOLS).map(s => `<button role="tab" data-act="trend" data-id="${s}" aria-selected="${k === s}">${SHORT[s]} ${TREND[s].status === '확정' ? lbl('ok', '확정', 'check') : lbl('warn', '초안', 'alert')}</button>`).join('')}</div>
    <section class="blk"><ol class="flow" id="trFlow">${[`기출 ${T.exams}회분에서 뽑은 초안`, '원장 확인 중', '원장 확정'].map((s, i) => `<li class="${i < stIdx ? 'done' : i === stIdx ? 'cur' : ''}">${i <= stIdx ? ic('check') : ''}${s}</li>`).join('')}</ol>
      <div class="row">${T.status === '확정' ? `<span class="mute small">확정 12-01 · 김○○ 원장</span>` : `<button class="btn pri" data-act="trConfirm">${ic('stamp')}원장 확정</button><span class="mute small">항목을 고친 뒤 확정하면 다음 출제부터 적용됩니다.</span>`}</div></section>
    <div class="tgrid">
      <section class="blk"><h2>유형 분포 <small>기출 ${T.exams}회분</small></h2>${T.types.map((t, i) => `<div class="hb"><span class="hl">${esc(t[0])}</span><span class="hbar"><i style="width:${t[1] * 2.4}%"></i></span><span class="hv">${t[1]}%</span></div>`).join('')}</section>
      <section class="blk"><h2>자주 쓰는 발문 표현</h2><ul class="elist" id="phr">${T.phrases.map((p, i) => `<li><span class="cnt">${p[1]}회</span>${ed('phrases', i, p[0])}</li>`).join('')}</ul></section>
      <section class="blk"><h2>선지 길이와 형식</h2><table class="kv">${T.form.map((f, i) => `<tr><th>${esc(f[0])}</th><td>${ed('form', i, f[1])}</td></tr>`).join('')}</table></section>
      <section class="blk"><h2>난이도 특징</h2><ul class="elist">${T.level.map((l, i) => `<li>${ed('level', i, l)}</li>`).join('')}</ul></section>
    </div>`;
}

/* ================= 품질 현황 ================= */
function vQuality() {
  const cur = {}; REASONS.forEach(r => { cur[r] = 0; }); Object.keys(S.reason).forEach(id => { if (S.st[id] === 'out') cur[S.reason[id]]++; });
  const rs = REASONS.map(r => [r, PAST_REASONS[r] + cur[r], cur[r]]); const rmax = Math.max(...rs.map(r => r[1]));
  const tot = SAMPLES.reduce((a, s) => [a[0] + s[2], a[1] + s[3], a[2] + s[4], a[3] + s[5]], [0, 0, 0, 0]);
  const W = 560, H = 200;
  const pts = WEEKS.map((w, i) => [40 + i * (W - 60) / (WEEKS.length - 1), H - 30 - (w[1] - 50) / 50 * (H - 50)]);
  view.innerHTML = `<div class="ph"><h1>품질 현황</h1><p>원장이 직접 풀어 본 결과를 숫자로 봅니다. 쌓인 제외 사유로 경향표와 지시문을 고친 뒤, 같은 표본 지문으로 채택률을 다시 잽니다.</p></div>
    <div class="qgrid">
      <section class="blk"><h2>주차별 채택률 <small>목표 80%</small></h2>
        <svg class="line" viewBox="0 0 ${W} ${H}" role="img" aria-label="주차별 채택률 61%에서 82%로 상승">
          ${[60, 70, 80, 90].map(v => { const y = H - 30 - (v - 50) / 50 * (H - 50); return `<line x1="34" x2="${W - 10}" y1="${y}" y2="${y}" class="${v === 80 ? 'goal' : 'grid'}"/><text x="28" y="${y + 4}" text-anchor="end">${v}%</text>`; }).join('')}
          <polyline points="${pts.map(p => p.join(',')).join(' ')}" class="pl"/>
          ${pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="3.5"/><text x="${p[0]}" y="${H - 10}" text-anchor="middle">${WEEKS[i][0]}</text>${i === pts.length - 1 || i === 0 ? `<text x="${p[0]}" y="${p[1] - 10}" text-anchor="middle" class="vl">${WEEKS[i][1]}%</text>` : ''}`).join('')}
        </svg></section>
      <section class="blk"><h2>제외 사유 분포 <small>누적${Object.values(cur).some(v => v) ? ' · 이번 세트 반영' : ''}</small></h2><div id="reasonDist">
        ${rs.map(r => `<div class="hb" data-r="${esc(r[0])}"><span class="hl">${esc(r[0])}</span><span class="hbar"><i style="width:${r[1] / rmax * 100}%"></i></span><span class="hv">${r[1]}${r[2] ? `<em> (+${r[2]})</em>` : ''}</span></div>`).join('')}</div></section>
      <section class="blk"><h2>다시 만든 비율</h2><div class="cols8">${WEEKS.map(w => `<div class="c8"><span class="b" style="height:${w[2] * 4}px"></span><span class="v">${w[2]}%</span><span class="w">${w[0]}</span></div>`).join('')}</div>
        <p class="mute small">검증 AI와 정답이 갈려 다시 만든 문항의 비율입니다.</p></section>
    </div>
    <section class="blk"><h2>표본 지문 10개 측정 결과 <small>예시 수치 · 완료 기준: 정답 오류 0건, 채택률 80% 이상</small></h2>
      <div class="tbl-wrap"><table class="tbl rows-m" id="sampleTbl"><thead><tr><th>표본</th><th>영역</th><th class="num">문항</th><th class="num">다시 만든 문항</th><th class="num">정답 오류</th><th class="num">채택</th><th class="num">채택률</th></tr></thead><tbody>
      ${SAMPLES.map(s => { const r = Math.round(s[5] / s[2] * 100); return `<tr><td data-l="표본">${s[0]}</td><td data-l="영역">${s[1]}</td><td class="num" data-l="문항">${s[2]}</td><td class="num" data-l="다시 만든 문항">${s[3]}</td><td class="num" data-l="정답 오류">${s[4]}</td><td class="num" data-l="채택">${s[5]}</td><td class="num" data-l="채택률">${r}%${r < 80 ? ' ' + lbl('warn', '목표 미달', 'alert') : ''}</td></tr>`; }).join('')}
      </tbody><tfoot><tr><td>합계</td><td></td><td class="num">${tot[0]}</td><td class="num">${tot[1]}</td><td class="num">${tot[2]}</td><td class="num">${tot[3]}</td><td class="num"><b>${Math.round(tot[3] / tot[0] * 100)}%</b></td></tr></tfoot></table></div></section>`;
}

/* ================= 시연 안내 ================= */
const GUIDE = [
  ['캡처 붙여넣기와 글자 확인', 'input', 'g1'], ['출제 계획', 'plan', 'g2'], ['결과에서 다른 AI 풀이와 선지 근거', 'result', 'g3'], ['다시 만든 문항 이력', 'result', 'g4'], ['제외와 사유, 번호 다시 매기기', 'result', 'g5'],
  ['PDF 미리보기', 'pdf', 'g6'], ['문제 은행에서 묶기', 'bank', 'g7'], ['수업 자료', 'lesson', 'g8'], ['출제 경향표와 품질 현황', 'trend', 'g9']
];
function renderGuide() {
  const g = $('#guide'); g.classList.toggle('min', S.guideMin); document.body.classList.toggle('gmin', S.guideMin);
  g.innerHTML = `<button class="gt" data-act="guide" aria-expanded="${!S.guideMin}">${ic('list')}<span>시연 안내 9단계</span>${ic('chev', S.guideMin ? 'up' : 'dn')}</button>
    ${S.guideMin ? '' : `<ol>${GUIDE.map((s, i) => `<li><button data-act="gstep" data-id="${i}">${i + 1}. ${s[0]}</button></li>`).join('')}</ol><p class="small mute">누르면 해당 화면으로 이동합니다.</p>`}`;
}
function gstep(i) {
  const s = GUIDE[i];
  if (i === 3) { S.openHist.E2 = true; }
  if (i === 2 && !S.openEv.P1 && S.openEv.P1 !== 0) { S.openEv.P1 = 1; S.hl = { p: 'P', s: findSent('P', ITEMS[0].ev[1].k).id }; }
  if (isMobile()) { S.guideMin = true; renderGuide(); }
  if (route() === s[1]) render(); else location.hash = s[1];
  setTimeout(() => {
    const t = i === 3 ? '[data-q="E2"]' : i === 2 ? '[data-q="P1"]' : i === 4 ? '#sum' : i === 0 ? (S.slotE.state === 'empty' ? '#pasteZone' : '#compare') : null;
    if (t && document.querySelector(t)) document.querySelector(t).scrollIntoView({ block: 'start' }); else window.scrollTo(0, 0);
  }, 30);
}

/* ================= 렌더 ================= */
function render() {
  renderNav(); renderGuide();
  const r = route();
  ({ input: vInput, plan: vPlan, result: vResult, pdf: vPdf, bank: vBank, lesson: vLesson, trend: vTrend, quality: vQuality })[r]();
  document.body.dataset.route = r;
}
window.addEventListener('hashchange', () => {
  const r = route();
  if (r === 'result' && !S.generated) { busySeq([['출제 계획대로 문항 만드는 중...', 300], ['검증 AI가 정답을 모르는 상태로 푸는 중...', 300]], () => { S.generated = true; render(); window.scrollTo(0, 0); }); return; }
  if (r === 'pdf' && !S.pdf) { busy('PDF 만드는 중...', 400, () => { buildPdf('set'); render(); window.scrollTo(0, 0); }); return; }
  render(); window.scrollTo(0, 0);
});
window.addEventListener('resize', () => { const r = route(); if (r === 'pdf' || r === 'result' || r === 'lesson') render(); });

/* ================= 캡처 붙여넣기 ================= */
document.addEventListener('paste', e => {
  if (route() !== 'input') return;
  const cd = e.clipboardData; if (!cd) return;
  let file = null;
  if (cd.files && cd.files.length) file = [...cd.files].find(f => f.type.startsWith('image/'));
  if (!file && cd.items) for (const it of cd.items) if (it.kind === 'file' && it.type.startsWith('image/')) { file = it.getAsFile(); break; }
  if (file) {
    e.preventDefault();
    const url = URL.createObjectURL(file);
    busySeq([['캡처 불러오는 중...', 250], ['지문 읽는 중...', 300]], () => { S.slotE = { state: 'review', src: 'paste', url }; render(); toast('캡처를 읽었습니다. 확인 필요 2곳을 고쳐 주세요'); document.querySelector('#compare').scrollIntoView({ block: 'start' }); });
  }
});

/* ================= 이벤트 ================= */
document.addEventListener('click', e => {
  const a = e.target.closest('[data-act]'); if (!a) return;
  const act = a.dataset.act, id = a.dataset.id;
  const H = {
    guide: () => { S.guideMin = !S.guideMin; renderGuide(); },
    gstep: () => gstep(+id),
    useExample: () => busySeq([['예시 캡처 불러오는 중...', 250], ['지문 읽는 중...', 300]], () => { S.slotE = { state: 'review', src: 'example', url: CAP.url }; render(); toast('예시 캡처를 읽었습니다. 확인 필요 2곳을 고쳐 주세요'); document.querySelector('#compare').scrollIntoView({ block: 'start' }); }),
    flag: () => { if (S.slotE[id]) return; S.flagOpen = S.flagOpen === id ? null : id; vInput(); },
    fix: () => { const [f, v] = id.split('|'); S.slotE[f] = v; S.flagOpen = null; vInput(); document.querySelector('#compare').scrollIntoView({ block: 'start' }); toast('읽은 글자를 고쳤습니다'); },
    confirmE: () => busy('지문 확정 중...', 400, () => { S.slotE.state = 'confirmed'; render(); toast('지문 3을 확정했습니다'); }),
    addText: () => { const t = $('#txtIn').value.trim(); if (!t) { toast('붙여 넣을 지문 글자가 없습니다'); $('#txtIn').focus(); return; } busy('지문 나누는 중...', 350, () => { S.extra.push({ title: t.slice(0, 14) + (t.length > 14 ? '…' : ''), text: t }); render(); toast('지문을 추가했습니다'); }); },
    showPlan: () => busy('출제 계획 세우는 중...', 450, () => { S.planShown = true; render(); toast('출제 계획을 세웠습니다'); $('#planBox').scrollIntoView({ block: 'start' }); }),
    generate: () => busySeq([['출제 계획대로 문항 만드는 중...', 300], ['검증 AI가 정답을 모르는 상태로 푸는 중...', 300]], () => { S.generated = true; location.hash = 'result'; toast('8문항을 만들고 검증했습니다'); }),
    psgTab: () => { S.psgTab = id; document.querySelectorAll('.psgpane [role=tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.id === id)); document.querySelectorAll('.pp').forEach(p => p.classList.toggle('on', p.dataset.pp === id)); },
    psgOpen: () => { S.psgOpen = S.psgOpen === id ? null : id; vResult(); },
    ev: () => { const [qid, i] = id.split('|'); const q = ALL[qid]; S.openEv[qid] = S.openEv[qid] === +i ? null : +i; const s = findSent(q.p, q.ev[+i].k); S.hl = S.openEv[qid] === null ? null : { p: q.p, s: s.id }; S.psgTab = q.p; vResult(); },
    hist: () => { S.openHist[id] = !S.openHist[id]; vResult(); },
    adopt: () => busy('채택 반영 중...', 300, () => { S.st[id] = S.st[id] === 'adopt' ? undefined : 'adopt'; vResult(); toast(S.st[id] ? '채택했습니다' : '채택을 취소했습니다'); }),
    edit: () => { S.editing = id; vResult(); const t = document.getElementById('ed-' + id); t && t.focus(); },
    saveEdit: () => { const v = document.getElementById('ed-' + id).value.trim(); busy('수정 저장 중...', 350, () => { if (v) S.edited[id] = v; S.editing = null; S.dirty = !!S.pdf; vResult(); toast('발문을 수정했습니다'); }); },
    cancelEdit: () => { S.editing = null; vResult(); },
    askEx: () => { S.pickReason = S.pickReason === id ? null : id; vResult(); },
    cancelEx: () => { S.pickReason = null; vResult(); },
    exclude: () => { const [qid, r] = id.split('|'); busy('번호 다시 매기는 중...', 450, () => { S.st[qid] = 'out'; S.reason[qid] = r; S.pickReason = null; S.dirty = true; vResult(); toast(`제외했습니다 · ${r} · 번호를 다시 매겼습니다`); }); },
    restore: () => busy('번호 다시 매기는 중...', 400, () => { delete S.st[id]; delete S.reason[id]; S.dirty = true; vResult(); toast('되돌렸습니다'); }),
    restoreAll: () => busy('번호 다시 매기는 중...', 400, () => { S.st = {}; S.reason = {}; S.dirty = true; vResult(); toast('제외를 모두 되돌렸습니다'); }),
    rebuild: () => busy('PDF 다시 만드는 중...', 500, () => { buildPdf('set'); location.hash === '#pdf' ? render() : (location.hash = 'pdf'); toast(`PDF를 다시 만들었습니다 · ${S.pdf.items.length}문항`); }),
    makePdf: () => busy('PDF 만드는 중...', 450, () => { buildPdf('set'); render(); toast('PDF를 만들었습니다'); }),
    print: () => busy('인쇄 준비 중...', 350, () => toast('시안에서는 인쇄 창을 열지 않습니다')),
    dlPdf: () => busy('PDF 파일 만드는 중...', 400, () => toast('시안에서는 파일을 만들지 않습니다')),
    bundle: () => busy('문항 묶는 중...', 500, () => { buildPdf('bank'); location.hash === '#pdf' ? render() : (location.hash = 'pdf'); toast(`${S.pdf.items.length}문항을 PDF로 묶었습니다`); }),
    bankEdit: () => { S.bankEdit = id; vBank(); $('#bankEditor').scrollIntoView({ block: 'start' }); },
    closeBankEdit: () => { S.bankEdit = null; vBank(); },
    bankSave: () => { const v = $('#beStem').value.trim(); busy('저장 중...', 400, () => { S.edited['bank-' + S.bankEdit] = v; S.bankEdit = null; vBank(); toast('저장했습니다 · 수정 이력 12-02 김○○ 원장'); }); },
    resetBank: () => { S.bankF = { school: '', grade: '', diff: '', type: '', src: '' }; vBank(); },
    lesson: () => busy('수업 자료 만드는 중...', 400, () => { S.lessonP = id; vLesson(); if (isMobile()) $('#lessonView').scrollIntoView({ block: 'start' }); }),
    dlLesson: () => busy(id + ' 파일 만드는 중...', 400, () => toast('시안에서는 ' + id + ' 파일을 만들지 않습니다')),
    trend: () => { S.trend = id; S.trendEdit = null; vTrend(); },
    trEdit: () => { S.trendEdit = id; vTrend(); const i = $('#trIn'); i && i.focus(); },
    trSave: () => { const [sec, i] = id.split('|'); const v = $('#trIn').value.trim(); busy('경향표 저장 중...', 350, () => { const T = TREND[S.trend]; if (v) { if (sec === 'phrases') T.phrases[i][0] = v; else if (sec === 'form') T.form[i][1] = v; else T.level[i] = v; } if (T.status === '초안') T.status = '확인 중'; S.trendEdit = null; vTrend(); toast('항목을 고쳤습니다'); }); },
    trConfirm: () => busy('경향표 확정 중...', 450, () => { TREND[S.trend].status = '확정'; vTrend(); toast(SHORT[S.trend] + ' 경향표를 확정했습니다'); })
  };
  if (H[act]) { e.preventDefault(); H[act](); }
});
document.addEventListener('change', e => {
  const t = e.target, b = t.dataset.bind; if (!b) return;
  if (b === 'school') { S.school = t.value; vPlan(); }
  else if (b === 'grade') { S.grade = t.value; vPlan(); }
  else if (b === 'cnt') { S.counts[t.dataset.p][t.dataset.d] = Math.max(0, Math.min(3, +t.value || 0)); vPlan(); }
  else if (b === 'mix') { S.mix = t.checked; S.st = Object.fromEntries(Object.entries(S.st)); if (S.pdf) S.dirty = true; vPlan(); }
  else if (b === 'bf') { S.bankF[t.dataset.k] = t.value; S.bankFOpen = true; busy('문항 찾는 중...', 300, vBank); }
  else if (b === 'bsel') { t.checked ? S.bankSel.add(t.dataset.id) : S.bankSel.delete(t.dataset.id); $('#selN').textContent = S.bankSel.size; $('#bundleBtn').disabled = !S.bankSel.size; t.closest('tr').classList.toggle('sel', t.checked); }
});

if (!location.hash) history.replaceState(null, '', '#input');
render();
})();
