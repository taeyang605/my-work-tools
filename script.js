const WORKER_URL = "https://dobong-api.pelka0605.workers.dev";
const WISH_STORAGE_KEY = "dobong_travel_wishlist_v1";
const GEO_CACHE_KEY = "dobong_geo_cache_v1";
const ODSAY_CACHE_KEY = "dobong_odsay_cache_v1";

const SUBWAY_LINE_META = {
    "1001": { name: "1호선", cls: "line-1", color: "#0052A4", upLabel: "상행 (의정부·연천 방면)", downLabel: "하행 (서울역·인천·신창 방면)" },
    "1004": { name: "4호선", cls: "line-4", color: "#00A5DE", upLabel: "상행 (노원·진접 방면)", downLabel: "하행 (서울역·사당·오이도 방면)" },
    "1007": { name: "7호선", cls: "line-7", color: "#747F00", upLabel: "상행 (장암 방면)", downLabel: "하행 (건대·강남·석남 방면)" }
};

const ROUTE_TYPE_STYLE = {
    "1": "bus-red", "2": "bus-town", "3": "bus-blue",
    "4": "bus-green", "5": "bus-green", "6": "bus-red", "8": "bus-red"
};

const dobongStations = [
    { name: "도봉산역", lines: [{ label: "1호선", cls: "line-1" }, { label: "7호선", cls: "line-7" }], lat: 37.6894, lng: 127.0462 },
    { name: "도봉역", lines: [{ label: "1호선", cls: "line-1" }], lat: 37.6795, lng: 127.0455 },
    { name: "방학역", lines: [{ label: "1호선", cls: "line-1" }], lat: 37.6675, lng: 127.0443 },
    { name: "창동역", lines: [{ label: "1호선", cls: "line-1" }, { label: "4호선", cls: "line-4" }], lat: 37.6531, lng: 127.0477 },
    { name: "쌍문역", lines: [{ label: "4호선", cls: "line-4" }], lat: 37.6486, lng: 127.0346 }
];

const trafficGroups = [
    {
        id: "subway", title: "지하철 노선 (1 · 4 · 7호선)",
        fare: "<strong>기본요금</strong> 일반 1,550원 · 청소년 900원 · 어린이 550원 (10km 초과 시 5km당 100원 추가)",
        items: [
            { kind: "subway", badge: "1호선", cls: "line-1", name: "창동 · 방학 · 도봉 · 도봉산역", desc: "도봉산 국립공원, 서울창포원, 도봉구청, 방학동 도깨비시장", stations: ["도봉산", "도봉", "방학", "창동"], sid: "1001", url: "https://map.naver.com/p/search/도봉산역", wishTitle: "지하철 1호선 (도봉구 구간)" },
            { kind: "subway", badge: "4호선", cls: "line-4", name: "쌍문 · 창동역", desc: "둘리뮤지엄, 쌍리단길, 창동역 상권", stations: ["쌍문", "창동"], sid: "1004", url: "https://map.naver.com/p/search/쌍문역", wishTitle: "지하철 4호선 (도봉구 구간)" },
            { kind: "subway", badge: "7호선", cls: "line-7", name: "도봉산역", desc: "도봉산 입구, 서울창포원, 다락원 체육공원", stations: ["도봉산"], sid: "1007", url: "https://map.naver.com/p/search/도봉산역+7호선", wishTitle: "지하철 7호선 (도봉산역)" }
        ]
    },
    {
        id: "blue", title: "간선버스 (파랑)",
        fare: "<strong>기본요금</strong> 일반 1,500원 · 청소년 900원 · 어린이 550원",
        items: [
            { kind: "bus", busNo: "101", badge: "101번", cls: "bus-blue", name: "우이동 ↔ 서소문", desc: "우이동 ~ 방학동 ~ 도봉보건소 ~ 쌍문역 ~ 수유역 ~ 종로 ~ 서소문" },
            { kind: "bus", busNo: "102", badge: "102번", cls: "bus-blue", name: "상계주공 ↔ 동대문", desc: "상계 ~ 노원역 ~ 창동주공 ~ 도봉문화정보도서관 ~ 신창시장 ~ 동대문" },
            { kind: "bus", busNo: "107", badge: "107번", cls: "bus-blue", name: "민락동 ↔ 동대문", desc: "도봉산역 ~ 도봉역 ~ 방학역 ~ 쌍문역 ~ 수유역 ~ 동대문" },
            { kind: "bus", busNo: "130", badge: "130번", cls: "bus-blue", name: "우이동 ↔ 길동", desc: "우이동 ~ 방학신동아 ~ 방학사거리 ~ 도봉보건소 ~ 쌍문역 ~ 청량리 ~ 길동" },
            { kind: "bus", busNo: "140", badge: "140번", cls: "bus-blue", name: "도봉산 ↔ AT센터 (강남)", desc: "도봉산역 ~ 도봉역 ~ 방학역 ~ 쌍문역 ~ 신사 ~ 강남역" },
            { kind: "bus", busNo: "141", badge: "141번", cls: "bus-blue", name: "도봉산 ↔ 염곡동", desc: "도봉산역 ~ 도봉역 ~ 방학역 ~ 쌍문역 ~ 압구정 ~ 강남" },
            { kind: "bus", busNo: "142", badge: "142번", cls: "bus-blue", name: "도봉산 ↔ 방배동", desc: "도봉산역 ~ 방학역 ~ 쌍문역 ~ 고속터미널 ~ 방배동" },
            { kind: "bus", busNo: "146", badge: "146번", cls: "bus-blue", name: "상계7단지 ↔ 서초동", desc: "노원고 ~ 도봉구청 ~ 서울북부지법 ~ 수락산역 ~ 노원역 ~ 강남역" },
            { kind: "bus", busNo: "150", badge: "150번", cls: "bus-blue", name: "도봉산 ↔ 시흥대교", desc: "도봉산역 ~ 방학역 ~ 쌍문역 ~ 서울역 ~ 여의도 ~ 구로" },
            { kind: "bus", busNo: "160", badge: "160번", cls: "bus-blue", name: "도봉산 ↔ 온수동", desc: "도봉산역 ~ 방학역 ~ 쌍문역 ~ 종로 ~ 공덕 ~ 여의도 ~ 영등포" }
        ]
    },
    {
        id: "green", title: "지선버스 (초록)",
        fare: "<strong>기본요금</strong> 일반 1,500원 · 청소년 900원 · 어린이 550원",
        items: [
            { kind: "bus", busNo: "1119", badge: "1119번", cls: "bus-green", name: "강북청소년수련관 ↔ 녹천역", desc: "수유역 ~ 쌍문초 ~ 방학신동아 ~ 방학사거리 ~ 자운고 ~ 창동역 ~ 녹천역" },
            { kind: "bus", busNo: "1120", badge: "1120번", cls: "bus-green", name: "하계동 ↔ 삼양동입구", desc: "중계역 ~ 창동주공 ~ 창동역 ~ 노원역 ~ 도봉보건소 ~ 쌍문동 ~ 덕성여대" },
            { kind: "bus", busNo: "1126", badge: "1126번", cls: "bus-green", name: "안방학동 ↔ 강북청소년수련관", desc: "안방학동 ~ 방학동 도깨비시장 ~ 쌍문역 ~ 신창시장 ~ 강북구청" },
            { kind: "bus", busNo: "1127", badge: "1127번", cls: "bus-green", name: "도봉산 ↔ 수유역", desc: "도봉산 ~ 도봉역 ~ 도봉구청 ~ 방학사거리 ~ 쌍문역 ~ 신창시장 ~ 수유역" },
            { kind: "bus", busNo: "1128", badge: "1128번", cls: "bus-green", name: "도봉산 ↔ 종암동", desc: "도봉산 ~ 도봉역 ~ 도깨비시장 ~ 세그루학원 ~ 수유역 ~ 미아사거리역" },
            { kind: "bus", busNo: "1139", badge: "1139번", cls: "bus-green", name: "상계4동 ↔ 방학3동", desc: "상계역 ~ 노원역 ~ 수락산역 ~ 도봉역 ~ 방학신동아 ~ 쌍문동 ~ 방학역" },
            { kind: "bus", busNo: "1167", badge: "1167번", cls: "bus-green", name: "우이동 ↔ 은행사거리", desc: "우이동 ~ 연산군묘 ~ 신방학중 ~ 방학2동 ~ 신도봉시장 ~ 방학역 ~ 노원역" }
        ]
    },
    {
        id: "town", title: "도봉구 마을버스 (도봉01 ~ 도봉09)",
        fare: "<strong>기본요금</strong> 일반 1,200원 · 청소년 600원 · 어린이 400원",
        items: [
            { kind: "bus", busNo: "도봉01", badge: "도봉01", cls: "bus-town", name: "법종사 ↔ 창동역 동측", desc: "법종사 ~ 덕성여대후문 ~ 쌍문초 ~ 정의여중고 ~ 도봉경찰서 ~ 창동역" },
            { kind: "bus", busNo: "도봉02", badge: "도봉02", cls: "bus-town", name: "덕성여대 ↔ 수유역", desc: "덕성여대 ~ 우이성당 ~ 쌍문1동 ~ 강북구청 ~ 수유역" },
            { kind: "bus", busNo: "도봉03", badge: "도봉03", cls: "bus-town", name: "쌍문동 꽃동네 ↔ 수유역", desc: "꽃동네 ~ 쌍문1동 ~ 광산사거리 ~ 강북구청 ~ 수유역" },
            { kind: "bus", busNo: "도봉04", badge: "도봉04", cls: "bus-town", name: "쌍문동 동익아파트 ↔ 수유역", desc: "동익아파트 ~ 쌍문1동주민센터 ~ 광산사거리 ~ 강북구청 ~ 수유역" },
            { kind: "bus", busNo: "도봉05", badge: "도봉05", cls: "bus-town", name: "한일병원 ↔ 우이동", desc: "한일병원 ~ 쌍문역 ~ 도봉문화원 ~ 도봉구보건소 ~ 방학동 ~ 우이동" },
            { kind: "bus", busNo: "도봉06", badge: "도봉06", cls: "bus-town", name: "한일병원 ↔ 김수영문학관 · 방학3동", desc: "한일병원 ~ 쌍문역 ~ 도봉구보건소 ~ 방학3동주민센터 ~ 김수영문학관" },
            { kind: "bus", busNo: "도봉07", badge: "도봉07", cls: "bus-town", name: "도봉여성센터 ↔ 창2동 건영아파트", desc: "도봉여성센터 ~ 방학3동 ~ 둘리뮤지엄 ~ 쌍문역 ~ 창동대우아파트" },
            { kind: "bus", busNo: "도봉08", badge: "도봉08", cls: "bus-town", name: "창동역 동측 ↔ 무수골", desc: "창동역 ~ 도봉구청 ~ 방학남부역 ~ 도봉초 ~ 무수골" },
            { kind: "bus", busNo: "도봉09", badge: "도봉09", cls: "bus-town", name: "창동역 동측 ↔ 도봉산역 (2번출구)", desc: "창동역 ~ 도봉구청 ~ 서울북부지법 ~ 도봉역 ~ 수락리버시티 ~ 도봉산역" }
        ]
    },
    {
        id: "night", title: "심야버스 (올빼미버스)",
        fare: "<strong>기본요금</strong> 일반 2,500원 · 청소년 1,600원 · 어린이 1,200원 (심야 시간대 운행)",
        items: [
            { kind: "bus", busNo: "N15", badge: "N15", cls: "bus-night", name: "우이동 ↔ 사당역", desc: "우이동 ~ 쌍문역 ~ 수유역 ~ 미아역 ~ 종로 ~ 서울역 ~ 사당역" },
            { kind: "bus", busNo: "N16", badge: "N16", cls: "bus-night", name: "도봉산 ↔ 온수동", desc: "도봉산역 ~ 도봉역 ~ 방학역 ~ 쌍문역 ~ 동대문 ~ 서울역 ~ 여의도" }
        ]
    },
    {
        id: "special", title: "자율주행버스 · 출근/새벽맞춤버스",
        fare: "<strong>안내</strong> 새벽·출근 시간대 집중 운행 (평일 기준 · 주말 미운행 노선 포함)",
        items: [
            { kind: "bus", busNo: "A160", badge: "A160", cls: "bus-special", name: "도봉산역 광역환승센터 ↔ 영등포역 (새벽동행 자율주행)", desc: "도봉산역 ~ 도봉역 ~ 방학역 ~ 쌍문역 ~ 종로 ~ 여의도 ~ 영등포역 (03:30 출발)" },
            { kind: "bus", busNo: "8101", badge: "8101번", cls: "bus-special", name: "도봉보건소 ↔ 시청역 (출근맞춤)", desc: "도봉보건소 ~ 쌍문역 ~ 수유역 ~ 종로 ~ 시청역 (평일 출근 시간대)" },
            { kind: "bus", busNo: "8146", badge: "8146번", cls: "bus-special", name: "상계7단지 ↔ 강남역 (새벽맞춤)", desc: "노원고 ~ 도봉구청 ~ 서울북부지법 ~ 수락산역 ~ 노원역 ~ 강남역 (새벽 운행)" }
        ]
    }
];

