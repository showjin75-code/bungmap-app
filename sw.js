/* 서울 붕어빵 지도 - 오프라인용 서비스 워커
   앱 화면 파일을 휴대폰에 저장해 두고, 인터넷이 약해도 지도가 열리게 해요.
   파일을 고친 뒤에는 아래 버전 숫자를 하나 올려 주세요. */
const VER = "bungmap-v4"; // 2026-12-11: 개인정보처리방침(privacy.html) 추가 // 2026-12-11: 휴대폰 다크 모드에서도 밝은 지도 // 2026-12-10: 첫 화면 찾기, 확인 기록·위치 표시, 제보 복사, 공유
const SHELL = ["./", "./index.html", "./privacy.html", "./manifest.json", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VER).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VER).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // 같은 주소의 앱 파일: 새 버전을 먼저 받고, 안 되면 저장본 사용
  if (url.origin === location.origin) {
    e.respondWith(fetch(req).then(r => { const cp = r.clone(); caches.open(VER).then(c => c.put(req, cp)); return r; }).catch(() => caches.match(req).then(r => r || caches.match("./index.html"))));
    return;
  }
  // 글꼴: 저장본 우선
  if (url.hostname.endsWith("fonts.googleapis.com") || url.hostname.endsWith("fonts.gstatic.com")) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => { const cp = r.clone(); caches.open(VER).then(c => c.put(req, cp)); return r; })));
  }
});
