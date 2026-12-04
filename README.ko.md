# Web / TypeScript SDK · v0.3.0

[English](README.md)

Rust API를 호출하는 JavaScript 클라이언트입니다. TypeScript 타입 선언도 포함합니다.

## 설치

웹 프로젝트에 릴리스 패키지를 설치하세요.

```sh
npm install https://github.com/Rust-Inside/sample-web-sdk/releases/download/v0.3.0/sample-rust-core-web-0.3.0.tgz
```

## 프로필 조회와 신고

```js
import { Configuration, DefaultApi, ReportReason } from 'sample-rust-core-web';

const api = new DefaultApi(new Configuration({ basePath: origin, apiKey: `Bearer ${token}` }));
const profile = await api.getMe();
const receipt = await api.report({ reportRequest: { targetId: 'post-42', reason: ReportReason.Spam } });
```

서버는 신고를 SQLite에 저장한 뒤 접수증을 돌려줍니다. 브라우저에서는 앱과 API를 같은 출처에서 제공하세요. 출처가 다르면 리버스 프록시에서 앱 출처, JSON 요청과 Authorization 헤더를 허용하세요.

## 실행 예제

[Rust 서버](https://github.com/Rust-Inside/sample-rust-core/blob/main/README.ko.md)를 실행하세요. main 브랜치에서 서버와 같은 `SAMPLE_API_TOKEN`을 설정한 뒤 Node.js 22 이상으로 실행하세요. `SAMPLE_API_ORIGIN` 기본값은 `http://127.0.0.1:8080`입니다.

```sh
cd example
npm install
npm start
```

[실행 코드](https://github.com/Rust-Inside/sample-web-sdk/blob/main/example/report.mjs) · [v0.3.0 릴리스](https://github.com/Rust-Inside/sample-web-sdk/releases/tag/v0.3.0) · [MIT](LICENSE)
