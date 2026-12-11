# .well-known/assetlinks.json 안내

앱(TWA)과 웹사이트가 같은 주인임을 안드로이드에 알려 주는 파일이에요.
이 파일이 맞아야 앱 위쪽에 인터넷 주소창이 보이지 않아요.

현재 들어 있는 지문은 **PWABuilder가 만들어 준 업로드용 서명 키**의 SHA-256 지문이에요.
(`signing.keystore`, 지문 `54:5F:18:...:DB:91`)

## 플레이 콘솔 등록 후에 꼭 할 일

플레이 스토어에 올린 앱은 구글이 **앱 서명 키(App signing key)**로 다시 서명해 배포해요.
그래서 플레이에서 내려받은 앱은 위 지문과 서명이 달라요. 아래처럼 **두 지문을 함께** 적어 주세요.

1. 플레이 콘솔 → 해당 앱 → `테스트 및 출시` → `앱 무결성` → `앱 서명` 탭에서
   **앱 서명 키 인증서 SHA-256 지문**을 복사
2. 이 파일의 `sha256_cert_fingerprints` 배열에 그 지문을 한 줄 더 추가 (쉼표로 구분)
3. 커밋·푸시 → Netlify 배포(1~2분) 후 확인

```json
"sha256_cert_fingerprints": [
  "54:5F:18:...:DB:91",
  "플레이 콘솔에서 복사한 앱 서명 키 SHA-256 지문"
]
```

확인 주소: https://seoul-bungeoppang.netlify.app/.well-known/assetlinks.json

이 파일에는 비밀번호 같은 비밀 정보를 절대 넣지 마세요. `signing.keystore`와 비밀번호는
공개 저장소에 올리지 않고 따로 보관합니다.