const dongData = {
    dobong: {
        name: "도봉동",
        center: [37.6845, 127.0345],
        zoom: 14,
        labelPos: [37.6848, 127.0320],
        polygon: [
            [37.6975, 127.0195], [37.6962, 127.0285], [37.6885, 127.0340],
            [37.6915, 127.0435], [37.6895, 127.0470], [37.6912, 127.0500],
            [37.6845, 127.0522], [37.6775, 127.0510], [37.6708, 127.0498],
            [37.6720, 127.0415], [37.6738, 127.0355], [37.6752, 127.0310],
            [37.6735, 127.0255], [37.6712, 127.0210], [37.6765, 127.0168],
            [37.6790, 127.0125], [37.6885, 127.0112], [37.6928, 127.0145]
        ],
        desc: "서울 최북단 도봉산 자락과 맞닿아 있어 등산객의 발길이 끊이지 않으며, 도심 속에서 맑은 공기와 자연을 가장 가까이 누릴 수 있는 힐링 주거지입니다.",
        stationHtml: '<span class="mini-badge line-1">1호선</span><span class="mini-badge line-7">7호선</span><strong>도봉산역</strong> · <span class="mini-badge line-1">1호선</span><strong>도봉역</strong>',
        spots: [
            { title: "도봉산 국립공원", imgs: ["images/san1.jpg", "images/san2.jpg", "images/san4.jpg", "images/san3.jpg"], desc: "웅장한 암봉과 맑은 계곡이 어우러진 서울 동북부 대표 명산", detail: "자운봉·만장봉·선인봉 등 화강암 봉우리와 계곡 산행 코스가 잘 정비되어 있어 초보자부터 숙련자까지 사계절 즐겨 찾습니다.", closed: "연중무휴 (기상특보 시 입산 통제)", map: "서울 도봉구 도봉산길 86", lat: 37.687144, lng: 127.034688 },
            { title: "서울창포원", imgs: ["images/changpo.avif", "images/changpo4.jpg", "images/changpo2.jpg", "images/changpo3.jpg"], desc: "130여 종의 붓꽃과 수생식물을 만나는 도심 속 생태공원", detail: "도봉산역 바로 앞에 자리한 생태공원으로, 5~6월 붓꽃 정원과 습지원·약용식물원·산책 데크가 평탄하게 이어집니다.", closed: "연중무휴 (방문자센터 월요일 휴관)", map: "서울 도봉구 마들로 916", lat: 37.6897, lng: 127.0478 },
            { title: "평화문화진지 & 다락원체육공원", imgs: ["images/peace.jpg", "images/peace2.jpg", "images/peace3.jpg"], desc: "옛 군사 방호시설을 재생한 복합문화공간과 인접 체육공원", detail: "1970년대 대전차방호시설을 전시·공연·전망대 공간으로 바꾼 평화문화진지와 테니스장·축구장을 갖춘 다락원체육공원이 나란히 이어집니다.", closed: "매주 월요일 휴관 (공원 상시 개방)", map: "서울 도봉구 마들로 932", lat: 37.6913, lng: 127.0482 },
            { title: "원통사", imgs: ["images/one.jpg", "images/one2.jpg"], desc: "도봉산 우이암 아래 자리한 조용하고 고즈넉한 전통 사찰", detail: "무수골 숲길을 따라 오르면 만날 수 있는 산사로, 경내에서 도봉산 능선과 탁 트인 전경을 한눈에 감상할 수 있습니다.", closed: "연중무휴", map: "서울 도봉구 도봉로169길 520", lat: 37.6830, lng: 127.0186 },
            { title: "천축사", imgs: ["images/cheon1.jpg", "images/cheon2.jpg"], desc: "만장봉 절벽 아래 자리 잡은 신라 시대 창건 천년 고찰", detail: "신라 문무왕 때 의상대사가 창건하고 태조 이성계가 백일기도를 올린 사찰로, 도봉산 산행 중 들르기 좋은 유서 깊은 명소입니다.", closed: "연중무휴", map: "서울 도봉구 도봉산길 92-2", lat: 37.69432, lng: 127.01968 },
            { title: "무수골", imgs: ["images/musu2.jpg", "images/musu1.jpg"], desc: "근심이 없는 계곡이라는 뜻을 지닌 도봉산 3대 계곡 힐링 명소", detail: "맑은 계곡물과 울창한 숲길을 따라 북한산 둘레길, 산림치유센터, 자연 마을 풍경을 여유롭게 즐길 수 있습니다.", closed: "연중무휴", map: "서울 도봉구 도봉로169길 249", lat: 37.6805, lng: 127.0285 },
            { title: "북한산 생태탐방원", imgs: ["images/tambang.jpg"], desc: "숲 체험과 생태 교육·치유 프로그램을 운영하는 국립공원 시설", detail: "도봉산 입구에 자리한 국내 제1호 국립공원 생태탐방원으로, 가족 단위 자연 체험과 생태 숙박 프로그램을 이용할 수 있습니다.", closed: "프로그램별 상이 (사전 예약제)", map: "서울 도봉구 도봉산길 86", lat: 37.687144, lng: 127.034688 }
        ],
        foods: [
            { title: "도봉산양고기", imgs: ["food/도봉산양고기.jpg"], desc: "잡내 없이 부드러운 양갈비·양등심을 숯불에 구워 먹는 양고기 전문점", detail: "신선한 냉장 양고기를 숯불 향 가득하게 즐길 수 있어 등산 후 식사나 저녁 모임 장소로 인기가 높습니다.", closed: "매일 12:00-22:00", map: "서울 도봉구 도봉로191길 99-6", menu: "양갈비 / 양등심 / 양꼬치" },
            { title: "삼오집", imgs: ["food/삼오집.jpg"], desc: "진한 국물의 곱창전골과 고소한 곱창구이로 유명한 도봉역 노포 맛집", detail: "2001년부터 이어온 도봉동 대표 곱창 전문점으로, 곱창전골·소고기버섯전골과 모둠곱창구이가 인기입니다.", closed: "매일 11:30-23:00 (명절 휴무)", map: "서울 도봉구 도봉로165길 4", menu: "곱창전골 / 소고기버섯전골 / 곱창구이" },
            { title: "서원손칼국수", imgs: ["food/서원손칼국수.jpg"], desc: "직접 반죽한 쫄깃한 손칼국수와 칼만두국, 큼직한 왕만두의 조화", detail: "시원한 해물칼국수와 민속칼국수, 속이 꽉 찬 왕만두를 합리적인 가격에 즐길 수 있는 오래된 동네 맛집입니다.", closed: "11:30-18:00 (매주 일요일 휴무)", map: "서울 도봉구 마들로 687", menu: "해물칼국수 / 민속칼국수 / 칼만두국 / 왕만두" },
            { title: "수수", imgs: ["food/수수.jpg"], desc: "깔끔한 국물의 짬뽕과 바삭한 탕수육으로 입소문 난 동네 중식당", detail: "짜장면·짬뽕 등 기본 식사부터 술안주로 좋은 중식 요리까지 고루 호평받는 도봉동 중식 맛집입니다.", closed: "11:30-21:00 (브레이크 15-17, 일요일 오후·월요일 휴무)", map: "서울 도봉구 도당로29길 65", menu: "짬뽕 / 짜장면 / 탕수육" }
        ]
    },
    banghak: {
        name: "방학동",
        center: [37.6658, 127.0355],
        zoom: 14,
        labelPos: [37.6665, 127.0345],
        polygon: [
            [37.6712, 127.0210], [37.6735, 127.0255], [37.6752, 127.0310],
            [37.6738, 127.0355], [37.6720, 127.0415], [37.6708, 127.0498],
            [37.6665, 127.0522], [37.6615, 127.0528], [37.6628, 127.0442],
            [37.6618, 127.0385], [37.6602, 127.0325], [37.6562, 127.0285],
            [37.6552, 127.0242], [37.6592, 127.0212], [37.6625, 127.0198],
            [37.6668, 127.0185]
        ],
        desc: "연산군묘, 간송 옛집 등 풍부한 역사·문화 유산과 함께 도봉구청이 자리한 도봉구의 행정 중심지입니다.",
        stationHtml: '<span class="mini-badge line-1">1호선</span><strong>방학역</strong>',
        spots: [
            { title: "간송 옛집(전형필 가옥)", imgs: ["images/jeon1.jpg", "images/jeon2.jpg"], desc: "우리 문화유산을 지켜낸 간송 전형필 선생의 고즈넉한 한옥 가옥", detail: "국가등록문화유산으로 지정된 한옥과 정원, 전시 공간에서 간송 선생의 생애와 문화재 수호 이야기를 만나볼 수 있습니다.", closed: "매주 월요일·공휴일 휴관", map: "서울 도봉구 시루봉로 149-18", lat: 37.6632, lng: 127.0243 },
            { title: "방학동 은행나무 & 원당샘공원", imgs: ["images/bank1.jpg", "images/bank2.jpg"], desc: "수령 500년 이상 된 웅장한 은행나무와 전통 연못이 있는 역사 공원", detail: "서울시 기념물로 지정된 방학동 은행나무와 600년 역사의 원당샘을 복원한 정자·연못이 어우러진 쉼터입니다.", closed: "연중무휴", map: "서울 도봉구 방학로17길 6", lat: 37.6608, lng: 127.0222 },
            { title: "원당마을 한옥도서관", imgs: ["images/hanok.png", "images/hanok2.jpg"], desc: "전통 한옥의 멋을 살려 지은 방학3동 고즈넉한 구립 도서관", detail: "원당샘공원과 김수영문학관 바로 옆에 위치해 있으며, 대청마루와 한옥 창가에서 차분하게 독서와 휴식을 즐길 수 있습니다.", closed: "매주 화요일·법정공휴일 휴관", map: "서울 도봉구 해등로32가길 17", lat: 37.66029, lng: 127.02180 },
            { title: "연산군묘 & 정의공주묘", imgs: ["images/myo.jpg", "images/myo2.jpg"], desc: "조선 제10대 연산군과 세종대왕의 둘째 딸 정의공주의 역사 묘역", detail: "국가사적인 연산군묘와 한글 창제에 기여한 것으로 전해지는 정의공주 묘역이 인접해 있어 역사 산책 코스로 좋습니다.", closed: "매주 월요일 휴관 (연산군묘 기준)", map: "서울 도봉구 방학동 산77", lat: 37.66139, lng: 127.02278 },
            { title: "김수영 문학관", imgs: ["images/kim2.jpg", "images/kim1.jpg"], desc: "자유시인 김수영의 육필 원고와 문학 세계를 기리는 공립 문학관", detail: "시인의 유품과 서재 재현 전시실, 작은 도서관, 옥상 전망 쉼터가 마련되어 있어 무료로 관람할 수 있습니다.", closed: "매주 월요일·공휴일 휴관", map: "서울 도봉구 해등로32길 80", lat: 37.6601, lng: 127.0238 },
            { title: "방학천 & 발바닥공원", imgs: ["images/foot.jpg", "images/banghakcheon.jpg"], desc: "지압 산책로와 생태 연못, 방학천 문화예술거리가 이어지는 힐링 공원", detail: "발바닥 모양을 본뜬 공원 안의 지압길과 생태 연못을 둘러본 뒤 방학천 수변 산책로를 따라 여유롭게 걸을 수 있습니다.", closed: "연중무휴", map: "서울 도봉구 시루봉로 33", lat: 37.6612, lng: 127.0325 },
            { title: "방학동 도깨비시장", imgs: ["images/dokkae.jpg"], desc: "푸짐한 길거리 간식과 정겨운 인심이 살아 있는 도봉구 대표 전통시장", detail: "신선한 식재료부터 떡볶이·족발·전·반찬 등 다양한 먹거리가 모여 있어 장보기와 먹방 코스로 사랑받습니다.", closed: "연중무휴 (점포별 휴무 상이)", map: "서울 도봉구 도당로 85-7", lat: 37.6665, lng: 127.0342 }
        ],
        foods: [
            { title: "홍가네풍천장어", imgs: ["food/풍천장어.jpg"], desc: "살이 도톰하고 튼실한 풍천장어를 직원이 직접 숯불에 구워주는 보양식 맛집", detail: "넓은 주차장과 쾌적한 좌석을 갖추고 있어 가족 모임에 좋으며, 숯불 장어구이와 곤드레나물밥·멸치국수 조합이 인기입니다.", closed: "11:30-21:30 (매주 월요일 휴무, 라스트오더 20시)", map: "서울 도봉구 방학로 290-7", menu: "풍천장어 숯불구이 / 양념구이 / 곤드레나물밥" },
            { title: "공릉동닭한마리", imgs: ["food/공릉동닭한마리.jpg"], desc: "깊고 깔끔한 육수에 부드러운 닭고기, 마무리 칼국수까지 든든한 한 끼", detail: "특제 다대기 양념장과 신선한 부추를 곁들여 먹는 닭한마리 전문점으로, 가족 외식과 보양식으로 인기가 많습니다.", closed: "11:30-21:30 (매주 수요일 휴무, 브레이크 15-16, 라스트오더 20:30)", map: "서울 도봉구 도봉로 683", menu: "닭한마리 / 칼국수 사리 / 죽" },
            { title: "금강산감자탕", imgs: ["food/금강산감자탕.jpg"], desc: "부드러운 등뼈와 구수한 시래기 국물, 놀이방까지 갖춘 24시간 감자탕집", detail: "맵지 않고 깊은 맛의 감자탕·뼈해장국과 넓은 주차장 덕분에 가족 외식이나 야식 장소로 꾸준히 사랑받습니다.", closed: "연중무휴 (24시간 영업)", map: "서울 도봉구 도봉로 669", menu: "감자탕 / 뼈해장국 / 셀프볶음밥" },
            { title: "대문한정식", imgs: ["food/대문한정식.png"], desc: "간장게장·보리굴비 정식과 계절 반찬이 정갈하게 차려지는 전통 한정식", detail: "1988년부터 이어온 방학동 대표 한정식집으로, 주차가 편리하고 상차림이 깔끔해 어르신 모임·가족 식사로 추천합니다.", closed: "매일 11:30-21:00 (브레이크 15-17, 라스트오더 20시)", map: "서울 도봉구 시루봉로 139-6", menu: "간장게장 정식 / 보리굴비 정식 / 한정식 코스" },
            { title: "신서방부대찌개", imgs: ["food/신서방부대찌개.jpg"], desc: "진한 사골 육수에 햄과 사리를 아낌없이 넣은 얼큰한 부대찌개 맛집", detail: "라면·치즈 사리를 추가해 끓여 먹으면 깊은 감칠맛이 살아나 점심·저녁 모두 밥도둑으로 꼽힙니다.", closed: "매일 10:30-20:20 (라스트오더 19:40)", map: "서울 도봉구 방학로 174", menu: "부대찌개 / 라면사리 / 치즈사리" },
            { title: "짱나라24시해장국", imgs: ["food/짱나라.jpg"], desc: "놀라운 가성비의 선지해장국·뼈해장국·순대국을 즐기는 24시 해장국집", detail: "이른 아침부터 늦은 밤까지 시간 제약 없이 들러 뜨끈하고 든든한 국물로 속을 풀 수 있습니다.", closed: "연중무휴 (24시간 영업)", map: "서울 도봉구 방학로6길 20", menu: "선지해장국 / 뼈다귀해장국 / 순대국 / 육개장" },
            { title: "몽상가크레이프", imgs: ["food/몽상가크레이프.jpg"], desc: "바삭한 크렘브륄레와 생크림·신선한 과일이 가득한 방학동 수제 크레이프", detail: "얇고 고소한 버터 반죽에 누텔라·딸기·바나나·커스터드 크림을 듬뿍 넣어 즉석에서 구워내는 인기 디저트 가게입니다.", closed: "12:00-20:00 (매주 월·화 휴무)", map: "서울 도봉구 도봉로143길 30", menu: "크렘브륄레 크레이프 / 누텔라 바나나 / 딸기 생크림" },
            { title: "파인트리스텀프", imgs: ["food/파인트리스텀프.jpg"], desc: "합리적인 가격으로 스테이크와 양식 코스요리를 즐기는 방학3동 숨은 레스토랑", detail: "조용한 산자락 아늑한 공간에서 스프·샐러드·안심 스테이크로 이어지는 코스를 즐길 수 있어 기념일·가족 모임에 좋습니다.", closed: "11:30-21:00 (매주 월요일 휴무, 브레이크 15-17)", map: "서울 도봉구 방학로17길 48", menu: "파인트리 코스 / 소고기 안심 스테이크 / 쉐프스 샐러드" }
        ]
    },
    ssangmun: {
        name: "쌍문동",
        center: [37.6515, 127.0305],
        zoom: 14,
        labelPos: [37.6518, 127.0285],
        polygon: [
            [37.6625, 127.0198], [37.6592, 127.0212], [37.6552, 127.0242],
            [37.6562, 127.0285], [37.6602, 127.0325], [37.6618, 127.0385],
            [37.6628, 127.0442], [37.6442, 127.0342], [37.6480, 127.0265],
            [37.6495, 127.0198], [37.6520, 127.0162], [37.6622, 127.0178]
        ],
        desc: "드라마 <응답하라 1988>과 <오징어 게임>의 배경이 된 곳으로, 정겨운 골목 상권과 북한산·쌍문근린공원의 녹지가 어우러진 주거 중심지입니다.",
        stationHtml: '<span class="mini-badge line-4">4호선</span><strong>쌍문역</strong>',
        spots: [
            { title: "둘리뮤지엄", imgs: ["images/dooly1.jpg", "images/dooly2.jpg", "images/dooly3.jpg"], desc: "쌍문동을 배경으로 한 '아기공룡 둘리' 테마 어린이·가족 체험 박물관", detail: "만화 속 고길동 집과 얼음별 대모험, 3D 영상관, 어린이 도서관까지 온 가족이 함께 체험할 수 있습니다.", closed: "매주 월요일·명절 휴관", map: "서울 도봉구 시루봉로1길 6", lat: 37.6523, lng: 127.0276 },
            { title: "우이천", imgs: ["images/ui.jpg"], desc: "봄철 벚꽃 터널과 사계절 수변 산책로가 아름다운 생태하천", detail: "쌍한교·우이교 일대를 따라 자전거도로와 산책로가 잘 정비되어 있어 가벼운 산책과 야경 감상에 좋습니다.", closed: "연중무휴", map: "서울 도봉구 쌍문동 414-81" },
            { title: "함석헌 기념관", imgs: ["images/ham.jpg", "images/ham2.jpg"], desc: "사상가이자 인권운동가 함석헌 선생이 여생을 보낸 집을 보존한 기념관", detail: "선생의 유품과 '씨알의 소리' 전시실, 유리온실, 열람실이 마련되어 있어 차분하게 둘러보기 좋습니다.", closed: "매주 월요일·공휴일 휴관", map: "서울 도봉구 도봉로123길 33-6", lat: 37.6531, lng: 127.0332 }
        ],
        foods: [
            { title: "버거킹 쌍문점", imgs: ["food/버거킹.jpg"], desc: "불맛 가득한 와퍼와 버거 세트를 편리하게 즐기는 쌍문동 햄버거 매장", detail: "도봉보건소·쌍문동 도당로 변에 위치해 있으며, 다양한 와퍼 메뉴와 사이드를 부담 없이 이용할 수 있습니다.", closed: "연중무휴 (24시간 영업)", map: "서울 도봉구 도당로 6", menu: "와퍼 세트 / 치즈와퍼 / 몬스터와퍼" },
            { title: "사이코우스시", imgs: ["food/사이코우스시.jpg"], desc: "입안에서 부드럽게 녹는 숙성 초밥과 정갈한 일식 메뉴 전문점", detail: "신선한 횟감과 정성스러운 손질로 모둠초밥·사시미 모두 호평받는 쌍문동 인기 스시집입니다.", closed: "매일 11:00-21:50 (라스트오더 21:20)", map: "서울 도봉구 해등로 184", menu: "모둠초밥 / 특초밥 / 사시미" },
            { title: "쌍문동판다쓰", imgs: ["food/판다쓰.jpg"], desc: "불향 가득한 짬뽕과 고슬고슬한 볶음밥·만두가 매력적인 중식 맛집", detail: "깔끔하고 진한 국물의 짬뽕과 푸짐한 중식 요리를 합리적인 가격에 즐길 수 있습니다.", closed: "11:30-22:00 (매주 월요일 휴무, 브레이크 15-17)", map: "서울 도봉구 우이천로24길 49", menu: "짬뽕 / 볶음밥 / 짜장면 / 탕수육" },
            { title: "호호분식", imgs: ["food/호호분식.jpg"], desc: "정의여고 앞 학창시절 추억이 담긴 뚝배기 치즈밥과 옛날 탕수육 맛집", detail: "단짠 양념과 피자치즈가 듬뿍 올라간 치즈밥, 얇은 튀김옷의 탕수육과 모듬강정으로 오래 사랑받는 분식집입니다.", closed: "12:00-20:00 (매달 1번째 일요일 휴무)", map: "서울 도봉구 도봉로121길 32", menu: "치즈밥 / 탕수육 / 모듬강정 / 쫄면" },
            { title: "소문난 보배곱창", imgs: ["food/보배곱창.jpg"], desc: "푸짐한 인심의 야채곱창과 치즈 폭탄 곱창볶음으로 줄 서는 동네 맛집", detail: "도봉구민회관 건너편 골목에 자리한 쌍문동 대표 곱창집으로, 넉넉한 양과 중독성 있는 양념이 일품입니다.", closed: "16:00-23:00 (매주 월·화 휴무)", map: "서울 도봉구 도봉로129길 20", menu: "야채곱창 / 치즈곱창 / 알곱창 / 볶음밥" },
            { title: "숲오", imgs: ["food/숲오.jpg"], desc: "조용히 책 읽기 좋고 반려동물 동반도 가능한 쌍문동 감성 힐링 카페", detail: "우이천 인근 아늑한 분위기에서 향긋한 커피와 디저트를 즐기며 여유롭게 쉬어가기 좋은 공간입니다.", closed: "평일 11-22, 주말 12-22 (매주 월요일 휴무)", map: "서울 도봉구 우이천로48길 12", menu: "커피 / 시그니처 음료 / 디저트" }
        ]
    },
    chang: {
        name: "창동",
        center: [37.6505, 127.0462],
        zoom: 14,
        labelPos: [37.6485, 127.0462],
        polygon: [
            [37.6628, 127.0442], [37.6615, 127.0528], [37.6558, 127.0548],
            [37.6492, 127.0558], [37.6435, 127.0568], [37.6398, 127.0565],
            [37.6438, 127.0522], [37.6410, 127.0485], [37.6328, 127.0448],
            [37.6368, 127.0410], [37.6395, 127.0375], [37.6442, 127.0342]
        ],
        desc: "1·4호선 환승역인 창동역을 중심으로 대규모 아파트 단지와 상권이 밀집해 있으며, 서울아레나 등 복합 문화·경제 거점으로 도약 중인 도봉구의 핵심 지역입니다.",
        stationHtml: '<span class="mini-badge line-1">1호선</span><span class="mini-badge line-4">4호선</span><strong>창동역</strong>',
        spots: [
            { title: "서울아레나", imgs: ["images/arena.jpg"], desc: "최대 2만 8천 명을 수용하는 국내 최대 K-POP 전문 복합 공연장", detail: "대형 음악 전문 공연장과 중형 공연장, 대중음악 지원·상업시설이 함께 조성되는 서울 동북권 문화 랜드마크입니다.", closed: "2027.6 개관 예정", map: "서울 도봉구 창동 1-24", lat: 37.65684, lng: 127.05097 },
            { title: "서울시립사진미술관", imgs: ["images/art.jpg", "images/art2.jpg"], desc: "카메라 조리개를 형상화한 국내 최초 사진 특화 공립미술관", detail: "한국 사진의 역사와 동시대 사진 예술 전시, 암실 교육, 포토라이브러리를 경험할 수 있는 사진 전문 문화공간입니다.", closed: "매주 월요일·1월 1일 휴관", map: "서울 도봉구 마들로13길 68", lat: 37.65553, lng: 127.04885 },
            { title: "서울로봇인공지능과학관", imgs: ["images/ai.jpg", "images/ai2.jpg"], desc: "최신 로봇과 인공지능 기술을 직접 체험하는 국내 최초 전문 과학관", detail: "자율주행·휴머노이드 로봇 전시와 AI 체험 프로그램으로 어린이와 성인 모두 흥미롭게 관람할 수 있습니다.", closed: "매주 월요일·명절 휴관 (사전 예약 권장)", map: "서울 도봉구 마들로13길 56", lat: 37.65552, lng: 127.04944 },
            { title: "아레나X스퀘어", imgs: ["images/x.jpg", "images/x2.jpg"], desc: "1·4호선 창동역과 직결되는 대형 복합쇼핑몰(창동민자역사)", detail: "지하 2층~지상 10층 규모로 식음료·리테일·의류·전문식당가가 어우러져 역세권 쇼핑과 외식을 한 번에 즐길 수 있습니다.", closed: "매장별 운영시간 상이", map: "서울 도봉구 마들로11가길 6-8", lat: 37.6531, lng: 127.0477 },
            { title: "쌍리단길", imgs: ["images/ssang.jpg"], desc: "개성 있는 감성 카페와 브런치 맛집, 소품샵이 모인 핫플레이스 골목", detail: "쌍문역 인근 아담한 주택가 골목마다 디저트 카페와 트렌디한 식당이 모여 있어 데이트 코스로 인기입니다.", closed: "연중무휴 (매장별 휴무 상이)", map: "서울 도봉구 도봉로112길 43" },
            { title: "씨드큐브 창동", imgs: ["images/cube.jpg", "images/cube2.jpg"], desc: "창동역 인근 49층 규모의 청년 창업·업무·상업 복합 랜드마크", detail: "창동 신경제중심지의 핵심 시설로, 다양한 카페·식당가와 청년창업센터, 쾌적한 광장 공간이 조성되어 있습니다.", closed: "매장별 운영시간 상이", map: "서울 도봉구 마들로13길 61", lat: 37.6545, lng: 127.0495 },
            { title: "초안산 근린공원", imgs: ["images/cho1.jpg", "images/cho2.png"], desc: "생태연못·잔디광장·축구장·반려견 놀이터까지 갖춘 대규모 공원", detail: "초안산 자락을 따라 생태공원, 숲 산책로, 인조잔디 축구장·풋살장·배드민턴장 등 다채로운 여가 시설이 모여 있습니다.", closed: "연중무휴 (체육시설 예약제)", map: "서울 도봉구 해등로3길 48-11", lat: 37.64743, lng: 127.04143 }
        ],
        foods: [
            { title: "정식", imgs: ["food/정식1.jpg", "food/정식.jpg", "food/정식2.jpg"], desc: "쌍리단길 골목에서 정성스럽게 끓여내는 담백하고 깊은 맛의 라멘집", detail: "깔끔한 공간에서 정갈한 한 그릇 라멘을 즐길 수 있는 창동 골목 로컬 맛집입니다.", closed: "11:30-21:00 (매주 월요일 휴무, 브레이크 15-17)", map: "서울 도봉구 도봉로112길 27", menu: "라멘 / 덮밥" },
            { title: "유크리", imgs: ["food/유크리.jpg"], desc: "깊은 풍미의 수제 카레와 카라이나폴리탄 파스타가 인기인 감성 식당", detail: "쌍리단길 골목에 자리한 아늑한 식당으로, 세련된 분위기와 정성스러운 요리로 데이트 코스로 사랑받습니다.", closed: "매일 11:20-20:30", map: "서울 도봉구 도봉로114길 46", menu: "수제 카레 / 카라이나폴리탄 파스타" },
            { title: "창동짬뽕", imgs: ["food/창동짬뽕.jpg"], desc: "푸짐한 스페셜짬뽕과 맛대맛 우승 삼선고추간짜장으로 유명한 중식당", detail: "창동역 인근에 자리한 짬뽕 전문점으로, 진한 고기짬뽕·스페셜짬뽕과 미니 등심탕수육 조합이 인기입니다.", closed: "11:30-21:00 (매주 월요일 휴무)", map: "서울 도봉구 노해로63길 84", menu: "스페셜짬뽕 / 삼선고추간짜장 / 고기짬뽕 / 등심탕수육" },
            { title: "중화명가", imgs: ["food/중화명가.jpg"], desc: "푸짐한 중화요리와 식사 메뉴를 즐길 수 있는 창동 동네 중식당", detail: "해등로 인근에 위치한 중식 전문점으로, 기본 짜장·짬뽕과 다양한 중화요리를 맛볼 수 있습니다.", closed: "10:30-22:30 (매주 월요일 휴무)", map: "서울 도봉구 해등로 133-17", menu: "짜장면 / 짬뽕 / 탕수육" },
            { title: "마쯔무라돈까스", imgs: ["food/마쯔무라.jpg"], desc: "두툼하고 바삭한 일식 돈까스와 살얼음 냉모밀 조합의 줄 서는 맛집", detail: "창동역을 대표하는 웨이팅 돈까스 명가로, 촉촉한 육즙의 히레·로스까스와 냉모밀 세트가 대표 메뉴입니다.", closed: "10:00-18:00 (매주 일,월 휴무)", map: "서울 도봉구 노해로63길 84", menu: "로스까스 / 히레까스 / 치즈까스 / 냉모밀" },
            { title: "미스터빽실장", imgs: ["food/빽실장.jpg"], desc: "신선한 광어·우럭·연어 활어회를 합리적인 가격에 즐기는 가성비 횟집", detail: "쌍문역 2번 출구 인근에서 새벽 2시까지 운영해 모임 장소로 인기가 높으며, 점심 회정식과 계절 방어도 호평받습니다.", closed: "월화수목 11:00-02:00, 금토일 11:00-04:00", map: "서울 도봉구 도봉로 458", menu: "광어·우럭·연어 모둠회 / 점심 회정식 / 해산물" },
            { title: "세종라멘", imgs: ["food/세종라멘.jpg"], desc: "진한 돈코츠·미소라멘과 불향 가득한 마제소바를 즐기는 혼밥 추천 라멘집", detail: "따뜻한 바 좌석과 테이블이 갖춰져 있으며, 부드러운 차슈와 진한 육수의 라멘·차슈동이 인기입니다.", closed: "매일 11:00-21:00", map: "서울 도봉구 도봉로114길 43", menu: "돈코츠라멘 / 미소라멘 / 마제소바 / 차슈동" },
            { title: "스마일닭강정", imgs: ["food/스마일닭강정.jpg"], desc: "백종원의 골목식당 출연, 얇고 바삭한 튀김옷의 마늘간장 닭강정 맛집", detail: "단맵단짠 매력의 고추마늘간장 닭강정과 깔끔한 홀·포장 운영으로 초안산 나들이 간식으로도 인기입니다.", closed: "매일 12:00-22:00", map: "서울 도봉구 노해로 269", menu: "고추마늘간장닭강정 / 마늘간장닭강정 / 쯔란마라닭강정" },
            { title: "스시혼", imgs: ["food/스시혼.jpg"], desc: "두툼한 제철 회를 얹은 모둠초밥과 연어롤로 오래 사랑받는 스시집", detail: "쌍문역 2번 출구 인근에 위치해 있으며, 신선한 네타와 가성비 좋은 초밥 구성으로 대기 손님이 많은 곳입니다.", closed: "11:30-21:30 (매주 월요일 휴무, 브레이크 14-17)", map: "서울 도봉구 도봉로110길 10", menu: "모둠초밥 / 특선초밥 / 연어롤" },
            { title: "톤톤", imgs: ["food/톤톤.jpg"], desc: "바삭한 튀김옷과 촉촉한 육즙이 살아 있는 창동 로컬 돈카츠 전문점", detail: "탄탄한 기본기의 돈카츠와 편안한 분위기로 동네 단골들의 재방문율이 높은 식당입니다.", closed: "11:00-20:30 (매주 일요일 휴무)", map: "서울 도봉구 도봉로110길 80", menu: "돈카츠 / 정식 메뉴" },
            { title: "창동 할머니토스트", imgs: ["food/할머니토스트.jpg"], desc: "창동 골목시장 안에서 대를 이어 사랑받는 달콤바삭한 추억의 옛날 토스트", detail: "양배추 계란 패티와 특제 소스가 어우러진 창동 명물 간식으로, 현재는 창동 골목시장 안에서 운영 중입니다.", closed: "11:00-20:00 (매주 수요일 휴무)", map: "서울 도봉구 덕릉로60다길 15", menu: "옛날토스트 / 치즈토스트 / 햄치즈토스트" },
            { title: "후타츠", imgs: ["food/후타츠.jpg"], desc: "토치로 구운 차슈를 얹은 마제소바와 아부라소바로 줄 서는 일식당", detail: "다찌 좌석 중심의 일본 현지 감성 공간으로, 면을 다 먹은 뒤 무료 밥(오이메시)까지 비벼 먹는 재미가 있습니다.", closed: "매일 11:30-21:30 (브레이크 15:00-16:30)", map: "서울 도봉구 도봉로110길 9", menu: "마제소바 / 아부라소바" },
            { title: "정담초밥 창동점", imgs: ["food/정담초밥.jpg"], desc: "가지튀김 초밥·소고기 묵은지 초밥 등 개성 있는 메뉴가 인기인 초밥집", detail: "신선한 회와 알찬 커플·모둠 세트, 따뜻한 우동까지 가성비와 퀄리티를 모두 잡은 창동 초밥 맛집입니다.", closed: "매일 11:30-22:00 (브레이크 15-17)", map: "서울 도봉구 도봉로 588", menu: "모둠초밥 / 가지튀김 초밥 / 소고기 묵은지 초밥" },
            { title: "링링", imgs: ["food/링링.jpg"], desc: "호텔·미슐랭 출신 20년 경력 셰프가 운영하는 쌍리단길 모던 중식당", detail: "XO해물볶음밥과 차돌짬뽕·꿔바로우·유린기가 대표 메뉴이며, 깔끔한 우드 인테리어로 모임에 잘 어울립니다.", closed: "12:00-22:00 (매주 화요일 휴무, 브레이크 15:00-17:30)", map: "서울 도봉구 도봉로112길 27", menu: "XO볶음밥 / 차돌짬뽕 / 꿔바로우 / 크림새우" },
            { title: "면장우동", imgs: ["food/면장우동.png"], desc: "매일 직접 뽑는 쫄깃한 자가제면 면발이 일품인 쌍문역 인근 우동 명가", detail: "탱글한 냉우동(에비텐·치쿠타마텐 붓가께)과 깊은 국물의 따뜻한 우동으로 점심마다 만석을 이루는 곳입니다.", closed: "11:30-20:30 (매주 월,화 휴무)", map: "서울 도봉구 도봉로118길 10", menu: "에비텐 붓가께 / 치쿠타마텐 붓가께 / 기츠네우동" }
        ]
    }
};

