import { defineConfig } from 'vite';

const server = process.env.SAMPLE_API_ORIGIN ?? 'http://127.0.0.1:8080';
export default defineConfig({
  server: { proxy: { '/rpc': server, '/v1': server } },
});
