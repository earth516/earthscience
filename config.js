/* ============================================================
   SJ's EarthScience 허브 — 설정 파일
   선생님이 고치는 곳은 이 파일 하나입니다. (index.html 은 화면 코드라 건드리지 않아도 돼요)
   ============================================================ */

/* ① Apps Script 웹 앱 주소
   - 비워 두면 "체험 모드"로 동작해요. (학번 10101 / 비밀번호 10101, 선생님 teacher / 1234)
   - apps-script/Code.gs 를 배포한 뒤 나오는 주소(…/exec)를 따옴표 안에 붙여 넣으세요. */
const API_URL = 'https://script.google.com/macros/s/AKfycbzCrCbuo4H1CHfCxgkQcD2WdlTvdyIz7TbX-ypP_0MtV5urRvPQGSj_ELE78_K-MDYL/exec';

/* ①-2 선생님 대시보드에서 바로 열 구글 시트 주소 (비워 두면 버튼이 안 보여요) */
const SHEET_URL = '';   // 공개 저장소라 비워 둠 (구글 드라이브에서 직접 열기)

/* ② 사이트 기본 정보 */
const SITE = {
  title: "SJ's EarthScience",
  subtitle: '문제 풀고, 시뮬레이션하고, 답사 떠나는 지구과학 놀이터',
  teacher: '이상준',
  email: 'cepheid@kakao.com',
};

/* ③ 첫 화면 카드
   - key   : 기록에 남는 이름 (바꾸면 배지 계산이 새로 시작되니 그대로 두세요)
   - list  : 'sims' · 'labs' · 'tours' 이면 카드를 눌렀을 때 목록이 열려요. 없으면 url 로 바로 이동해요.
   - autoLogin : 이 사이트의 로그인 저장 이름 — 허브에서 로그인하면 그 사이트도 자동으로 로그인돼요.
   - subject: '지구과학' 이면 지구과학 수강생(학생명단 '과목' 칸에 지구과학)에게만 열려요.
     시뮬레이션·보고서 목록도 subject 가 '지구과학'인 항목은 수강생에게만 열려요. */
const BASE = 'https://earth516.github.io/';
const SECTIONS = [
  { key: 'check', img: 'study', title: '공부하기',         icon: '✅', color: '#0f766e', desc: '개념 정리 → 세상과 연결 → OX 확인',
    url: BASE + 'sj-hub/' },
  { key: 'int', img: 'int',   title: '통합과학 문제은행', icon: '🧪', color: '#65a30d', desc: '단원별 문제 풀이 · 체크 · 오답 노트',
    url: BASE + 'Integrated_test/', autoLogin: '통합과학' },
  { key: 'earth', img: 'earth', title: '지구과학 문제은행', icon: '🌏', color: '#0284c7', desc: '성취기준·주제별 문제 풀이 · 오답 노트',
    url: BASE + 'Earth_Test/', autoLogin: '지구과학', subject: '지구과학' },
  { key: 'sim', img: 'sim',   title: '시뮬레이션 실험실', icon: '🌀', color: '#7c3aed', desc: '직접 조작하며 원리를 찾는 시뮬레이션',
    url: BASE + 'lab-reports/?view=sim', count: 'sims' },
  { key: 'lab', img: 'lab',   title: '실험·활동 보고서', icon: '📋', color: '#d97706', desc: '실험하고 보고서로 정리하기',
    url: BASE + 'lab-reports/?view=report', count: 'labs' },
  { key: 'tour', img: 'tour',  title: '가상 지질 답사',   icon: '🗺️', color: '#c2410c', desc: '360° 사진으로 떠나는 지질 답사',
    url: BASE + 'geo_tour/' },
];

/* ④ 시뮬레이션 실험실 목록 (lab-reports 안의 시뮬레이션)
   - id 는 기록용 이름이에요. 한 번 정하면 바꾸지 마세요. */
const LAB = path => BASE + 'lab-reports/reports/' + path + '/index.html';
/* 시뮬레이션·보고서 목록은 lab-reports 사이트(index.html 의 ITEMS)가 원본이에요.
   여기 목록은 허브 카드의 'N개' 숫자와 대시보드 이름 표시에만 써요. id 는 lab-reports 와 같게 맞춰 주세요. */
