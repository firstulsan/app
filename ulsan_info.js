/* ============================================================
   퍼스트바리스타제과제빵학원 울산점 — 학원 정보 (이 파일만 고치면 앱 전체에 반영돼요)
   · 따옴표(" ") 안의 글자만 바꿔 주세요. 따옴표와 쉼표는 지우지 마세요.
   · 비워 두면 앱에 '(입력 예정)'으로 보여요.
   ============================================================ */
var 울산점 = {
  주소: "울산광역시 남구 왕생로66번길 30, 2층 일부·3층",                 // 예: "울산 남구 삼산로 000 ○○빌딩 0층"
  전화: "052-700-8367",                 // 예: "052-000-0000"
  원장님휴대폰: "010-9172-6653",          // 예: "010-0000-0000"
  카톡상담링크: "https://pf.kakao.com/_baPxnn",          // 예: "https://open.kakao.com/o/xxxxxxx"
  방문상담예약링크: "https://booking.naver.com/booking/6/bizes/998881",       // 예: 네이버 예약 주소
  네이버지도링크: "",         // 예: 네이버 지도에서 학원을 찾아 공유한 주소
  대표: "김윤수 외 1인",                 // 사업자 대표자 이름
  사업자등록번호: "215-93-62798",
  학원등록번호: "제6288호",          // 예: "제0000호"
  메일: "soriro777@gmail.com",
  운영시간: "월~금 09:00~19:00, 토 09:00~14:00",           // 예: "매일 09:00~22:00" 이면 "09:00~22:00"
  앱주소: "app.usfirst.co.kr",  // 깃허브 저장소 이름이 app일 때 주소 (도메인을 사면 그 주소로, https:// 빼고)
  서버주소: "https://script.google.com/macros/s/AKfycbzKimkm7o16ABRxiqK8S8RG_0bT_py9F7z_rk0dRchSEMDkrLsA_j24PkAmnoKpJpy8vw/exec",             // 울산 전용 서버 주소 (https://script.google.com/macros/s/.../exec)
  알림앱번호: "0b3814db-18a1-4db3-abef-70fcf333ffcc",           // (선택) 울산 알림 서비스(원시그널) 앱 번호 — 없으면 알림 버튼만 꺼져 있어요
  무료체험과목: ["구움과자", "제빵", "바리스타"]
};

