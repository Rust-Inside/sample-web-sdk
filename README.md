# Web / TypeScript SDK

[한국어](README.ko.md)

Use `canReport` to check the viewer and author IDs from the feed locally. Call `report` to submit the report and receive a receipt. The server checks the same Rust rule against its database.

## Install

Install the release tarball with npm.

```sh
npm install https://github.com/Rust-Inside/sample-web-sdk/releases/download/v0.4.0/sample-rust-core-web-0.4.0.tgz
```

## Report a post

```js
import { Configuration, DefaultApi, ReportReason } from 'sample-rust-core-web';

const api = new DefaultApi(new Configuration({ basePath: origin, apiKey: `Bearer ${token}` }));
if (api.canReport(viewerId, post.author_id)) {
  const receipt = await api.report({
    reportRequest: { targetId: post.id, reason: ReportReason.Spam },
  });
}
```

## Run the example

Set `SAMPLE_API_TOKEN` to the running server’s token. The example uses `http://127.0.0.1:8080` by default. Set `SAMPLE_API_ORIGIN` to use another server.

```sh
cd example
npm install
npm start
```

For the browser example, run `npm run dev` with Node.js 22.12+. Only other users’ posts have a report button.

The attachment example uses the upload endpoints on the server’s main branch. Set `SAMPLE_ATTACHMENT` to an absolute file path for the CLI to check the server policy and attach the file after reporting. In the browser, submit a report, open the attachment control and select a file.

[Example](https://github.com/Rust-Inside/sample-web-sdk/blob/main/example/report.mjs) · [GitHub Release](https://github.com/Rust-Inside/sample-web-sdk/releases/tag/v0.4.0) · [Run the server](https://github.com/Rust-Inside/sample-server-sdk)