const SIMS = [
  { id: 'greenhouse', title: '온실효과와 지구 열수지', subject: '지구과학', icon: '🌡️',
    desc: '두 페트병의 온도 곡선과 지구의 에너지 흐름 비교', url: LAB('earth-science/atmosphere-ocean/greenhouse-energy-balance') },
  { id: 'sed-structures', title: '퇴적 구조', subject: '지구과학', icon: '🏖️',
    desc: '사층리·점이층리·연흔·건열 형성 과정을 3D로 관찰', url: LAB('earth-science/geology/sedimentary-structures') },
  { id: 'geo-section', title: '지질 단면도', subject: '지구과학', icon: '🪨',
    desc: '나만의 지질 단면을 만들고 생성 순서를 거꾸로 추론', url: LAB('earth-science/geology/geo-section-lab') },
  { id: 'deep-circulation', title: '심층 순환의 발생 원리', subject: '지구과학', icon: '🌊',
    desc: '수온·염분 차이로 생기는 밀도류와 심층 순환', url: LAB('earth-science/atmosphere-ocean/deep-circulation') },
  { id: 'enso', title: '평상시와 엘니뇨·라니냐 비교', subject: '지구과학', icon: '🌊',
    url: LAB('earth-science/atmosphere-ocean/el-nino-la-nina-comparison') },
  { id: 'enso-int', title: '평상시와 엘니뇨 비교', subject: '통합과학', icon: '🌊',
    url: LAB('integrated-science/earth-science/el-nino-comparison') },
];

/* ⑤ 실험·활동 보고서 목록 */
const LABS = [
  { id: 'argo', title: 'ARGO 자료로 해수의 성질 비교하기', subject: '지구과학', icon: '🛟',
    url: LAB('earth-science/atmosphere-ocean/argo-seawater-comparison') },
  { id: 'cloud', title: '구름 만들기 실험(단열 변화)', subject: '지구과학', icon: '☁️',
    url: LAB('earth-science/atmosphere-ocean/cloud-formation') },
  { id: 'igneous', title: '화성암 관찰하기', subject: '지구과학', icon: '🌋',
    url: LAB('earth-science/geology/igneous-rocks') },
  { id: 'sedimentary', title: '퇴적암 관찰하기', subject: '지구과학', icon: '🧱',
    url: LAB('earth-science/geology/sedimentary-rocks') },
  { id: 'fossil-expo', title: '지질시대 화석 박람회', subject: '지구과학', icon: '🦕',
    url: LAB('earth-science/geology/geo-eras-expo') },
  { id: 'em-induction', title: '자석과 코일의 전자기 유도', subject: '통합과학', icon: '🧲',
    url: LAB('integrated-science/physics/electromagnetic-induction') },
  { id: 'neutralization', title: '중화 반응 - 이온 모형 실험', subject: '통합과학', icon: '⚗️',
    url: LAB('integrated-science/chemistry/neutralization-reaction') },
  { id: 'ion-movement', title: '산성과 염기성을 나타내는 이온의 확인', subject: '통합과학', icon: '🔋',
    url: LAB('integrated-science/chemistry/ion-movement') },
  { id: 'copper-oxidation', title: '산화 환원 - 구리판 가열 실험', subject: '통합과학', icon: '🔥',
    url: LAB('integrated-science/chemistry/copper-oxidation') },
  { id: 'zinc-copper', title: '산화 환원 - 아연판과 황산 구리(Ⅱ)', subject: '통합과학', icon: '🧫',
    url: LAB('integrated-science/chemistry/zinc-copper-reaction') },
  { id: 'fossil-expo-int', title: '지질시대 화석 박람회', subject: '통합과학', icon: '🦕',
    url: LAB('integrated-science/earth-science/geo-eras-expo') },
];

/* ⑥ 가상 지질 답사 장소와 장소 배지 — geo_tour 의 tours/index.json 에서 자동으로 불러와요.
   (불러오지 못할 때만 아래 목록을 써요. 배지는 장소 미션을 모두 성공하면 생겨요) */
