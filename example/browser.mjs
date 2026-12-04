import { loadReports } from './report.mjs';

const form = document.querySelector('#connect');
const posts = document.querySelector('#posts');
const status = document.querySelector('#status');
form.addEventListener('submit', async event => {
  event.preventDefault();
  posts.replaceChildren();
  status.textContent = '';
  form.querySelector('button').disabled = true;
  try {
    const app = await loadReports(location.origin, form.elements.token.value);
    for (const post of app.posts) {
      const row = document.createElement('li');
      row.textContent = post.id;
      if (post.canReport) {
        const button = document.createElement('button');
        button.textContent = '신고';
        button.onclick = async () => {
          button.disabled = true;
          try {
            const receipt = await app.report(post.id);
            status.textContent = `접수 번호 ${receipt.reportId}`;
          } catch (error) {
            if ([403, 404].includes(error.response?.status)) {
              status.textContent = '이 게시물은 더 이상 신고할 수 없습니다. 게시물을 다시 불러오세요.';
            } else {
              status.textContent = error.message;
              button.disabled = false;
            }
          }
        };
        row.append(button);
      }
      posts.append(row);
    }
  } catch (error) {
    status.textContent = error.message;
  } finally {
    form.querySelector('button').disabled = false;
  }
});
