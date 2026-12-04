# Web / TypeScript SDK

[한국어](README.ko.md)

A JavaScript client with TypeScript declarations for the Rust API.

## Installation

Install the release tarball in your web project.

```sh
npm install https://github.com/Rust-Inside/sample-web-sdk/releases/download/v0.3.0/sample-rust-core-web-0.3.0.tgz
```

## Shared report rule

The browser and Node.js run the Rust rule as WebAssembly. Both the app and the server use that function to reject self-reports.

```js
const app = await loadReports(location.origin, token);
for (const post of app.posts) {
  if (!post.canReport) continue;
  const receipt = await app.report(post.id);
}
```

See the [browser example](example/browser.mjs) for the button handler.

## Run the example

Clone [sample-rust-core](https://github.com/Rust-Inside/sample-rust-core) next to this repository and run its main branch. Install rustup. Set the same `SAMPLE_API_TOKEN` in the example shell. `SAMPLE_API_ORIGIN` defaults to `http://127.0.0.1:8080`.

```sh
bash ../sample-rust-core/scripts/build-policy.sh web example/vendor
cd example
npm install
npm start
```

For the browser UI, run `npm run dev` from example and open the printed URL. Enter the server token. Only `post-42` has a report button. The dev server requires Node.js 22.12 or newer.

[Example source](https://github.com/Rust-Inside/sample-web-sdk/blob/main/example/report.mjs) · [v0.3.0 release](https://github.com/Rust-Inside/sample-web-sdk/releases/tag/v0.3.0) · [MIT](LICENSE)