const TOUR_BASE = BASE + 'geo_tour/';
const TOURS_FALLBACK = [
  { id: 'daebudo',    title: '대부도 방아머리 지질 답사',             badge: { name: '대부도 습곡 탐험가',     icon: '🌊', color: '#0ea5e9' } },
  { id: 'gosu',       title: '단양 고수동굴 지질 답사',               badge: { name: '고수동굴 종유석 탐험가', icon: '🦇', color: '#a16207' } },
  { id: 'chotdae',    title: '동해 추암 촛대바위 지질 답사',          badge: { name: '추암 촛대바위 탐험가',   icon: '🕯️', color: '#f97316' } },
  { id: 'cheongok',   title: '동해 천곡황금박쥐동굴 지질 답사',       badge: { name: '천곡동굴 석주 탐험가',   icon: '🏮', color: '#ca8a04' } },
  { id: 'jusang',     title: '제주 중문·대포해안 주상절리대 지질 답사', badge: { name: '주상절리 기둥 탐험가',   icon: '🧱', color: '#475569' } },
  { id: 'suwolbong',  title: '제주 수월봉 지질 답사',                 badge: { name: '수월봉 화산 탐험가',     icon: '🌋', color: '#dc2626' } },
  { id: 'sainam',     title: '단양 사인암 지질 답사',                 badge: { name: '사인암 절리 탐험가',     icon: '🪨', color: '#8b5cf6' } },
  { id: 'seorak',     title: '설악산 울산바위 지질 답사',             badge: { name: '울산바위 화강암 탐험가', icon: '⛰️', color: '#16a34a' } },
  { id: 'chaeseok',   title: '부안 변산반도 채석강 지질 답사',        badge: { name: '채석강 지층 탐험가',     icon: '📚', color: '#d97706' } },
  { id: 'taejongdae', title: '부산 태종대 지질 답사',                 badge: { name: '태종대 해안 절벽 탐험가', icon: '🗼', color: '#2563eb' } },
];

/* ⑦ 디지털 배지 — 지구과학 테마
   stat(무엇을 세나요?)
     days   : 서로 다른 날 접속한 일수 (허브 + 문제은행)
     solved : 문제은행에서 채점한 문항 수 (같은 문항은 한 번만, 두 과목 합)
     places : 가상 답사 장소별 배지 (답사 사이트에서 장소 미션을 모두 성공하면)
     labs   : 들어가 본 시뮬레이션·실험 보고서 수
     streak : 가장 길게 '연달아' 접속한 날 수
     (가상 답사 묶음의 extra 에서) missions = 성공한 답사 미션 수, placeCount = 완료한 장소 수 ('all' = 장소 전부)
     events : 기간 한정 이벤트 — 배지 목록은 허브 시트 '이벤트' 탭에서 만들어요
   tiers 의 at 숫자만 바꾸면 기준이 바뀌어요. */
