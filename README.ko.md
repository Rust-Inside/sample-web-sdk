# Web / TypeScript SDK

[English](README.md)

SDK의 `canReport`는 피드에서 받은 사용자·작성자 ID로 Rust 규칙을 실행합니다. `report`는 서버에 신고를 보내고 접수증을 반환합니다.

## 설치

앱 프로젝트에서 npm으로 릴리스 패키지를 설치하세요.

```sh
npm install https://github.com/Rust-Inside/sample-web-sdk/releases/download/v0.5.0/sample-rust-core-web-0.5.0.tgz
```

## 신고하기

```js
import { Configuration, DefaultApi, ReportReason } from 'sample-rust-core-web';

const api = new DefaultApi(new Configuration({ basePath: origin, apiKey: `Bearer ${token}` }));
if (api.canReport(viewerId, post.author_id)) {
  const receipt = await api.report({
    reportRequest: { targetId: post.id, reason: ReportReason.Spam },
  });
}
```

## 사진·동영상 첨부

파일 선택기에 표시할 확장자와 크기 제한은 `api.uploadPolicy()`로 조회합니다. 신고 접수번호와 선택한 파일(`File`)을 넘기면 SDK가 최신 정책을 확인하고 파일을 전송합니다. 반환값의 `attachmentId`가 첨부 번호입니다.

```js
const attachment = await api.uploadAttachment(receipt.reportId, file);
```

## 예제 실행

실행 중인 서버와 같은 `SAMPLE_API_TOKEN`을 설정하세요. 기본 주소는 `http://127.0.0.1:8080`이며 `SAMPLE_API_ORIGIN`으로 바꿀 수 있습니다.

```sh
cd example
npm install
npm start
```

브라우저 예제는 Node.js 22.12 이상에서 `npm run dev`로 실행하세요. 본인 글에는 신고 버튼이 숨겨집니다.

CLI에서 파일을 첨부하려면 실행 전에 `SAMPLE_ATTACHMENT`에 파일의 절대 경로를 설정하세요. 브라우저에서는 신고 후 **사진·동영상 첨부**를 여세요.

[예제 코드](https://github.com/Rust-Inside/sample-web-sdk/blob/main/example/report.mjs) · [GitHub Release](https://github.com/Rust-Inside/sample-web-sdk/releases/tag/v0.5.0) · [서버 실행](https://github.com/Rust-Inside/sample-server-sdk)