/* ↓ 아래는 고치지 마세요 ↓ */
(function () {
  var I = 울산점, E = "(입력 예정)";
  function v(x) { return (x && String(x).trim()) || ""; }
  function digits(x) { return v(x).replace(/\D/g, ""); }
  var subj = (I.무료체험과목 || []).filter(Boolean);
  var T = {
    __UL_ADDR__: v(I.주소) || "울산점 주소 " + E,
    __UL_TELD__: digits(I.전화),
    __UL_TEL__: v(I.전화) || "울산점 전화 " + E,
    __UL_OTELD__: digits(I.원장님휴대폰),
    __UL_OTEL__: v(I.원장님휴대폰) || "원장님 휴대폰 " + E,
    __UL_KAKAO__: v(I.카톡상담링크) || "#",
    __UL_VISIT__: v(I.방문상담예약링크) || "#",
    __UL_MAP__: v(I.네이버지도링크) || "https://map.naver.com/p/search/" + encodeURIComponent(v(I.주소) || "퍼스트바리스타제과제빵학원 울산"),
    __UL_CEO__: v(I.대표) || E,
    __UL_BIZ__: v(I.사업자등록번호) || E,
    __UL_ACAD__: v(I.학원등록번호) || E,
    __UL_MAIL__: v(I.메일) || E,
    __UL_HOURS__: v(I.운영시간) || "운영 시간 " + E,
    __UL_DOMAIN__: v(I.앱주소).replace(/^https?:\/\//, "").replace(/\/+$/, "") || location.host,
    __UL_API__: v(I.서버주소) || "about:blank#server-not-set",
    __UL_TRIAL_S__: subj.join(" · "),
    __UL_TRIAL__: subj.join("·")
  };
  var KEYS = Object.keys(T), RE = new RegExp(KEYS.join("|"), "g");
  function rep(s, enc) {
    if (typeof s !== "string" || s.indexOf("__UL_") < 0) return s;
    return s.replace(RE, function (k, i) {
      var val = T[k];
      if (enc && i > 0 && !/^(tel|sms):?$/.test(s.slice(0, i)) && /[?&=]/.test(s.slice(0, i))) return encodeURIComponent(val);
      return val;
    });
  }
  window.ULR = function (s) { return rep(String(s), /^sms:/.test(String(s))); };
  window.UL_SUBJ = subj;
  window.UL_SERVER_SET = !!v(I.서버주소);
  window.UL_ONESIGNAL = v(I.알림앱번호);
  /* 화면 글자·링크 */
  var AT = ["href", "content", "placeholder", "title", "aria-label", "value", "alt", "data-v", "src"];
  function fix(n) {
    if (n.nodeType === 3) { var t = rep(n.nodeValue); if (t !== n.nodeValue) n.nodeValue = t; return; }
    if (n.nodeType !== 1) return;
    for (var a = 0; a < AT.length; a++) {
      var x = n.getAttribute && n.getAttribute(AT[a]);
      if (x && x.indexOf("__UL_") > -1) n.setAttribute(AT[a], rep(x, AT[a] === "href"));
    }
    if (n.tagName === "SCRIPT" || n.tagName === "STYLE") return;
    for (var c = n.firstChild; c; c = c.nextSibling) fix(c);
  }
  new MutationObserver(function (ms) {
    for (var i = 0; i < ms.length; i++) {
      var m = ms[i];
      if (m.type === "characterData") fix(m.target);
      else if (m.type === "attributes") fix(m.target);
      else for (var j = 0; j < m.addedNodes.length; j++) fix(m.addedNodes[j]);
    }
  }).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: AT });
  document.addEventListener("DOMContentLoaded", function () { fix(document.documentElement); document.title = rep(document.title); });
  /* 서버 주소 */
  var of = window.fetch;
  if (of) window.fetch = function (u, o) {
    if (typeof u === "string" && u.indexOf("__UL_API__") > -1) {
      if (!v(I.서버주소)) return Promise.reject(new Error("울산 서버 주소가 아직 없어요"));
      u = rep(u);
    }
    return of.call(this, u, o);
  };
  /* 그림(확인서·카드)·공유·복사·새 창·입력칸 */
  var C = window.CanvasRenderingContext2D && CanvasRenderingContext2D.prototype;
  if (C) ["fillText", "strokeText", "measureText"].forEach(function (f) {
    var o = C[f]; C[f] = function (t) { var a = [].slice.call(arguments); a[0] = rep(String(t)); return o.apply(this, a); };
  });
  if (navigator.share) { var sh = navigator.share.bind(navigator); navigator.share = function (d) { d = d || {}; ["title", "text", "url"].forEach(function (k) { if (d[k]) d[k] = rep(d[k]); }); return sh(d); }; }
  if (navigator.clipboard && navigator.clipboard.writeText) { var wt = navigator.clipboard.writeText.bind(navigator.clipboard); navigator.clipboard.writeText = function (t) { return wt(rep(String(t))); }; }
  var wo = window.open; window.open = function (u) { var a = [].slice.call(arguments); if (typeof u === "string") a[0] = rep(u, /^sms:/.test(u)); return wo.apply(window, a); };
  [window.HTMLInputElement, window.HTMLTextAreaElement].forEach(function (K) {
    if (!K) return; var d = Object.getOwnPropertyDescriptor(K.prototype, "value"); if (!d || !d.set) return;
    Object.defineProperty(K.prototype, "value", { get: d.get, set: function (x) { d.set.call(this, rep(x)); }, configurable: true });
  });
})();