const extraData = {
    fest1: { category: "축제", badge: "도봉구 중랑천변", title: "정월대보름 한마당", imgs: ["images/moon1.jpg", "images/moon2.jpg"], desc: "길놀이·풍물놀이·달집태우기·불꽃놀이·민속놀이 체험마당", detail: "매년 정월대보름 도봉구청 인근 중랑천변에서 구민의 안녕을 기원하며 달집태우기와 불꽃놀이, 전통 공연을 함께 즐기는 축제입니다.", closed: "매년 음력 1월 15일 개최", map: "서울 도봉구 도봉동 중랑천변 일대", lat: 37.6698, lng: 127.0496 },
    fest2: { category: "축제", badge: "도봉구 방학천", title: "도봉구 등축제", imgs: ["images/fes1.jpg", "images/fes2.jpg"], desc: "전통 한지등·빛 조형물 전시, 문화체험, 야간 음악회", detail: "매년 10월 방학천 일대에서 6일간 열리며, 화려한 한지등과 빛 전시, 야간 버스킹을 즐길 수 있는 도봉구 대표 야간 축제입니다.", closed: "매년 10월 중 (6일간 운영)", map: "서울 도봉구 도봉로143길 32", lat: 37.6632, lng: 127.0418 },
    fest3: { category: "축제", badge: "방학동 원당샘공원", title: "도봉한글잔치 & 글짓기·그림그리기 대회", imgs: ["images/han4.jpg", "images/han1.jpg", "images/han3.jpg", "images/han2.jpg"], desc: "한글 전시·공연·체험 부스 및 글짓기·그림그리기 대회", detail: "한글날을 기념해 정의공주묘 인근 원당샘공원에서 열리며, 온 가족이 참여하는 한글 문화 체험과 백일장이 진행됩니다.", closed: "매년 10월 9일 한글날 개최", map: "서울 도봉구 방학동 544-3", lat: 37.6608, lng: 127.0222 },
    stay1: { category: "숙박", badge: "창동역 도보 4분", title: "창동 론스타", imgs: ["hotel/1.webp", "hotel/11.webp"], desc: "창동역 1번 출구 인근, 교통과 주변 먹거리 접근성이 뛰어난 역세권 숙소", detail: "지하철 1·4호선 환승역인 창동역에서 도보 4분 거리로 서울 도심과 도봉구 전역을 이동하기 편리합니다.", map: "서울 도봉구 마들로11길 37", lat: 37.6512, lng: 127.0491 },
    stay2: { category: "숙박", badge: "창동역 도보 5분", title: "창동 호텔99프레스티지", imgs: ["hotel/2.webp", "hotel/22.webp", "hotel/222.webp", "hotel/2222.webp"], desc: "무료 주차와 대형 TV·OTT를 갖춘 깔끔한 창동역 인근 호텔", detail: "창동역 1번 출구 도보 5분 거리에 위치해 있으며, 쾌적한 객실 컨디션과 넉넉한 주차 공간을 제공합니다.", map: "서울 도봉구 마들로11길 29", lat: 37.6506, lng: 127.0493 },
    stay3: { category: "숙박", badge: "방학역 도보 2분 / 2성급", title: "도봉 Hotel BAY 204", imgs: ["hotel/3.webp", "hotel/33.webp"], desc: "방학역·도봉구청 바로 앞, 도봉산 전망을 갖춘 2성급 부티크 호텔", detail: "1호선 방학역에서 도보 2분 거리로 접근성이 뛰어나며, 무료 주차장과 깔끔한 비즈니스 객실을 운영합니다.", map: "서울 도봉구 도봉로 710", lat: 37.6672, lng: 127.0434 },
    stay4: { category: "숙박", badge: "도봉산역 도보 8분", title: "도봉 더데이 호텔", imgs: ["hotel/4.webp", "hotel/44.webp"], desc: "도봉산역과 서울창포원 인근, 산행 여행객에게 편리한 주차 지원 호텔", detail: "도봉산 등산로나 서울창포원 방문 시 머물기 좋은 위치로, 여유로운 주차와 깔끔한 휴식 공간을 제공합니다.", map: "서울 도봉구 도봉로 903", lat: 37.6852, lng: 127.0454 },
    stay5: { category: "숙박", badge: "창동역 도보 5분", title: "창동 위르 호텔-Werrr HOTEL", imgs: ["hotel/5.webp", "hotel/55.webp"], desc: "스타일러·스파 등 편의시설을 갖춘 창동역 인기 부티크 호텔", detail: "창동역 1번 출구 인근 먹자골목과 가까워 식사와 휴식을 함께 해결하기 좋은 쾌적한 숙소입니다.", map: "서울 도봉구 마들로11길 35", lat: 37.6510, lng: 127.0492 },
    stay6: { category: "숙박", badge: "방학역 도보 6분", title: "도봉 럭스", imgs: ["hotel/6.webp", "hotel/66.webp"], desc: "방학역과 도봉역 사이 대로변에 위치한 무료 주차·OTT 지원 숙소", detail: "도봉로 대로변에 있어 대중교통과 자차 이용 모두 편리하며, 깔끔하게 관리된 객실을 합리적으로 이용할 수 있습니다.", map: "서울 도봉구 도봉로 739", lat: 37.6703, lng: 127.0439 },
    stay7: { category: "숙박", badge: "도봉역 도보 5분", title: "도봉 도봉산모텔", imgs: ["hotel/7.webp"], desc: "도봉역 도보 5분 거리에 자리한 부담 없는 가성비 숙소", detail: "1호선 도봉역과 도봉산역 사이에 위치해 도봉산 나들이나 인근 일정 시 실속 있게 머물기 좋습니다.", map: "서울 도봉구 도봉로 867", lat: 37.6820, lng: 127.0454 },
    stay8: { category: "숙박", badge: "창동역 도보 2분", title: "창동 아레나514 호텔", imgs: ["hotel/8.webp"], desc: "창동역 1번 출구 도보 2분, 서울아레나 인접 초역세권 호텔", detail: "창동역 바로 앞 마들로11가길에 자리해 이동이 매우 편리하며, 무료 주차와 깔끔한 객실을 제공합니다.", map: "서울 도봉구 마들로11가길 13-7", lat: 37.6525, lng: 127.0490 }
};

