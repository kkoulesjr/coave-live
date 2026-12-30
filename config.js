/* ==========================================================================
   COAVE Live — 선택 설정 파일 (비워 두어도 앱은 바로 동작합니다)

   · 아무것도 넣지 않으면 '로컬 체험 모드'로 열립니다.
     (한 브라우저의 탭끼리만 연결 — 화면 시연·연습용)
   · Firebase Realtime Database를 연결하면 강의장의 모든 휴대폰이 실시간으로 연결됩니다.
     설정 방법은 같은 폴더의 FIREBASE_SETUP.md를 따라 해 보세요.

   예시 (따옴표 안의 주소를 본인 Firebase 주소로 바꾸세요):

   window.COVE_CONFIG = {
     firebase: {
       databaseURL: "https://coave-live-default-rtdb.firebaseio.com"
     },
     publicBaseUrl: "https://coave-live.netlify.app"
   };
   ========================================================================== */
window.COVE_CONFIG = {
  firebase: { databaseURL: "https://coave-live-default-rtdb.firebaseio.com" },
  publicBaseUrl: ""
};
