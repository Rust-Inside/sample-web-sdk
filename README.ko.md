# Web / TypeScript SDK

[English](README.md)

Rust API를 호출하는 JavaScript 클라이언트입니다. TypeScript 타입 선언도 포함합니다.

## 설치

웹 프로젝트에 릴리스 패키지를 설치하세요.

```sh
npm install https://github.com/Rust-Inside/sample-web-sdk/releases/download/v0.3.0/sample-rust-core-web-0.3.0.tgz
```

## 앱과 서버의 신고 규칙

브라우저와 Node.js는 Rust 규칙을 WebAssembly로 실행합니다. 앱과 서버는 같은 Rust 함수로 본인 글 신고를 막습니다.

```js
const app = await loadReports(location.origin, token);
for (const post of app.posts) {
  if (!post.canReport) continue;
  const receipt = await app.report(post.id);
}
```

실제 버튼은 [브라우저 예제](example/browser.mjs)에서 확인할 수 있습니다.

## 실행 예제

이 저장소 옆에 [sample-rust-core](https://github.com/Rust-Inside/sample-rust-core/blob/main/README.ko.md)의 main을 받아 실행하세요. rustup이 필요합니다. 예제 셸에도 서버와 같은 `SAMPLE_API_TOKEN`을 설정합니다. `SAMPLE_API_ORIGIN` 기본값은 `http://127.0.0.1:8080`입니다.

```sh
bash ../sample-rust-core/scripts/build-policy.sh web example/vendor
cd example
npm install
npm start
```

브라우저에서 버튼을 보려면 example 디렉터리에서 `npm run dev`를 실행하고 표시된 주소를 여세요. 서버 토큰으로 접속하면 `post-42`에만 신고 버튼이 보입니다. 브라우저 예제에는 Node.js 22.12 이상이 필요합니다.

[실행 코드](https://github.com/Rust-Inside/sample-web-sdk/blob/main/example/report.mjs) · [v0.3.0 릴리스](https://github.com/Rust-Inside/sample-web-sdk/releases/tag/v0.3.0) · [MIT](LICENSE)
