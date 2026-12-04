# Web / TypeScript SDK · v0.3.0

[한국어](README.ko.md)

A JavaScript client with TypeScript declarations for the Rust API.

## Installation

Install the release tarball in your web project.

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

The server returns a receipt after saving the report in SQLite. In a browser, serve the app and API from the same origin or configure the reverse proxy to allow the app origin, JSON requests and the Authorization header.

## Run the example

Start the [Rust server](https://github.com/Rust-Inside/sample-rust-core). Set the same `SAMPLE_API_TOKEN` in your shell and run the example from main with Node.js 22+. `SAMPLE_API_ORIGIN` defaults to `http://127.0.0.1:8080`.

```sh
cd example
npm install
npm start
```

[Example source](https://github.com/Rust-Inside/sample-web-sdk/blob/main/example/report.mjs) · [v0.3.0 release](https://github.com/Rust-Inside/sample-web-sdk/releases/tag/v0.3.0) · [MIT](LICENSE)
