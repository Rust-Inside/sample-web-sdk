# Web / TypeScript SDK · v0.3.0

[한국어](README.ko.md)

Use this HTTP client to read the signed-in profile and submit a post report. The Rust server saves the report in SQLite and returns a receipt.

## Installation

Install the published npm tarball in a web project. It contains the JavaScript client and TypeScript declarations.

```sh
npm install https://github.com/Rust-Inside/sample-web-sdk/releases/download/v0.3.0/sample-rust-core-web-0.3.0.tgz
```

## Read a profile and report a post

```js
import { Configuration, DefaultApi, ReportReason } from 'sample-rust-core-web';

const api = new DefaultApi(new Configuration({ basePath: origin, apiKey: `Bearer ${token}` }));
const profile = await api.getMe();
const receipt = await api.report({ reportRequest: { targetId: 'post-42', reason: ReportReason.Spam } });
```

Run the example with Node.js 22+. In a browser, serve the app and API on the same origin or configure your reverse proxy for the app origin, JSON and the Authorization header.

## Run the example

Start the [Rust server](https://github.com/Rust-Inside/sample-rust-core), set the same `SAMPLE_API_TOKEN` in the example shell, and run from the default branch of this repository. `SAMPLE_API_ORIGIN` defaults to `http://127.0.0.1:8080`.

```sh
cd example
npm install
npm start
```

[Example source](https://github.com/Rust-Inside/sample-web-sdk/blob/main/example/report.mjs) · [v0.3.0 release](https://github.com/Rust-Inside/sample-web-sdk/releases/tag/v0.3.0) · [MIT](LICENSE)
