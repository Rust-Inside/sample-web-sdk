# Web / TypeScript SDK · v0.3.0

[English](README.md)

Rust 서버에서 내 프로필을 조회하고 게시물을 신고하는 HTTP 클라이언트입니다. 서버가 SQLite에 신고를 저장하면 접수증을 받습니다.

## 설치

웹 프로젝트에 릴리스의 npm 패키지를 설치하세요. JavaScript 클라이언트와 TypeScript 타입 선언이 함께 들어 있습니다.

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

터미널 예제는 Node.js 22 이상에서 실행할 수 있습니다. 브라우저에서는 웹 앱과 API를 같은 출처로 제공하거나 리버스 프록시에서 앱 출처, JSON 요청, Authorization 헤더를 허용하세요.

## 실행 예제

먼저 [Rust 서버](https://github.com/Rust-Inside/sample-rust-core/blob/main/README.ko.md)를 실행하세요. 서버에 설정한 `SAMPLE_API_TOKEN`을 예제 셸에도 설정하고 이 저장소의 기본 브랜치에서 아래 명령을 실행합니다. 주소는 `SAMPLE_API_ORIGIN`으로 바꿀 수 있고 기본값은 `http://127.0.0.1:8080`입니다.

```sh
cd example
npm install
npm start
```

[실행 코드](https://github.com/Rust-Inside/sample-web-sdk/blob/main/example/report.mjs) · [v0.3.0 릴리스](https://github.com/Rust-Inside/sample-web-sdk/releases/tag/v0.3.0) · [MIT](LICENSE)