/* img: images/icons/ 안의 그림 이름 (없으면 기본 도형으로 그려요). 장소 배지는 장소 id 와 같은 이름의 그림을 써요. */
const BADGES = [
  { group: '꾸준함', stat: 'days', unit: '일', shape: 'hex',
    story: '매일 조금씩 자라는 광물 결정처럼',
    tiers: [
      { at: 3,  name: '석영', img: 'quartz',     icon: '🤍', color: '#94a3b8', note: '3일 접속' },
      { at: 7,  name: '형석', img: 'fluorite',     icon: '💚', color: '#10b981', note: '7일 접속' },
      { at: 15, name: '자수정', img: 'amethyst',   icon: '💜', color: '#8b5cf6', note: '15일 접속' },
      { at: 30, name: '다이아몬드', img: 'diamond', icon: '💎', color: '#06b6d4', note: '30일 접속' },
    ]},
  { group: '문제풀이', stat: 'solved', unit: '문항', shape: 'circle',
    story: '풀수록 더 먼 우주로',
    tiers: [
      { at: 30,  name: '달 탐사자', img: 'moon',   icon: '🌙', color: '#a3a3a3', note: '30문항 채점' },
      { at: 100, name: '지구 관측자', img: 'earthp', icon: '🌍', color: '#0ea5e9', note: '100문항 채점' },
      { at: 300, name: '행성 탐험가', img: 'planet', icon: '🪐', color: '#f59e0b', note: '300문항 채점' },
      { at: 600, name: '항성 마스터', img: 'sun', icon: '☀️', color: '#ef4444', note: '600문항 채점' },
    ]},
  { group: '개념 정리', stat: 'notes', unit: '단원', shape: 'hex',
    story: '한 겹씩 쌓이는 지층처럼, 내 말로 정리한 개념',
    tiers: [
      { at: 3,  name: '모래알 기록자', img: 'strata1', icon: '🏖️', color: '#eab308', note: '공부하기에서 개념 정리 3단원 저장' },
      { at: 10, name: '사암층', img: 'strata2',       icon: '🧱', color: '#d97706', note: '공부하기에서 개념 정리 10단원 저장' },
      { at: 20, name: '화석층', img: 'strata3',       icon: '🐚', color: '#92400e', note: '공부하기에서 개념 정리 20단원 저장' },
    ]},
  { group: '질문하기', stat: 'questions', unit: '단원', shape: 'star',
    story: '좋은 질문은 별처럼 길을 밝혀요',
    tiers: [
      { at: 1,  name: '반짝 별', img: 'ask1', icon: '⭐', color: '#f59e0b', note: '공부하기에서 선생님께 질문 남기기' },
      { at: 5,  name: '별자리', img: 'ask2',  icon: '✨', color: '#6366f1', note: '5개 단원에서 선생님께 질문' },
      { at: 10, name: '은하수', img: 'ask3',  icon: '🌌', color: '#312e81', note: '10개 단원에서 선생님께 질문' },
    ]},
  { group: '가상 답사', stat: 'places', unit: '곳', shape: 'pin',
    story: '장소마다 미션을 모두 성공하면 그 장소 배지',
    tiers: [],   // ← 장소 배지 10개는 답사 사이트 tours/index.json 의 badge 에서 자동으로 만들어요
    extra: [     // ← 같은 묶음에 들어가는 답사 배지 (stat 이 따로 있어요)
      { stat: 'missions',   at: 20,    name: '노두 관찰자', img: 'mission20', icon: '🔍', color: '#fb923c', shape: 'circle', note: '답사 미션 20개 성공' },
      { stat: 'missions',   at: 40,    name: '지층 기록자', img: 'mission40', icon: '📝', color: '#ea580c', shape: 'circle', note: '답사 미션 40개 성공' },
      { stat: 'missions',   at: 60,    name: '지질 조사관', img: 'mission60', icon: '🗺️', color: '#9a3412', shape: 'circle', note: '답사 미션 60개 성공' },
      { stat: 'placeCount', at: 'all', name: '국가지질공원 마스터', img: 'complete', icon: '🧭', color: '#0f766e', shape: 'globe', note: '답사 장소 10곳 모두 미션 완료' },
    ]},
  { group: '연속 접속', stat: 'streak', unit: '일', shape: 'circle',
    story: '달이 차오르듯 하루하루 이어 가기',
    tiers: [
      { at: 3,  name: '초승달', img: 'crescent', icon: '🌒', color: '#a5b4fc', note: '3일 연속 접속' },
      { at: 7,  name: '상현달', img: 'halfmoon', icon: '🌓', color: '#6366f1', note: '7일 연속 접속' },
      { at: 14, name: '보름달', img: 'fullmoon', icon: '🌕', color: '#f59e0b', note: '14일 연속 접속' },
    ]},
  { group: '탐구', stat: 'labs', unit: '개', shape: 'flask',
    story: '직접 해 보며 찾는 원리',
    tiers: [
      { at: 1,  name: '실험 새내기', img: 'microscope', icon: '🔬', color: '#a78bfa', note: '시뮬레이션·실험 1개' },
      { at: 5,  name: '탐구가', img: 'flasks',     icon: '⚗️', color: '#7c3aed', note: '시뮬레이션·실험 5개' },
      { at: 10, name: '실험실 마스터', img: 'labtrophy', icon: '🏅', color: '#5b21b6', note: '시뮬레이션·실험 10개' },
    ]},
  { group: '시뮬레이션 탐험가', stat: 'sims', unit: '개', shape: 'circle', subject: '지구과학',
    story: '화면 속 지구를 직접 움직여 봐요',
    tiers: [
      { at: 2, name: '바람 관찰자', img: 'sim1',      icon: '🌀', color: '#38bdf8', note: '시뮬레이션 2가지 열어 보기' },
      { at: 4, name: '기상 분석가', img: 'sim2',      icon: '🌦️', color: '#0284c7', note: '시뮬레이션 4가지 열어 보기' },
      { at: 6, name: '시뮬레이션 마스터', img: 'sim3', icon: '🛰️', color: '#075985', note: '시뮬레이션 6가지 열어 보기' },
    ]},
  { group: '숨은 배지', stat: 'early', unit: '일', shape: 'circle', hidden: true,
    story: '받기 전까지는 어떻게 받는지 비밀이에요',
    tiers: [
      { stat: 'early',   at: 1, name: '새벽 별', img: 'early1',      icon: '🌅', color: '#fb7185', note: '아침 7시 전에 들어와 공부하기' },
      { stat: 'early',   at: 5, name: '아침형 탐험가', img: 'early5', icon: '☀️', color: '#f97316', note: '아침 7시 전에 들어온 날 5일' },
      { stat: 'weekend', at: 2, name: '주말 탐험가', img: 'weekend2',   icon: '🎒', color: '#22c55e', note: '주말에 들어온 날 2일' },
      { stat: 'weekend', at: 8, name: '주말 연구원', img: 'weekend8',   icon: '🔭', color: '#15803d', note: '주말에 들어온 날 8일' },
    ]},
  { group: '이벤트', stat: 'events', unit: '문항', shape: 'star',
    story: '기간 한정! 정해진 기간에 목표 문항',
    tiers: [] },   // ← 허브 시트 '이벤트' 탭: 이름 | 시작 | 끝 | 목표 문항 | 아이콘
];