let wishList = [];
let modalImages = [];
let modalImgIndex = 0;
let currentModalItem = null;
let currentModalState = null;
let modalStack = [];
let currentDongKey = null;
let currentPlaceFilter = "all";
let dongMiniMap = null;
let dongPolygons = {};
let activeModalMap = null;
let currentBusData = null;
let subwayZoomPct = 100;
let globalSearchResults = [];
let transitPlacesCache = [];
let currentOdsayResult = null;

function getCache(storageKey, key) {
    try {
        const all = JSON.parse(localStorage.getItem(storageKey) || "{}");
        return all[key] || null;
    } catch (e) { return null; }
}

function setCache(storageKey, key, val) {
    try {
        const all = JSON.parse(localStorage.getItem(storageKey) || "{}");
        all[key] = val;
        localStorage.setItem(storageKey, JSON.stringify(all));
    } catch (e) {}
}

function cleanAddressForGeocode(rawAddr) {
    if (!rawAddr) return "";
    const addr = String(rawAddr).replace(/\(.*?\)/g, "").trim();
    if (addr.includes("일대") || addr.includes("인근") || !/\d/.test(addr)) return "";
    return addr;
}

function resolvePlaceCoords(item) {
    return new Promise((resolve) => {
        const fallback = (item.lat && item.lng) ? { lat: item.lat, lng: item.lng } : null;
        const cleanAddr = cleanAddressForGeocode(item.map);
        if (!cleanAddr) return resolve(fallback);

        const cached = getCache(GEO_CACHE_KEY, cleanAddr);
        if (cached && cached.lat && cached.lng) {
            item.lat = cached.lat;
            item.lng = cached.lng;
            return resolve(cached);
        }

        fetch(`${WORKER_URL}?type=geocode&query=${encodeURIComponent(cleanAddr)}`)
            .then((res) => res.json())
            .then((data) => {
                if (data.addresses && data.addresses.length > 0) {
                    const lat = parseFloat(data.addresses[0].y);
                    const lng = parseFloat(data.addresses[0].x);
                    if (!isNaN(lat) && !isNaN(lng)) {
                        const coords = { lat, lng };
                        item.lat = lat;
                        item.lng = lng;
                        setCache(GEO_CACHE_KEY, cleanAddr, coords);
                        return resolve(coords);
                    }
                }
                resolve(fallback);
            })
            .catch(() => resolve(fallback));
    });
}

function getDistanceMeters(lat1, lng1, lat2, lng2) {
    const R = 6371000;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) ** 2 +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLng / 2) ** 2;
    return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

function getCatBadgeClass(cat) {
    if (cat === "맛집") return "food-badge";
    if (cat === "축제") return "fest-badge";
    if (cat === "숙박") return "stay-badge";
    if (cat === "교통") return "gray-badge";
    return "spot-badge";
}

function handleImgError(imgEl, label, cat) {
    imgEl.onerror = null;
    const styles = {
        "맛집": ["%23fff3e6", "%23c2410c", "food 폴더에 사진을 넣어주세요"],
        "축제": ["%23f5ebff", "%237e22ce", "images 폴더에 사진을 넣어주세요"],
        "숙박": ["%23e6f4fe", "%230369a1", "hotel 폴더에 사진을 넣어주세요"]
    };
    const [bg, fg, hint] = styles[cat] || ["%23e8f5ee", "%231b4332", "images 폴더에 사진을 넣어주세요"];
    const safe = encodeURIComponent(label);
    const safeHint = encodeURIComponent(hint);
    imgEl.src = `data:image/svg+xml;charset=utf-8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='360'><rect width='100%25' height='100%25' fill='${bg}'/><text x='50%25' y='47%25' dominant-baseline='middle' text-anchor='middle' fill='${fg}' font-family='sans-serif' font-size='26' font-weight='bold'>${safe}</text><text x='50%25' y='62%25' dominant-baseline='middle' text-anchor='middle' fill='%2364748b' font-family='sans-serif' font-size='14'>${safeHint}</text></svg>`;
}

function openTraffic(url) {
    window.open(url, "_blank", "width=1000, height=700");
}

function showTab(tabName, clickedBtn) {
    ["home", "festival", "stay", "traffic", "search", "wish"].forEach((id) => {
        document.getElementById(id + "Section").style.display = (id === tabName) ? "block" : "none";
    });
    document.querySelectorAll(".menu-btn").forEach((btn) => btn.classList.remove("active"));
    clickedBtn.classList.add("active");

    if (tabName === "wish") renderWishList();
    else updateWishButtons();

    if (tabName === "search") {
        setTimeout(() => document.getElementById("globalSearchInput").focus(), 50);
    }
}

function renderDongSvg() {
    const svg = document.getElementById("dobongSvg");
    const keys = Object.keys(dongData);
    let minLat = 999, maxLat = -999, minLng = 999, maxLng = -999;

    keys.forEach((k) => {
        dongData[k].polygon.forEach(([lat, lng]) => {
            minLat = Math.min(minLat, lat); maxLat = Math.max(maxLat, lat);
            minLng = Math.min(minLng, lng); maxLng = Math.max(maxLng, lng);
        });
    });

    const cosLat = Math.cos(37.67 * Math.PI / 180);
    const widthDeg = (maxLng - minLng) * cosLat;
    const heightDeg = maxLat - minLat;
    const pad = 26;
    const scale = Math.min((360 - pad * 2) / widthDeg, (540 - pad * 2) / heightDeg);
    const offsetX = (360 - widthDeg * scale) / 2;
    const offsetY = (540 - heightDeg * scale) / 2;
    const toXY = (lat, lng) => [(offsetX + (lng - minLng) * cosLat * scale).toFixed(1), (offsetY + (maxLat - lat) * scale).toFixed(1)];

    svg.innerHTML = keys.map((key) => {
        const info = dongData[key];
        const d = info.polygon.map(([lat, lng], idx) => {
            const [x, y] = toXY(lat, lng);
            return `${idx === 0 ? "M" : "L"} ${x},${y}`;
        }).join(" ") + " Z";
        const [lx, ly] = toXY(info.labelPos[0], info.labelPos[1]);
        return `<g id="svg-${key}" class="dong-region" onclick="selectDong('${key}')"><path d="${d}"/><text x="${lx}" y="${ly}">${info.name}</text></g>`;
    }).join("");
}

function initDongMiniMap() {
    if (typeof naver === "undefined") return;
    dongMiniMap = new naver.maps.Map("dongMiniMap", {
        center: new naver.maps.LatLng(37.6660, 127.0360),
        zoom: 12,
        zoomControl: true,
        zoomControlOptions: { position: naver.maps.Position.TOP_RIGHT, style: naver.maps.ZoomControlStyle.SMALL }
    });

    Object.keys(dongData).forEach((key) => {
        const path = dongData[key].polygon.map(([lat, lng]) => new naver.maps.LatLng(lat, lng));
        const poly = new naver.maps.Polygon({
            map: dongMiniMap, paths: path,
            fillColor: "#52b788", fillOpacity: 0.12, strokeColor: "#64748b", strokeOpacity: 0.6, strokeWeight: 1.5, clickable: true
        });
        naver.maps.Event.addListener(poly, "click", () => selectDong(key));
        dongPolygons[key] = poly;
    });
}

