# 서울 붕어빵 지도 (bungmap-app)

서울 붕어빵 가게 85곳을 구·역·내 주변으로 찾고, 위치와 최근 확인 기록을 볼 수 있는 웹앱(PWA)입니다.
현재 운영 주소: https://seoul-bungeoppang.netlify.app

## 파일

| 파일 | 역할 |
|---|---|
| `index.html` | 앱 화면 전체 (가게 데이터 `REAL`, 운영자 확인 기록 `VERIFY` 포함) |
| `manifest.json` / `manifest.webmanifest` | 앱 이름·아이콘 정보 (홈 화면 설치용) |
| `sw.js` | 오프라인 저장·업데이트 (고칠 때마다 맨 위 `VER` 숫자를 올립니다. 현재 `bungmap-v4`) |
| `privacy.html` | 개인정보처리방침 (플레이 스토어 등록용 공개 주소: `/privacy.html`) |
| `_headers` | Netlify 캐시 설정 (업데이트가 바로 반영되게) |
| `icons/` | 앱 아이콘 |

## 수정 방법

1. `index.html`을 고칩니다. 확인 기록은 `const VERIFY={ ... }` 안에 한 줄씩 추가합니다.
2. `sw.js` 맨 위 `bungmap-v3` 숫자를 하나 올립니다(예: `bungmap-v4`).
3. 커밋·푸시하면 Netlify가 1~2분 안에 새로 배포합니다.

## 이번 버전(2026-12-11 수정본) 변경점

- 개인정보처리방침 `privacy.html` 추가, 앱 하단 개인정보 안내에서 링크
- `sw.js` 버전 `bungmap-v3` → `bungmap-v4` (privacy.html 포함)

## 플레이스토어

웹앱을 플레이스토어에 올릴 때는 PWABuilder(pwabuilder.com)로 TWA 패키지를 만들고,
`assetlinks.json`을 `.well-known/` 폴더에 넣어 배포합니다. 자세한 내용은 Drive의 `플레이스토어_준비/안내.txt` 참고.