/* ⑧ 인사말 아래 짧은 명언 — 로그인할 때마다 하나씩 랜덤으로 보여요. 자유롭게 더하거나 빼세요. */
const QUOTES = [
  { t: '현재는 과거를 여는 열쇠다.', a: '동일 과정설' },
  { t: '우리는 모두 별의 먼지로 만들어졌다.', a: '칼 세이건' },
  { t: '발밑이 아니라 별을 올려다보세요.', a: '스티븐 호킹' },
  { t: '상상력은 지식보다 중요하다.', a: '알베르트 아인슈타인' },
  { t: '중요한 것은 질문을 멈추지 않는 것이다.', a: '알베르트 아인슈타인' },
  { t: '인생에서 두려워할 것은 없다. 이해해야 할 것이 있을 뿐이다.', a: '마리 퀴리' },
  { t: '행운은 준비된 사람에게 찾아온다.', a: '루이 파스퇴르' },
  { t: '내가 더 멀리 보았다면, 거인들의 어깨 위에 서 있었기 때문이다.', a: '아이작 뉴턴' },
  { t: '배우고 때때로 익히면 또한 기쁘지 아니한가.', a: '공자' },
  { t: '아는 것을 안다고 하고 모르는 것을 모른다고 하는 것, 이것이 아는 것이다.', a: '공자' },
  { t: '낙숫물이 댓돌을 뚫는다.', a: '속담' },
  { t: '천 리 길도 한 걸음부터.', a: '속담' },
  { t: '시작이 반이다.', a: '속담' },
  { t: '틀린 문제는 실력이 자랄 자리예요.', a: '' },
  { t: '어제의 나보다 한 문제만 더!', a: '' },
  // ── 지구과학 명언 ──
  { t: '시작의 흔적도, 끝의 전망도 찾을 수 없다.', a: '제임스 허턴' },
  { t: '시간의 심연을 그토록 멀리 들여다보니 머리가 아찔해지는 듯했다.', a: '존 플레이페어, 시카 포인트 부정합 앞에서' },
  { t: '찢어진 신문 조각을 맞추듯, 대륙의 가장자리를 맞춰 보라.', a: '알프레트 베게너 (뜻풀이)' },
  { t: '지구는 푸르다.', a: '유리 가가린' },
  { t: '저 점을 다시 보라. 저것이 여기다. 저것이 우리의 집이다.', a: '칼 세이건, 창백한 푸른 점' },
  { t: '한 인간에게는 작은 한 걸음이지만, 인류에게는 위대한 도약이다.', a: '닐 암스트롱' },
  { t: '지구의 아름다움을 바라보는 사람은 평생 지속될 힘을 얻는다.', a: '레이첼 카슨' },
  { t: '자연은 속일 수 없다.', a: '리처드 파인만' },
  { t: '그래도 지구는 돈다.', a: '갈릴레오 갈릴레이 (전해지는 말)' },
  // ── 지구과학 한 줄 ──
  { t: '아래에 있는 지층일수록 먼저 쌓였다.', a: '지층 누중의 법칙' },
  { t: '관입한 암석은 관입당한 암석보다 젊다.', a: '관입의 법칙' },
  { t: '지층 속 화석은 시대에 따라 차례로 달라진다.', a: '동물군 천이의 법칙' },
  { t: '대륙은 1년에 손톱이 자라는 만큼 움직인다.', a: '판 구조론' },
  { t: '오늘의 모래는 내일의 사암이 된다.', a: '암석의 순환' },
  { t: '우리 몸속의 철은 오래전 별 속에서 만들어졌다.', a: '별의 진화' },
  { t: '46억 년의 시간 위에 우리가 서 있다.', a: '지구의 역사' },
  { t: '바다는 지구 표면의 약 70%를 덮고 있다.', a: '수권' },
  { t: '지구가 사과라면, 대기는 사과 껍질보다 얇다.', a: '기권' },
  { t: '바닷물이 심층 순환을 한 바퀴 도는 데 약 1000년이 걸린다.', a: '해양의 심층 순환' },
  { t: '산은 깎여 바다로 가고, 바다 밑은 다시 산이 된다.', a: '암석의 순환' },
];