function updateDongMiniMap(selectedKey) {
    if (typeof naver === "undefined") return;
    if (!dongMiniMap) initDongMiniMap();

    Object.keys(dongPolygons).forEach((key) => {
        const isSel = key === selectedKey;
        dongPolygons[key].setOptions({
            fillColor: isSel ? "#1b4332" : "#52b788",
            fillOpacity: isSel ? 0.24 : 0.06,
            strokeColor: isSel ? "#1b4332" : "#94a3b8",
            strokeOpacity: isSel ? 0.95 : 0.45,
            strokeWeight: isSel ? 3 : 1.5,
            zIndex: isSel ? 10 : 1
        });
    });

    const info = dongData[selectedKey];
    dongMiniMap.morph(new naver.maps.LatLng(info.center[0], info.center[1]), info.zoom);
}

function selectDong(dongKey) {
    currentDongKey = dongKey;
    currentPlaceFilter = "all";
    const info = dongData[dongKey];

    document.querySelectorAll(".dong-region").forEach((el) => el.setAttribute("class", "dong-region"));
    const selectedEl = document.getElementById("svg-" + dongKey);
    if (selectedEl) {
        selectedEl.setAttribute("class", "dong-region selected");
        selectedEl.parentNode.appendChild(selectedEl);
    }

    document.getElementById("dongTitle").innerText = info.name;
    document.getElementById("dongStations").innerHTML = info.stationHtml;
    document.getElementById("dongDesc").innerText = info.desc;
    document.getElementById("placeSectionTitle").innerText = `${info.name} 가볼만한 곳 · 맛집`;
    document.getElementById("spotFilterBtn").innerText = `가볼만한 곳 (${info.spots.length})`;
    document.getElementById("foodFilterBtn").innerText = `맛집 (${info.foods.length})`;

    document.querySelectorAll("#placeFilterBar .filter-btn").forEach((btn, i) => btn.classList.toggle("active", i === 0));

    updateDongMiniMap(dongKey);
    renderPlacesGrid();
}

function filterPlaces(type, clickedBtn) {
    if (!currentDongKey) return;
    currentPlaceFilter = type;
    document.querySelectorAll("#placeFilterBar .filter-btn").forEach((btn) => btn.classList.remove("active"));
    clickedBtn.classList.add("active");
    renderPlacesGrid();
}

