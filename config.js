/* ================================================================
   ★ 마이키즈풀빌라 설정 파일 — 여기만 수정하면 됩니다 ★
================================================================ */

/* ① 메인 영상
   - youtube   : 유튜브 영상 ID (예: https://youtu.be/AbCdEf → "AbCdEf")  ← 추천
   - heroVideo : mp4 영상 주소 (깃허브 images/video 폴더에 main.mp4로 올렸다면 "video/main.mp4")
   - 둘 중 하나만 넣으세요. 둘 다 비워두면 사진 슬라이드가 나옵니다. */
var MK_SITE = { youtube:"", heroVideo:"video/main.mp4", naver:"" };
/* naver : 네이버 예약 페이지 주소 (비워두면 네이버 지도 검색으로 연결) */

/* ② 이벤트 · 팝업
   - { ... }, 한 덩어리 = 이벤트 1개. 위에 있을수록 먼저 보입니다.
   - cat   : 스페셜 오퍼 탭 분류 → "혜택" / "안내" / "즐길거리" 중 하나
   - start / end : 노출 기간 "YYYY-MM-DD". 기간이 지나면 자동으로 숨겨집니다. 상시는 "" 로 비우기
   - popup : true → 첫 화면 팝업에도 노출 / false → 스페셜 오퍼 섹션에만
   - show  : false → 지우지 않고 잠시 숨기기
   - image : 사진 (예: "ex/04561" = 외부 DSC04561, "r1/04447" = 1동, "r2/…" = 2동, "r3/…" = 3동)
             포스터 이미지를 쓰려면 전체 주소(https://...)를 넣기
   - link  : 클릭 시 이동할 주소 (비우면 실시간예약으로 연결)
   새 이벤트 추가 = 한 덩어리를 복사해서 붙여넣고 글자만 바꾸기 (따옴표·쉼표 주의) */
var EVENTS = [
  { show:true, popup:true,  cat:"혜택", tag:"SPECIAL OFFER", title:"전화·입금 예약 시 평일·주말 연박 할인",
    desc:"홈페이지 전화 예약 또는 계좌 입금 예약 고객님께 평일·주말 연박 할인 혜택을 드립니다.",
    start:"", end:"", image:"ex/04561", link:"" },
  { show:true, popup:true,  cat:"혜택", tag:"BENEFIT", title:"네이버·입금 예약 연박 시 1박 온수 무료",
    desc:"네이버 예약, 입금 예약에 한하여 연박 시 1박의 실내 개별수영장 온수를 무료로 제공합니다.",
    start:"", end:"", image:"r3/04542", link:"" },
  { show:true, popup:true,  cat:"혜택", tag:"GIFT", title:"성수기·주말 연박 손님께 드리는 특별한 서비스",
    desc:"현지 생산 수제 우유와 수제 요거트를 선물로 드립니다.",
    start:"", end:"", image:"r2/04438", link:"" },
  { show:true, popup:true,  cat:"안내", tag:"POOL NOTICE", title:"온수 수영장 및 옵션 추가 신청 안내",
    desc:"객실 예약 시 온수(택1) 필수 신청 · 미중온수 32도 50,000원 / 중상온수 35도 70,000원 (밤 10시까지 유지). 7~8월은 온수 필수가 아닌 선택입니다.",
    start:"", end:"", image:"r1/04547", link:"" },
  { show:true, popup:true,  cat:"안내", tag:"CARE", title:"전 객실 매트리스 전문 케어 실시",
    desc:"아이와 가족 모두 안심하실 수 있도록 정기적인 매트리스 소독·관리를 진행하고 있습니다.",
    start:"", end:"", image:"r3/04520", link:"" },
  { show:true, popup:false, cat:"즐길거리", tag:"PLAY", title:"마이키즈풀빌라만의 PC방 & 오락실 게임기",
    desc:"최신 게임이 다 되는 게이밍 PC와 2,000가지 이상의 레트로 오락실 게임을 객실에서 즐기세요.",
    start:"", end:"", image:"r1/04475", link:"" },
  { show:true, popup:false, cat:"즐길거리", tag:"TRAVEL", title:"만리포해수욕장 · 모항항 해산물 직판장",
    desc:"태안 최고의 만리포해수욕장과 펜션에서 7분 거리 모항항 해산물 직판장을 함께 즐겨보세요.",
    start:"", end:"", image:"ex/04579", link:"#travel" }
];