function buildCardHtml({ item, badgeText, cat, metaText, cardClick, wishClick }) {
    const badgeCls = getCatBadgeClass(cat);
    const safeTitle = item.title.replace(/'/g, "");
    const metaHtml = metaText ? `<div class="card-meta-line">${metaText}</div>` : "";
    return `
        <div class="grid-card" onclick="${cardClick}">
            <div class="card-thumb">
                <img src="${item.imgs[0]}" alt="${item.title}" onerror="handleImgError(this, '${safeTitle}', '${cat}')">
                <span class="card-cat-badge ${badgeCls}">${badgeText}</span>
                <button class="wish-btn card-wish-btn" value="${item.title}" onclick="${wishClick}">♡</button>
            </div>
            <div class="card-body">
                <h3>${item.title}</h3>
                <p>${item.desc}</p>
                ${metaHtml}
            </div>
        </div>`;
}

function buildTrafficCardHtml(it) {
    const wTitle = it.wishTitle || `${it.badge} 버스`;
    const actionBtn = it.kind === "subway"
        ? `<button class="live-btn" onclick="openSubwayLive('${it.badge}', ${JSON.stringify(it.stations).replace(/"/g, "'")}, '${it.sid}', '${it.url}')">실시간 도착</button>`
        : `<button class="live-btn" onclick="openBusLive('${it.busNo}', 'https://map.naver.com/p/search/서울+${encodeURIComponent(it.busNo)}+버스')">실시간 노선</button>`;
    return `
        <div class="traffic-card">
            <div class="traffic-left">
                <span class="line-badge ${it.cls}">${it.badge}</span>
                <div class="traffic-info"><h4>${it.name}</h4><p>${it.desc}</p></div>
            </div>
            <div class="traffic-actions">
                ${actionBtn}
                <button class="wish-btn" value="${wTitle}" onclick="toggleTrafficWish('${wTitle}', '${it.desc}')">♡ 찜하기</button>
            </div>
        </div>`;
}

function renderPlacesGrid() {
    const info = dongData[currentDongKey];
    let html = "";

    if (currentPlaceFilter === "all" || currentPlaceFilter === "spots") {
        info.spots.forEach((s, i) => {
            html += buildCardHtml({
                item: s, badgeText: "가볼만한 곳", cat: "가볼만한 곳",
                metaText: `🕒 ${s.closed || "연중무휴 (방문 전 확인)"}`,
                cardClick: `openDongModal('${currentDongKey}', 'spots', ${i})`,
                wishClick: `toggleDongWish(event, '${currentDongKey}', 'spots', ${i})`
            });
        });
    }
    if (currentPlaceFilter === "all" || currentPlaceFilter === "foods") {
        info.foods.forEach((f, i) => {
            html += buildCardHtml({
                item: f, badgeText: "맛집", cat: "맛집",
                metaText: `🕒 ${f.closed || "방문 전 운영시간 확인"}`,
                cardClick: `openDongModal('${currentDongKey}', 'foods', ${i})`,
                wishClick: `toggleDongWish(event, '${currentDongKey}', 'foods', ${i})`
            });
        });
    }

    document.getElementById("placesGrid").innerHTML = html;
    updateWishButtons();
}

function renderExtraSections() {
    let festHtml = "";
    let stayHtml = "";

    Object.keys(extraData).forEach((key) => {
        const item = extraData[key];
        if (item.category === "축제") {
            festHtml += buildCardHtml({
                item, badgeText: item.badge, cat: "축제",
                metaText: item.closed ? `🕒 ${item.closed}` : "",
                cardClick: `openExtraModal('${key}')`,
                wishClick: `toggleExtraWish(event, '${key}')`
            });
        } else if (item.category === "숙박") {
            stayHtml += buildCardHtml({
                item, badgeText: item.badge, cat: "숙박",
                metaText: "",
                cardClick: `openExtraModal('${key}')`,
                wishClick: `toggleExtraWish(event, '${key}')`
            });
        }
    });

    document.getElementById("festivalGrid").innerHTML = festHtml;
    document.getElementById("stayGrid").innerHTML = stayHtml;
}

function renderTrafficSections() {
    document.getElementById("trafficListArea").innerHTML = trafficGroups.map((grp) => `
        <div id="group-${grp.id}" class="traffic-group">
            <div class="group-header"><h3 class="sub-heading">${grp.title}</h3><div class="fare-bar">${grp.fare}</div></div>
            ${grp.items.map(buildTrafficCardHtml).join("")}
        </div>`).join("");
}

function filterTraffic(type, clickedBtn) {
    document.querySelectorAll(".traffic-group").forEach((g) => {
        g.style.display = (type === "all" || g.id === "group-" + type) ? "block" : "none";
    });
    document.querySelectorAll("#trafficSection .filter-btn").forEach((b) => b.classList.remove("active"));
    clickedBtn.classList.add("active");
}

function searchCustomBus() {
    const val = document.getElementById("busSearchInput").value.trim().replace(/번$/, "");
    if (!val) return alert("조회할 버스 번호를 입력해 주세요. (예: 140, A160, 8101, 도봉01)");
    openBusLive(val, `https://map.naver.com/p/search/서울+${encodeURIComponent(val)}+버스`);
}

function pushModalHistory(nextState, isBack) {
    const isVisible = document.getElementById("detailModal").style.display === "flex";
    if (!isBack) {
        if (isVisible && currentModalState) modalStack.push(currentModalState);
        else modalStack = [];
    }
    currentModalState = nextState;
    document.getElementById("modalBackBtn").style.display = modalStack.length > 0 ? "inline-block" : "none";
    document.getElementById("modalBox").className = nextState.type === "routeMap" ? "modal-box wide-modal" : "modal-box";
}

function closeModal() {
    if (modalStack.length > 0) {
        const prev = modalStack.pop();
        if (prev.type === "place") openModal(prev.item, true);
        else if (prev.type === "subway") openSubwayLive(prev.titleLabel, prev.stations, prev.targetSubwayId, prev.fallbackUrl, true);
        else if (prev.type === "bus") openBusLive(prev.busNo, prev.fallbackUrl, true);
        else if (prev.type === "routeMap") openRouteModal(true);
        return;
    }
    currentModalState = null;
    document.getElementById("detailModal").style.display = "none";
}

function openDongModal(dongKey, type, idx) {
    const info = dongData[dongKey];
    const item = info[type][idx];
    item.dongName = info.name;
    item.category = type === "foods" ? "맛집" : "가볼만한 곳";
    openModal(item);
}

function openExtraModal(key) { openModal(extraData[key]); }

function openWishModal(index) {
    if (wishList[index].category === "교통") return;
    openModal(wishList[index]);
}

function openModal(item, isBack) {
    pushModalHistory({ type: "place", item }, isBack);
    currentModalItem = item;
    document.getElementById("modalTitle").innerText = item.title;
    document.getElementById("modalDesc").innerText = item.detail || item.desc;
    document.getElementById("modalTransitArea").innerHTML = "";

    const modalWishBtn = document.getElementById("modalWishBtn");
    modalWishBtn.style.display = "inline-block";
    modalWishBtn.value = item.title;
    updateWishButtons();

    if (item.imgs && item.imgs.length > 0) {
        modalImages = item.imgs;
        modalImgIndex = 0;
        document.getElementById("modalSlider").style.display = "block";
        updateModalImage();
    } else {
        document.getElementById("modalSlider").style.display = "none";
    }

    const naverPlaceUrl = `https://map.naver.com/p/search/${encodeURIComponent("도봉구 " + item.title)}`;
    const naverSearchUrl = `https://search.naver.com/search.naver?query=${encodeURIComponent("도봉구 " + item.title)}`;
    const yeogiUrl = `https://www.yeogi.com/domestic-accommodations?keyword=${encodeURIComponent(item.title)}`;
    const isStay = item.category === "숙박";
    const isFest = item.category === "축제";
    const naverTargetUrl = isFest ? naverSearchUrl : naverPlaceUrl;

    let extraHtml = "";
    if (item.closed && !isStay) {
        extraHtml += `
            <div class="modal-sub-box">
                <div class="sub-box-head">
                    <h4>${isFest ? "개최 일정 안내" : "운영 · 휴무 안내"}</h4>
                    <button class="inline-ext-btn" onclick="openTraffic('${naverTargetUrl}')">네이버로 보기 ↗</button>
                </div>
                <p style="margin:0;">🕒 ${item.closed}</p>
            </div>`;
    }
    if (item.menu) {
        extraHtml += `<div class="modal-sub-box"><h4>대표 메뉴</h4><p style="margin:0;">🍽️ ${item.menu}</p></div>`;
    }
    document.getElementById("modalExtra").innerHTML = extraHtml;

    const hasLoc = Boolean(item.map || (item.lat && item.lng));
    let mapHtml = "";
    if (hasLoc) {
        let mapBtns = "";
        if (isStay) {
            mapBtns = `
                <div class="inline-ext-group">
                    <button class="inline-ext-btn" onclick="openTraffic('${naverPlaceUrl}')">네이버로 보기 ↗</button>
                    <button class="inline-ext-btn yeogi" onclick="openTraffic('${yeogiUrl}')">여기어때에서 보기 ↗</button>
                </div>`;
        } else if (!item.closed) {
            mapBtns = `<button class="inline-ext-btn" onclick="openTraffic('${naverTargetUrl}')">네이버로 보기 ↗</button>`;
        }
        mapHtml = `
            <div class="modal-sub-box">
                <div class="sub-box-head"><h4>위치 안내</h4>${mapBtns}</div>
                ${item.map ? `<p style="margin:0 0 6px 0;">📍 ${item.map}</p>` : ""}
                <div id="modalNaverMap" style="display:flex;align-items:center;justify-content:center;color:#64748b;font-size:13px;">정확한 위치 불러오는 중...</div>
            </div>`;
    }
    document.getElementById("modalMapArea").innerHTML = mapHtml;
    document.getElementById("detailModal").style.display = "flex";

    if (hasLoc) {
        resolvePlaceCoords(item).then((coords) => {
            if (currentModalItem !== item) return;
            const mapEl = document.getElementById("modalNaverMap");
            if (!coords) {
                if (mapEl) mapEl.innerText = "좌표를 찾을 수 없는 주소입니다.";
                return;
            }
            if (typeof naver !== "undefined") {
                if (mapEl) mapEl.innerHTML = "";
                const pos = new naver.maps.LatLng(coords.lat, coords.lng);
                activeModalMap = new naver.maps.Map("modalNaverMap", { center: pos, zoom: 16 });
                new naver.maps.Marker({ position: pos, map: activeModalMap, zIndex: 100 });
            }
            loadNearbyTransit(coords.lat, coords.lng);
        });
    }
}

function updateModalImage() {
    const imgEl = document.getElementById("modalImg");
    const cat = currentModalItem ? currentModalItem.category : "가볼만한 곳";
    imgEl.onerror = () => handleImgError(imgEl, currentModalItem ? currentModalItem.title : "이미지", cat);
    imgEl.src = modalImages[modalImgIndex];
    document.getElementById("imgCounter").innerText = `${modalImgIndex + 1} / ${modalImages.length}`;
    document.getElementById("sliderControls").style.display = modalImages.length <= 1 ? "none" : "block";
}

function prevImg() { modalImgIndex = (modalImgIndex - 1 + modalImages.length) % modalImages.length; updateModalImage(); }
function nextImg() { modalImgIndex = (modalImgIndex + 1) % modalImages.length; updateModalImage(); }

function zoomSubwayMap(delta) {
    subwayZoomPct = delta === 0 ? 100 : Math.max(100, Math.min(300, subwayZoomPct + delta));
    const img = document.getElementById("subwayMapImg");
    if (img) img.style.width = subwayZoomPct + "%";
    const lbl = document.getElementById("subwayZoomLabel");
    if (lbl) lbl.innerText = subwayZoomPct + "%";
}

function openRouteModal(isBack) {
    pushModalHistory({ type: "routeMap" }, isBack);
    currentModalItem = { isRouteMap: true };
    subwayZoomPct = 100;
    document.getElementById("modalTitle").innerText = "수도권 전체 지하철 노선도";
    document.getElementById("modalWishBtn").style.display = "none";
    document.getElementById("modalSlider").style.display = "none";
    document.getElementById("modalDesc").innerText = "도봉구는 1호선(창동·방학·도봉·도봉산), 4호선(쌍문·창동), 7호선(도봉산)이 지납니다.";
    document.getElementById("modalTransitArea").innerHTML = "";
    document.getElementById("modalMapArea").innerHTML = "";
    document.getElementById("modalExtra").innerHTML = `
        <div class="subway-zoom-bar">
            <div class="subway-zoom-btns">
                <button class="slide-btn" onclick="zoomSubwayMap(-50)">－ 축소</button>
                <span id="subwayZoomLabel" style="font-size:13px;font-weight:700;">100%</span>
                <button class="slide-btn" onclick="zoomSubwayMap(50)">＋ 확대</button>
                <button class="slide-btn" onclick="zoomSubwayMap(0)">원본 크기</button>
            </div>
            <button class="transit-link-btn" onclick="window.open(document.getElementById('subwayMapImg').src, '_blank')">새 창에서 크게 보기</button>
        </div>
        <div class="subway-map-viewport">
            <img id="subwayMapImg" src="images/subway_map.png" alt="수도권 지하철 노선도"
                onclick="zoomSubwayMap(subwayZoomPct < 200 ? 50 : -100)"
                onerror="handleImgError(this, 'images/subway_map.png 파일을 확인하세요', '가볼만한 곳')">
        </div>`;
    document.getElementById("detailModal").style.display = "flex";
}

function loadNearbyTransit(lat, lng) {
    const area = document.getElementById("modalTransitArea");
    let nearest = dobongStations[0];
    let minDist = getDistanceMeters(lat, lng, nearest.lat, nearest.lng);

    dobongStations.forEach((st) => {
        const d = getDistanceMeters(lat, lng, st.lat, st.lng);
        if (d < minDist) { minDist = d; nearest = st; }
    });

    const badgesHtml = nearest.lines.map((l) => `<span class="mini-badge ${l.cls}">${l.label}</span>`).join("");
    const lineNames = nearest.lines.map((l) => l.label).join("·");
    const walkMin = Math.max(1, Math.round(minDist / 65));
    const cleanStation = nearest.name.replace("역", "");

    area.innerHTML = `
        <div class="modal-sub-box">
            <h4>근처 지하철 · 버스 정류장 (클릭 시 실시간 도착 확인)</h4>
            <div class="nearby-row">
                <strong>가장 가까운 역:</strong> ${badgesHtml}
                <button class="nearby-link-btn" onclick="openSubwayLive('${nearest.name} (${lineNames})', ['${cleanStation}'], 'ALL', 'https://map.naver.com/p/search/${nearest.name}')">🚇 ${nearest.name} 실시간 도착</button>
                <span>(약 ${minDist}m · 도보 ${walkMin}분)</span>
            </div>
            <div id="nearbyBusBox" class="nearby-row">주변 버스 정류장 불러오는 중...</div>
            <div id="stopArrivalPanel" class="stop-arrival-box" style="display:none;"></div>
        </div>`;

    fetch(`${WORKER_URL}?type=nearbyBus&lat=${lat}&lng=${lng}`)
        .then((res) => res.json())
        .then((data) => {
            const box = document.getElementById("nearbyBusBox");
            if (!box) return;
            if (data.needKey) { box.innerHTML = "<strong>근처 버스:</strong> 공공데이터 버스 키 등록 시 표시됩니다."; return; }

            const raw = data.msgBody?.itemList || [];
            const arr = Array.isArray(raw) ? raw : [raw];
            const blockWords = ["미정차", "종점대기", "가상", "회차", "차고지"];
            const list = arr.filter((st) =>
                st && st.stationNm && st.arsId && String(st.arsId).trim() !== "0" &&
                !blockWords.some((w) => st.stationNm.includes(w))
            ).slice(0, 4);

            if (list.length === 0) {
                box.innerHTML = "<strong>근처 버스:</strong> 반경 500m 내 정차 정류장이 없습니다.";
                return;
            }

            box.innerHTML = "<strong>근처 버스 정류장:</strong> " + list.map((st) => {
                const stLat = parseFloat(st.gpsY);
                const stLng = parseFloat(st.gpsX);
                const safeNm = String(st.stationNm).replace(/'/g, "");

                if (activeModalMap && typeof naver !== "undefined") {
                    const marker = new naver.maps.Marker({
                        position: new naver.maps.LatLng(stLat, stLng),
                        map: activeModalMap,
                        zIndex: 10,
                        title: `버스정류장: ${safeNm}`,
                        icon: {
                            content: `<div style="background:#1b4332;color:white;font-size:11px;font-weight:bold;padding:3px 8px;border-radius:12px;border:2px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.3);white-space:nowrap;">🚌 ${safeNm}</div>`,
                            anchor: new naver.maps.Point(32, 15)
                        }
                    });
                    naver.maps.Event.addListener(marker, "click", () => selectNearbyStop(stLat, stLng, st.arsId, safeNm, null));
                }
                return `<button class="nearby-link-btn" onclick="selectNearbyStop(${stLat}, ${stLng}, '${st.arsId}', '${safeNm}', this)">🚌 ${safeNm} (${st.dist}m)</button>`;
            }).join("");
        })
        .catch(() => {
            const box = document.getElementById("nearbyBusBox");
            if (box) box.innerHTML = "<strong>근처 버스:</strong> 정류소 정보를 불러오지 못했습니다.";
        });
}

function parseBusWaitSec(b) {
    const msg = String(b.arrmsg1 || "").trim();
    if (!msg || msg.includes("운행종료")) return 999999;
    if (msg.includes("출발대기") || msg.includes("회차")) return 999900;
    if (msg.includes("곧 도착") || msg.includes("진입")) {
        const exps = parseInt(b.exps1, 10);
        return (!isNaN(exps) && exps > 0) ? exps : 1;
    }
    const minM = msg.match(/(\d+)\s*분/);
    const secM = msg.match(/(\d+)\s*초/);
    if (minM || secM) return (minM ? parseInt(minM[1], 10) * 60 : 0) + (secM ? parseInt(secM[1], 10) : 0);
    const exps = parseInt(b.exps1, 10);
    return (!isNaN(exps) && exps > 0) ? exps : 999800;
}

function selectNearbyStop(lat, lng, arsId, stationNm, btnEl) {
    if (activeModalMap && typeof naver !== "undefined") {
        activeModalMap.morph(new naver.maps.LatLng(lat, lng), 17);
    }
    document.querySelectorAll("#nearbyBusBox .nearby-link-btn").forEach((b) => b.classList.remove("active"));
    if (btnEl) btnEl.classList.add("active");

    const panel = document.getElementById("stopArrivalPanel");
    if (!panel) return;
    panel.style.display = "block";
    panel.innerHTML = `<div class="stop-arrival-head"><span>🚌 ${stationNm} 실시간 버스 도착 정보</span></div><p style="margin:0;font-size:12px;color:#64748b;">도착 정보 불러오는 중...</p>`;

    fetch(`${WORKER_URL}?type=stopArrival&arsId=${encodeURIComponent(arsId)}`)
        .then((res) => res.json())
        .then((data) => {
            if (data.needKey) return (panel.innerHTML = '<p style="margin:0;font-size:12px;">공공데이터 버스 인증키가 필요합니다.</p>');
            if (data.error) return (panel.innerHTML = `<p style="margin:0;font-size:12px;">${data.error}</p>`);

            const raw = data.msgBody?.itemList || [];
            const list = (Array.isArray(raw) ? raw.slice() : [raw]).sort((a, b) => parseBusWaitSec(a) - parseBusWaitSec(b));

            let html = `<div class="stop-arrival-head"><span>🚌 ${stationNm} (${arsId}) 정차 버스 (빠른 도착순)</span><span style="font-size:11px;color:#64748b;font-weight:500;">클릭 시 노선도 보기</span></div>`;
            if (list.length === 0) {
                html += '<p style="margin:0;font-size:12px;color:#64748b;">현재 조회되는 도착 버스가 없습니다.</p>';
            } else {
                html += list.map((b) => {
                    const rtNm = String(b.rtNm);
                    const badgeCls = rtNm.startsWith("N") ? "bus-night" : ((rtNm.startsWith("A") || rtNm.includes("새벽")) ? "bus-special" : (ROUTE_TYPE_STYLE[String(b.routeType)] || "bus-blue"));
                    const busUrl = `https://map.naver.com/p/search/서울+${encodeURIComponent(rtNm)}+버스`;
                    const msg1 = b.arrmsg1 || "정보 없음";
                    const isEnded = msg1.includes("운행종료") || msg1.includes("출발대기");
                    return `
                        <div class="stop-bus-row ${isEnded ? "ended" : ""}" onclick="openBusLive('${rtNm}', '${busUrl}')">
                            <div class="stop-bus-left"><span class="mini-badge ${badgeCls}">${rtNm}</span><span>${b.adirection || ""} 방면</span></div>
                            <div class="stop-bus-times">
                                <div class="stop-bus-t1 ${isEnded ? "ended" : ""}">${msg1}</div>
                                ${b.arrmsg2 && !isEnded ? `<div class="stop-bus-t2">다음: ${b.arrmsg2}</div>` : ""}
                            </div>
                        </div>`;
                }).join("");
            }
            panel.innerHTML = html;
        })
        .catch(() => {
            panel.innerHTML = '<p style="margin:0;font-size:12px;color:#64748b;">정류장 도착 정보를 불러오지 못했습니다.</p>';
        });
}

function isDawnHours() {
    const now = new Date();
    const h = now.getHours(), m = now.getMinutes();
    return (h === 0 && m >= 30) || (h >= 1 && h <= 4) || (h === 5 && m < 20);
}

function openSubwayLive(titleLabel, stations, targetSubwayId, fallbackUrl, isBack) {
    pushModalHistory({ type: "subway", titleLabel, stations, targetSubwayId, fallbackUrl }, isBack);
    currentModalItem = { isRouteMap: true };
    document.getElementById("modalTitle").innerText = `${titleLabel} 실시간 도착 정보`;
    document.getElementById("modalWishBtn").style.display = "none";
    document.getElementById("modalSlider").style.display = "none";
    document.getElementById("modalDesc").innerText = "호선별·상행/하행 방면으로 정리된 실시간 열차 도착 정보입니다.";
    document.getElementById("modalTransitArea").innerHTML = "";
    document.getElementById("modalMapArea").innerHTML = "";

    const tabsHtml = stations.map((st, i) =>
        `<button class="filter-btn ${i === 0 ? "active" : ""}" onclick="fetchSubwayStation('${st}', '${targetSubwayId}', '${fallbackUrl}', this)">${st}역</button>`
    ).join("");
    document.getElementById("modalExtra").innerHTML = `<div class="station-tab-bar">${tabsHtml}</div><div id="liveResultBox">불러오는 중...</div>`;
    document.getElementById("detailModal").style.display = "flex";

    fetchSubwayStation(stations[0], targetSubwayId, fallbackUrl, null);
}

function isValidSubwayTrain(item, stationName) {
    const sid = String(item.subwayId);
    const dest = String(item.bstatnNm || "").trim();
    const isUp = item.updnLine === "상행" || item.updnLine === "내선";

    if (dest.startsWith(stationName)) return false;

    if (isUp) {
        const upValidMap = {
            "1001": ["도봉산", "회룡", "의정부", "양주", "덕정", "동두천", "소요산", "연천"],
            "1004": ["창동", "노원", "상계", "당고개", "불암산", "진접"],
            "1007": ["장암"]
        };
        const allowed = upValidMap[sid];
        if (allowed && !allowed.some((k) => dest.includes(k))) return false;
    }
    return true;
}

function formatSubwayEta(item, stationName) {
    const sid = String(item.subwayId);
    const sec = parseInt(item.barvlDt, 10) || 0;
    const msg = item.arvlMsg2 || "";
    const cur = item.arvlMsg3 ? ` (${item.arvlMsg3})` : "";

    if (sid === "1007" && stationName === "도봉산" && item.updnLine === "하행") {
        if (msg.includes("도봉산 도착")) return "승강장 출발 대기";
        if (msg.includes("전역 도착")) return "장암역 출발 대기";
    }

    if (msg.includes("진입") || msg.includes("도착") || msg.includes("출발")) return msg;
    if (sec > 0) return `약 ${Math.max(1, Math.round(sec / 60))}분${cur}`;
    const m = msg.match(/\[(\d+)\]/);
    if (m) {
        const stops = parseInt(m[1], 10);
        return `약 ${stops * 2}분 · ${stops}역 전${cur}`;
    }
    return msg || "운행 정보 확인 중";
}

function fetchSubwayStation(stationName, targetSubwayId, fallbackUrl, clickedBtn) {
    if (clickedBtn) {
        clickedBtn.parentNode.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        clickedBtn.classList.add("active");
    }

    const box = document.getElementById("liveResultBox");
    box.innerHTML = `<div class="modal-sub-box">${stationName}역 실시간 도착 정보 조회 중...</div>`;

    fetch(`${WORKER_URL}?type=subway&station=${encodeURIComponent(stationName)}`)
        .then((res) => res.json())
        .then((data) => {
            if (data.needKey) {
                box.innerHTML = `<div class="modal-sub-box"><p>서울열린데이터광장 지하철 인증키가 필요합니다.</p><button class="route-calc-btn" onclick="openTraffic('${fallbackUrl}')">네이버 지도에서 보기</button></div>`;
                return;
            }
            const grouped = {};
            (data.realtimeArrivalList || []).forEach((item) => {
                const sid = String(item.subwayId);
                if (!SUBWAY_LINE_META[sid]) return;
                if (targetSubwayId !== "ALL" && sid !== targetSubwayId) return;
                if (!isValidSubwayTrain(item, stationName)) return;
                if (!grouped[sid]) grouped[sid] = { up: [], down: [] };
                if (item.updnLine === "상행" || item.updnLine === "내선") grouped[sid].up.push(item);
                else grouped[sid].down.push(item);
            });

            let html = isDawnHours()
                ? '<div class="live-notice">🌙 새벽·첫차 시간대에는 시종착역 대기 열차로 인해 실제 출발 시각과 차이가 있을 수 있습니다.</div>'
                : "";

            const sids = Object.keys(grouped).sort();
            if (sids.length === 0) {
                html += `<div class="modal-sub-box"><p style="margin:0;">현재 ${stationName}역 해당 노선에 예정된 열차 정보가 없습니다.</p></div>`;
            } else {
                const renderDir = (list) => list.length === 0
                    ? '<p style="font-size:12px;color:#94a3b8;margin:4px 0;">도착 예정 열차 없음</p>'
                    : list.map((t) => `
                        <div class="subway-train-row">
                            <div><div class="subway-train-dest">${t.bstatnNm}행</div><div class="subway-train-sub">${t.trainLineNm}</div></div>
                            <span class="subway-arr-pill">${formatSubwayEta(t, stationName)}</span>
                        </div>`).join("");

                sids.forEach((sid) => {
                    const meta = SUBWAY_LINE_META[sid];
                    const upList = grouped[sid].up.sort((a, b) => String(a.ordkey).localeCompare(String(b.ordkey))).slice(0, 2);
                    const downList = grouped[sid].down.sort((a, b) => String(a.ordkey).localeCompare(String(b.ordkey))).slice(0, 2);
                    const updatedAt = (upList[0] || downList[0] || {}).recptnDt || "";
                    const timeStr = updatedAt.length >= 16 ? `${updatedAt.slice(11, 16)} 기준` : "실시간";

                    html += `
                        <div class="subway-line-group">
                            <div class="subway-line-banner" style="background:${meta.color};">
                                <span>🚇 ${meta.name} · ${stationName}역</span>
                                <span style="font-size:12px;">${timeStr}
                                    <button onclick="fetchSubwayStation('${stationName}', '${targetSubwayId}', '${fallbackUrl}', null)" style="margin-left:6px;background:rgba(255,255,255,0.22);color:white;border:none;border-radius:10px;padding:2px 8px;font-size:11px;cursor:pointer;">↻ 새로고침</button>
                                </span>
                            </div>
                            <div class="subway-dir-grid">
                                <div class="subway-dir-col"><div class="subway-dir-title">▲ ${meta.upLabel}</div>${renderDir(upList)}</div>
                                <div class="subway-dir-col"><div class="subway-dir-title">▼ ${meta.downLabel}</div>${renderDir(downList)}</div>
                            </div>
                        </div>`;
                });
            }
            html += `<div style="margin-top:10px;text-align:right;"><button class="transit-link-btn" onclick="openTraffic('${fallbackUrl}')">네이버 지도로 시간표 보기</button></div>`;
            box.innerHTML = html;
        })
        .catch(() => {
            box.innerHTML = `<div class="modal-sub-box"><p>실시간 정보를 불러오지 못했습니다.</p><button class="transit-link-btn" onclick="openTraffic('${fallbackUrl}')">네이버 지도에서 보기</button></div>`;
        });
}

function formatBusTime(raw) {
    if (!raw) return "-";
    const s = String(raw).trim();
    if (s.length >= 12) return `${s.slice(8, 10)}:${s.slice(10, 12)}`;
    if (s.length === 4) return `${s.slice(0, 2)}:${s.slice(2, 4)}`;
    return s;
}

function openBusLive(busNo, fallbackUrl, isBack) {
    pushModalHistory({ type: "bus", busNo, fallbackUrl }, isBack);
    currentModalItem = { isRouteMap: true };
    document.getElementById("modalTitle").innerText = `${busNo}번 버스 실시간 노선도`;
    document.getElementById("modalWishBtn").style.display = "none";
    document.getElementById("modalSlider").style.display = "none";
    document.getElementById("modalDesc").innerText = "공공데이터포털 서울시 버스 API로 첫차·막차 시간과 실시간 버스 위치를 조회합니다.";
    document.getElementById("modalTransitArea").innerHTML = "";
    document.getElementById("modalMapArea").innerHTML = "";
    document.getElementById("modalExtra").innerHTML = '<div id="liveResultBox" class="modal-sub-box">실시간 노선 및 버스 위치 불러오는 중...</div>';
    document.getElementById("detailModal").style.display = "flex";

    fetch(`${WORKER_URL}?type=bus&busNo=${encodeURIComponent(busNo)}`)
        .then((res) => res.json())
        .then((data) => {
            const box = document.getElementById("liveResultBox");
            if (data.needKey) return (box.innerHTML = `<p>공공데이터포털 서울시 버스 인증키가 필요합니다.</p><button class="route-calc-btn" onclick="openTraffic('${fallbackUrl}')">네이버 지도에서 보기</button>`);
            if (data.error) return (box.innerHTML = `<p>${data.error}</p><button class="transit-link-btn" onclick="openTraffic('${fallbackUrl}')">네이버 지도에서 보기</button>`);
            const buses = Array.isArray(data.buses) ? data.buses : (data.buses ? [data.buses] : []);
            currentBusData = { data, fallbackUrl };
            renderBusTimeline(buses.length > 0 ? "activeOnly" : "all");
        })
        .catch(() => {
            document.getElementById("liveResultBox").innerHTML = `<p>실시간 버스 정보를 불러오지 못했습니다.</p><button class="transit-link-btn" onclick="openTraffic('${fallbackUrl}')">네이버 지도에서 보기</button>`;
        });
}

function renderBusTimeline(mode) {
    if (!currentBusData) return;
    const { data, fallbackUrl } = currentBusData;
    const route = data.route;
    const buses = Array.isArray(data.buses) ? data.buses : (data.buses ? [data.buses] : []);
    const stations = Array.isArray(data.stations) ? data.stations : (data.stations ? [data.stations] : []);

    const busMap = {};
    buses.forEach((b) => {
        const ord = String(b.sectOrd);
        if (!busMap[ord]) busMap[ord] = [];
        busMap[ord].push(b);
    });

    const firstT = formatBusTime(route.firstBusTm);
    const lastT = formatBusTime(route.lastBusTm);
    const stopsHtml = stations
        .filter((st) => mode !== "activeOnly" || busMap[String(st.seq)])
        .map((st) => {
            const ord = String(st.seq);
            const hereBuses = busMap[ord];
            const dirLabel = st.direction ? ` <span style="color:#64748b;font-size:11px;">(${st.direction} 방면)</span>` : "";
            const badges = hereBuses
                ? hereBuses.map((b) => `<span class="bus-here-badge">🚌 ${b.plainNo} · ${b.busType === "1" ? "저상" : "일반"} (${b.stopFlag === "1" ? "도착" : "이동중"})</span>`).join("")
                : "";
            return `<div class="timeline-stop ${hereBuses ? "has-bus" : ""}"><strong>${ord}. ${st.stationNm}</strong>${dirLabel}${badges}</div>`;
        }).join("");

    document.getElementById("liveResultBox").innerHTML = `
        <div class="bus-meta-grid">
            <div class="bus-meta-card"><span>운행 구간</span><strong>${route.stStationNm} ↔ ${route.edStationNm}</strong></div>
            <div class="bus-meta-card"><span>첫차 · 막차 / 배차</span><strong>${firstT} ~ ${lastT} (${route.term}분)</strong></div>
            <div class="bus-meta-card"><span>현재 운행 중</span><strong>${buses.length}대</strong></div>
        </div>
        ${buses.length === 0 ? `<div class="live-notice">🌙 현재 운행 중인 차량이 없습니다. 운행 시간(${firstT} ~ ${lastT})을 확인해 주세요.</div>` : ""}
        <div class="bus-filter-tabs">
            <button class="filter-btn ${mode === "activeOnly" ? "active" : ""}" onclick="renderBusTimeline('activeOnly')">🚌 버스 있는 정류장 (${buses.length}대)</button>
            <button class="filter-btn ${mode === "all" ? "active" : ""}" onclick="renderBusTimeline('all')">전체 정류장 노선도 (${stations.length}개)</button>
        </div>
        <div class="bus-timeline">${stopsHtml || '<p style="color:#64748b;">현재 운행 중인 버스가 없습니다.</p>'}</div>
        <div style="margin-top:12px;text-align:right;"><button class="transit-link-btn" onclick="openTraffic('${fallbackUrl}')">네이버 지도에서 실시간 보기</button></div>`;
}

function saveWishList() {
    try { localStorage.setItem(WISH_STORAGE_KEY, JSON.stringify(wishList)); } catch (e) {}
}

function loadWishList() {
    try {
        const parsed = JSON.parse(localStorage.getItem(WISH_STORAGE_KEY) || "[]");
        if (Array.isArray(parsed)) wishList = parsed;
    } catch (e) {}
    document.getElementById("wishCount").innerText = wishList.length;
    updateWishButtons();
}

function isWished(title) {
    return wishList.some((w) => w.title === title);
}

function updateWishButtons() {
    document.querySelectorAll(".wish-btn").forEach((btn) => {
        const wished = isWished(btn.value);
        const isCircle = btn.classList.contains("card-wish-btn");
        btn.classList.toggle("wished", wished);
        if (isCircle) btn.innerText = wished ? "♥" : "♡";
        else btn.innerText = wished ? "♥ 찜완료" : "♡ 찜하기";
    });
}

function toggleWishItem(item) {
    const idx = wishList.findIndex((w) => w.title === item.title);
    if (idx !== -1) {
        removeWish(null, idx);
        return;
    }
    wishList.push({
        dongName: item.dongName || "도봉구",
        category: item.category || "가볼만한 곳",
        title: item.title,
        imgs: item.imgs || [],
        desc: item.desc || "",
        detail: item.detail || "",
        closed: item.closed || "",
        map: item.map || "",
        lat: item.lat,
        lng: item.lng,
        menu: item.menu || ""
    });
    saveWishList();
    document.getElementById("wishCount").innerText = wishList.length;
    updateWishButtons();
}

function toggleModalWish() {
    if (!currentModalItem || currentModalItem.isRouteMap) return;
    toggleWishItem(currentModalItem);
}

function toggleDongWish(event, dongKey, type, idx) {
    event.stopPropagation();
    const info = dongData[dongKey];
    toggleWishItem({ ...info[type][idx], dongName: info.name, category: type === "foods" ? "맛집" : "가볼만한 곳" });
}

function toggleExtraWish(event, key) {
    event.stopPropagation();
    toggleWishItem({ ...extraData[key], dongName: "도봉구" });
}

function toggleTrafficWish(title, desc) {
    toggleWishItem({ dongName: "도봉구", category: "교통", title, desc, imgs: [] });
}

function toggleSearchWish(event, idx) {
    event.stopPropagation();
    if (globalSearchResults[idx]) toggleWishItem(globalSearchResults[idx]);
}

function removeWish(event, index) {
    if (event) event.stopPropagation();
    wishList.splice(index, 1);
    saveWishList();
    document.getElementById("wishCount").innerText = wishList.length;
    renderWishList();
    updateWishButtons();
}

function moveWishUp(event, index) {
    event.stopPropagation();
    if (index === 0) return;
    [wishList[index - 1], wishList[index]] = [wishList[index], wishList[index - 1]];
    saveWishList();
    renderWishList();
}

function moveWishDown(event, index) {
    event.stopPropagation();
    if (index === wishList.length - 1) return;
    [wishList[index + 1], wishList[index]] = [wishList[index], wishList[index + 1]];
    saveWishList();
    renderWishList();
}

function clearAllWish() {
    if (wishList.length === 0 || !confirm("찜목록을 전부 비우시겠습니까?")) return;
    wishList = [];
    saveWishList();
    document.getElementById("wishCount").innerText = 0;
    renderWishList();
    updateWishButtons();
}

function renderWishList() {
    const area = document.getElementById("wishListArea");
    if (wishList.length === 0) {
        area.innerHTML = '<p class="empty-msg">아직 찜한 장소가 없습니다. 마음에 드는 명소나 맛집에서 찜하기 버튼을 눌러보세요.</p>';
        document.getElementById("wishRouteBox").style.display = "none";
        return;
    }

    let courseIdx = 0;
    area.innerHTML = wishList.map((w, i) => {
        const isTraffic = w.category === "교통";
        if (!isTraffic) courseIdx++;
        const thumbHtml = w.imgs?.length
            ? `<img src="${w.imgs[0]}" alt="${w.title}" onerror="handleImgError(this, '${w.title.replace(/'/g, "")}', '${w.category}')">`
            : "";
        return `
            <div class="wish-card ${isTraffic ? "" : "clickable"}" onclick="openWishModal(${i})">
                ${thumbHtml}
                <div class="wish-card-info">
                    <div class="wish-card-top">
                        <div>
                            ${isTraffic ? '<span class="badge gray-badge">참고용 교통편 (경로 제외)</span> ' : `<span class="course-num">${courseIdx}번 코스</span>`}
                            <span class="badge ${getCatBadgeClass(w.category)}">${w.dongName} · ${w.category}</span>
                            <h3>${w.title}</h3>
                        </div>
                        <button class="delete-btn" onclick="removeWish(event, ${i})">찜 해제</button>
                    </div>
                    <p>${w.desc}</p>
                </div>
                <div class="order-box">
                    <button class="order-btn" onclick="moveWishUp(event, ${i})">▲</button>
                    <button class="order-btn" onclick="moveWishDown(event, ${i})">▼</button>
                </div>
            </div>`;
    }).join("");
}

function getRoutableWishPlaces() {
    return wishList.filter((w) => w.category !== "교통" && (w.map || (w.lat && w.lng)));
}

function closeWishRoute() {
    document.getElementById("wishRouteBox").style.display = "none";
    document.getElementById("wishRouteSummary").innerHTML = "";
    document.getElementById("wishTransitSteps").innerHTML = "";
    document.getElementById("wishMap").innerHTML = "";
}

function drawWishRoute() {
    document.getElementById("wishTransitSteps").innerHTML = "";
    const places = getRoutableWishPlaces();
    if (places.length < 2) return alert("경로를 보려면 장소(교통 제외)를 2곳 이상 찜해주세요.");
    if (places.length > 7) return alert("경로 안내는 최대 7곳(출발지+경유지5+도착지)까지 가능합니다.");

    document.getElementById("wishRouteBox").style.display = "block";
    document.getElementById("wishRouteTitle").innerText = "🚗 자동차 최적 경로";
    document.getElementById("wishRouteSummary").innerText = "좌표 확인 및 최적 경로 계산 중...";

    Promise.all(places.map(resolvePlaceCoords)).then(() => {
        saveWishList();
        const start = `${places[0].lng},${places[0].lat}`;
        const goal = `${places[places.length - 1].lng},${places[places.length - 1].lat}`;
        const waypoints = places.slice(1, -1).map((p) => `${p.lng},${p.lat}`).join("|");
        const reqUrl = `${WORKER_URL}?type=route&start=${start}&goal=${goal}${waypoints ? `&waypoints=${waypoints}` : ""}`;
        return fetch(reqUrl).then((res) => res.json());
    }).then((data) => {
        if (!data.route?.traoptimal) {
            const errMsg = data.error ? (data.error.message || JSON.stringify(data.error)) : "네이버 Directions API 응답 오류";
            document.getElementById("wishRouteSummary").innerText = `경로 조회 실패: ${errMsg}`;
            return;
        }
        const route = data.route.traoptimal[0];
        const distKm = (route.summary.distance / 1000).toFixed(1);
        const timeMin = Math.round(route.summary.duration / 60000);

        const transitBtns = places.slice(0, -1).map((p1, i) => {
            const p2 = places[i + 1];
            const url = `https://map.naver.com/p/directions/${p1.lng},${p1.lat},${encodeURIComponent(p1.title)}/${p2.lng},${p2.lat},${encodeURIComponent(p2.title)}/-/transit`;
            return `<button class="transit-link-btn" onclick="openTraffic('${url}')">🚇 ${i + 1}→${i + 2}번 네이버 대중교통 길찾기</button>`;
        }).join("");

        document.getElementById("wishRouteSummary").innerHTML =
            `총 ${places.length}개 코스 · 예상 거리 ${distKm}km · 자동차 기준 약 ${timeMin}분<div class="transit-btn-list">${transitBtns}</div>`;

        if (typeof naver === "undefined") return;
        const map = new naver.maps.Map("wishMap", { center: new naver.maps.LatLng(places[0].lat, places[0].lng), zoom: 13 });
        const bounds = new naver.maps.LatLngBounds(new naver.maps.LatLng(places[0].lat, places[0].lng), new naver.maps.LatLng(places[0].lat, places[0].lng));

        const pathCoords = route.path.map(([lng, lat]) => {
            const pt = new naver.maps.LatLng(lat, lng);
            bounds.extend(pt);
            return pt;
        });
        new naver.maps.Polyline({ map, path: pathCoords, strokeColor: "#1b4332", strokeWeight: 5 });
        places.forEach((p, i) => new naver.maps.Marker({ position: new naver.maps.LatLng(p.lat, p.lng), map, title: `${i + 1}번: ${p.title}` }));
        map.fitBounds(bounds, { top: 30, right: 30, bottom: 30, left: 30 });
    }).catch((err) => {
        document.getElementById("wishRouteSummary").innerText = `경로 요청 중 오류: ${err.message}`;
    });
}

function getOdsayLineColor(sp) {
    if (sp.trafficType === 1 && sp.lane?.[0]) {
        const sc = sp.lane[0].subwayCode;
        return sc === 1 ? "#0052A4" : (sc === 4 ? "#00A5DE" : (sc === 7 ? "#747F00" : "#3b82f6"));
    }
    if (sp.trafficType === 2 && sp.lane?.[0]) {
        const bt = sp.lane[0].type;
        return bt === 12 ? "#16a34a" : (bt === 3 ? "#059669" : "#2563eb");
    }
    return "#64748b";
}

function drawWishTransitRoute() {
    const places = getRoutableWishPlaces();
    if (places.length < 2) return alert("대중교통 경로를 보려면 장소(교통 제외)를 2곳 이상 찜해주세요.");
    if (places.length > 7) return alert("경로 안내는 최대 7곳까지 가능합니다.");

    document.getElementById("wishRouteBox").style.display = "block";
    document.getElementById("wishRouteTitle").innerText = "🚇 대중교통 코스 경로";
    document.getElementById("wishRouteSummary").innerText = "좌표 확인 중...";
    document.getElementById("wishTransitSteps").innerHTML = "";

    Promise.all(places.map(resolvePlaceCoords)).then(() => {
        saveWishList();
        transitPlacesCache = places;
        const legTabs = places.slice(0, -1).map((p1, i) =>
            `<button class="filter-btn ${i === 0 ? "active" : ""}" onclick="loadTransitLeg(${i}, this)">🚇 ${i + 1}→${i + 2}번 (${p1.title} → ${places[i + 1].title})</button>`
        ).join("");
        document.getElementById("wishRouteSummary").innerHTML = `<div class="transit-leg-tabs">${legTabs}</div>`;
        loadTransitLeg(0, null);
    });
}

function loadTransitLeg(legIdx, clickedBtn) {
    if (clickedBtn) {
        clickedBtn.parentNode.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        clickedBtn.classList.add("active");
    }

    const p1 = transitPlacesCache[legIdx];
    const p2 = transitPlacesCache[legIdx + 1];
    const stepsArea = document.getElementById("wishTransitSteps");
    const naverUrl = `https://map.naver.com/p/directions/${p1.lng},${p1.lat},${encodeURIComponent(p1.title)}/${p2.lng},${p2.lat},${encodeURIComponent(p2.title)}/-/transit`;

    const cacheKey = `${p1.lng},${p1.lat}->${p2.lng},${p2.lat}`;
    const cached = getCache(ODSAY_CACHE_KEY, cacheKey);
    if (cached) {
        currentOdsayResult = { p1, p2, paths: cached.paths, firstLane: cached.firstLane, naverUrl };
        return renderOdsayPathOption(0, cached.firstLane);
    }

    stepsArea.innerHTML = '<div class="transit-step-list">대중교통 경로 계산 중...</div>';

    fetch(`${WORKER_URL}?type=odsayTransit&sx=${p1.lng}&sy=${p1.lat}&ex=${p2.lng}&ey=${p2.lat}`)
        .then((res) => res.json())
        .then((data) => {
            if (data.needKey) {
                stepsArea.innerHTML = `<div class="transit-step-list"><p style="margin:0 0 8px 0;">ODsay Web API 키를 입력하면 웹사이트 안에서 바로 대중교통 경로가 표시됩니다.</p><button class="transit-link-btn" onclick="openTraffic('${naverUrl}')">네이버 지도에서 대중교통 길찾기</button></div>`;
                return;
            }
            const search = data.search || {};
            if (search.error) {
                const err = Array.isArray(search.error) ? search.error[0] : search.error;
                if (String(err.code) === "-98") {
                    const dist = getDistanceMeters(p1.lat, p1.lng, p2.lat, p2.lng);
                    const walkMin = Math.max(1, Math.round(dist / 65));
                    stepsArea.innerHTML = `<div class="transit-step-list"><strong>🚶 도보 이동 추천 (700m 이내)</strong><p style="margin:6px 0 0 0;">직선거리 약 ${dist}m · 도보 약 ${walkMin}분 거리입니다.</p></div>`;
                    return drawWalkFallbackMap(p1, p2);
                }
                stepsArea.innerHTML = `<div class="transit-step-list"><p style="margin:0 0 8px 0;">일일 호출 한도 초과 또는 조회 오류 (${err.message || err.msg})</p><button class="transit-link-btn" onclick="openTraffic('${naverUrl}')">네이버 지도에서 대중교통 길찾기</button></div>`;
                return;
            }

            const paths = search.result?.path ? search.result.path.slice(0, 3) : [];
            if (paths.length === 0) return (stepsArea.innerHTML = '<div class="transit-step-list">검색된 대중교통 경로가 없습니다.</div>');

            setCache(ODSAY_CACHE_KEY, cacheKey, { paths, firstLane: data.lane });
            currentOdsayResult = { p1, p2, paths, firstLane: data.lane, naverUrl };
            renderOdsayPathOption(0, data.lane);
        })
        .catch(() => {
            stepsArea.innerHTML = `<div class="transit-step-list"><p style="margin:0 0 8px 0;">대중교통 경로를 불러오지 못했습니다.</p><button class="transit-link-btn" onclick="openTraffic('${naverUrl}')">네이버 지도에서 보기</button></div>`;
        });
}

function selectOdsayPathOption(optIdx) {
    if (!currentOdsayResult) return;
    if (optIdx === 0 && currentOdsayResult.firstLane) return renderOdsayPathOption(0, currentOdsayResult.firstLane);
    const mapObj = currentOdsayResult.paths[optIdx].info.mapObj;
    renderOdsayPathOption(optIdx, null);
    if (mapObj) {
        fetch(`${WORKER_URL}?type=odsayLane&mapObj=${encodeURIComponent(mapObj)}`)
            .then((res) => res.json())
            .then((laneJson) => drawOdsayMap(currentOdsayResult.p1, currentOdsayResult.p2, laneJson))
            .catch(() => {});
    }
}

function renderOdsayPathOption(optIdx, laneJson) {
    const { p1, p2, paths, naverUrl } = currentOdsayResult;
    const optTabs = paths.map((p, i) => {
        const pf = p.info;
        const transCnt = Math.max(0, (pf.busTransitCount || 0) + (pf.subwayTransitCount || 0) - 1);
        const typeTxt = p.pathType === 1 ? "지하철" : (p.pathType === 2 ? "버스" : "버스+지하철");
        return `
            <button class="transit-option-btn ${i === optIdx ? "active" : ""}" onclick="selectOdsayPathOption(${i})">
                <strong>${i + 1}안 · ${pf.totalTime}분</strong>
                <span>${typeTxt} · ${pf.payment.toLocaleString()}원 · 환승 ${transCnt}회</span>
            </button>`;
    }).join("");

    const stepsHtml = (paths[optIdx].subPath || []).map((sp) => {
        if (sp.trafficType === 3) {
            if (!sp.distance) return "";
            return `<div class="transit-step-row"><span class="mini-badge gray-badge" style="color:#334155;">도보</span><div>${sp.distance}m 이동</div><span class="step-time-tag">${sp.sectionTime}분</span></div>`;
        }
        if (sp.trafficType === 1) {
            const lineNm = sp.lane?.[0]?.name || "지하철";
            return `<div class="transit-step-row"><span class="mini-badge" style="background:${getOdsayLineColor(sp)};">🚇 ${lineNm}</span><div><strong>${sp.startName}역</strong> → <strong>${sp.endName}역</strong> (${sp.stationCount}개역 이동)</div><span class="step-time-tag">${sp.sectionTime}분</span></div>`;
        }
        if (sp.trafficType === 2) {
            const busNames = (sp.lane || []).slice(0, 3).map((l) => l.busNo).join(", ");
            return `<div class="transit-step-row"><span class="mini-badge" style="background:${getOdsayLineColor(sp)};">🚌 ${busNames}</span><div><strong>${sp.startName}</strong> → <strong>${sp.endName}</strong> (${sp.stationCount}정거장)</div><span class="step-time-tag">${sp.sectionTime}분</span></div>`;
        }
        return "";
    }).join("");

    document.getElementById("wishTransitSteps").innerHTML = `
        <div class="transit-option-tabs">${optTabs}</div>
        <div class="transit-step-list">
            ${stepsHtml}
            <div style="margin-top:8px;text-align:right;"><button class="transit-link-btn" onclick="openTraffic('${naverUrl}')">네이버 지도에서도 보기</button></div>
        </div>`;
    drawOdsayMap(p1, p2, laneJson);
}

function drawOdsayMap(p1, p2, laneJson) {
    if (typeof naver === "undefined") return;
    const map = new naver.maps.Map("wishMap", { center: new naver.maps.LatLng(p1.lat, p1.lng), zoom: 14 });
    const bounds = new naver.maps.LatLngBounds(new naver.maps.LatLng(p1.lat, p1.lng), new naver.maps.LatLng(p2.lat, p2.lng));

    new naver.maps.Marker({ position: new naver.maps.LatLng(p1.lat, p1.lng), map, title: `출발: ${p1.title}` });
    new naver.maps.Marker({ position: new naver.maps.LatLng(p2.lat, p2.lng), map, title: `도착: ${p2.title}` });

    (laneJson?.result?.lane || []).forEach((lane) => {
        const lineColor = lane.type === 1 ? "#0052A4" : "#16a34a";
        (lane.section || []).forEach((sec) => {
            const coords = (sec.graphPos || []).map((g) => {
                const pt = new naver.maps.LatLng(g.y, g.x);
                bounds.extend(pt);
                return pt;
            });
            if (coords.length > 1) new naver.maps.Polyline({ map, path: coords, strokeColor: lineColor, strokeWeight: 5 });
        });
    });
    map.fitBounds(bounds, { top: 35, right: 35, bottom: 35, left: 35 });
}

function drawWalkFallbackMap(p1, p2) {
    if (typeof naver === "undefined") return;
    const pt1 = new naver.maps.LatLng(p1.lat, p1.lng);
    const pt2 = new naver.maps.LatLng(p2.lat, p2.lng);
    const map = new naver.maps.Map("wishMap", { center: pt1, zoom: 16 });
    new naver.maps.Marker({ position: pt1, map, title: `출발: ${p1.title}` });
    new naver.maps.Marker({ position: pt2, map, title: `도착: ${p2.title}` });
    new naver.maps.Polyline({ map, path: [pt1, pt2], strokeColor: "#1b4332", strokeWeight: 4, strokeStyle: "shortdash" });
    map.fitBounds(new naver.maps.LatLngBounds(pt1, pt2), { top: 45, right: 45, bottom: 45, left: 45 });
}

function getAllSearchablePlaces() {
    const items = [];
    Object.values(dongData).forEach((info) => {
        info.spots.forEach((s) => items.push({ ...s, dongName: info.name, category: "가볼만한 곳" }));
        info.foods.forEach((f) => items.push({ ...f, dongName: info.name, category: "맛집" }));
    });
    Object.values(extraData).forEach((e) => items.push({ ...e, dongName: "도봉구" }));
    return items;
}

function runGlobalSearch() {
    const input = document.getElementById("globalSearchInput");
    const q = input.value.trim().toLowerCase();
    const clearBtn = document.getElementById("globalSearchClear");
    const statusBar = document.getElementById("globalSearchStatus");
    const placeWrap = document.getElementById("globalSearchPlaceWrap");
    const trafficWrap = document.getElementById("globalSearchTrafficWrap");
    const emptyMsg = document.getElementById("globalSearchEmpty");

    if (!q) {
        clearBtn.style.display = "none";
        statusBar.style.display = "none";
        placeWrap.style.display = "none";
        trafficWrap.style.display = "none";
        emptyMsg.style.display = "block";
        emptyMsg.innerText = "검색어를 입력하면 도봉구의 모든 명소·맛집·축제·숙박·교통 정보가 표시됩니다.";
        return;
    }

    clearBtn.style.display = "inline-block";

    globalSearchResults = getAllSearchablePlaces().filter((it) =>
        [it.title, it.desc, it.detail, it.menu, it.closed, it.badge, it.map, it.dongName, it.category].join(" ").toLowerCase().includes(q)
    );

    const matchedTraffic = [];
    trafficGroups.forEach((grp) => {
        grp.items.forEach((it) => {
            const hay = [grp.title, it.badge, it.busNo, it.name, it.desc, (it.stations || []).join(" "), "교통", it.kind === "subway" ? "지하철" : "버스"].join(" ").toLowerCase();
            if (hay.includes(q)) matchedTraffic.push(it);
        });
    });

    const total = globalSearchResults.length + matchedTraffic.length;
    statusBar.style.display = "block";
    statusBar.innerText = `"${input.value.trim()}" 통합 검색 결과 총 ${total}건`;

    if (total === 0) {
        placeWrap.style.display = "none";
        trafficWrap.style.display = "none";
        emptyMsg.style.display = "block";
        emptyMsg.innerText = "일치하는 장소나 교통 노선이 없습니다. 다른 키워드로 검색해 보세요.";
        return;
    }

    emptyMsg.style.display = "none";

    if (globalSearchResults.length > 0) {
        placeWrap.style.display = "block";
        document.getElementById("globalSearchPlaceTitle").innerText = `장소 · 맛집 · 축제 · 숙박 (${globalSearchResults.length}건)`;
        document.getElementById("globalSearchGrid").innerHTML = globalSearchResults.map((it, i) => buildCardHtml({
            item: it,
            badgeText: `${it.dongName} · ${it.category}`,
            cat: it.category,
            metaText: it.closed ? `🕒 ${it.closed}` : (it.badge ? `📌 ${it.badge}` : ""),
            cardClick: `openModal(globalSearchResults[${i}])`,
            wishClick: `toggleSearchWish(event, ${i})`
        })).join("");
    } else {
        placeWrap.style.display = "none";
    }

    if (matchedTraffic.length > 0) {
        trafficWrap.style.display = "block";
        document.getElementById("globalSearchTrafficTitle").innerText = `교통 노선 (${matchedTraffic.length}건)`;
        document.getElementById("globalSearchTrafficList").innerHTML = matchedTraffic.map(buildTrafficCardHtml).join("");
    } else {
        trafficWrap.style.display = "none";
    }

    updateWishButtons();
}

function clearGlobalSearch() {
    document.getElementById("globalSearchInput").value = "";
    runGlobalSearch();
    document.getElementById("globalSearchInput").focus();
}

function updateClock() {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    document.getElementById("clock").innerText = `현재 시각 ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
}

function loadWeather() {
    const url = "https://api.open-meteo.com/v1/forecast?latitude=37.6688&longitude=127.0471&daily=weathercode,temperature_2m_max,temperature_2m_min&timezone=Asia/Seoul&forecast_days=3";
    const getIcon = (c) => c === 0 ? "☀️ 맑음" : (c <= 3 ? "⛅ 구름" : (c <= 67 ? "🌧️ 비" : (c <= 77 ? "❄️ 눈" : "🌦️ 흐림")));

    fetch(url)
        .then((res) => res.json())
        .then((data) => {
            const labels = ["오늘", "내일", "모레"];
            document.getElementById("weatherBox").innerHTML = labels.map((lbl, i) => `
                <div class="weather-day">
                    <div><strong>${lbl}</strong></div>
                    <div>${getIcon(data.daily.weathercode[i])}</div>
                    <div>${Math.round(data.daily.temperature_2m_min[i])}° / ${Math.round(data.daily.temperature_2m_max[i])}°</div>
                </div>`).join("");
        })
        .catch(() => {
            document.getElementById("weatherBox").innerHTML = "날씨 불러오기 실패";
        });
}

function goTop() { window.scrollTo({ top: 0, behavior: "smooth" }); }

window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && document.getElementById("detailModal").style.display === "flex") closeModal();
});

renderTrafficSections();
renderExtraSections();
renderDongSvg();
loadWishList();
updateClock();
setInterval(updateClock, 1000);
loadWeather();
initDongMiniMap();