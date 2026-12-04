import { loadReports } from './report.mjs';

function attachmentForm(api, reportId, container) {
  const fragment = document.querySelector('#attachment').content.cloneNode(true);
  const form = fragment.querySelector('form');
  const input = form.elements.file;
  const submit = form.querySelector('button');
  const message = form.querySelector('output');
  container.append(fragment);

  function showError(error) {
    if (error.reason === 'extension') message.textContent = '서버에서 허용하지 않는 확장자입니다.';
    else if (error.reason === 'size') message.textContent = '허용된 파일 크기를 초과했습니다.';
    else if (error.response?.status === 415) message.textContent = '파일 형식이 확장자 또는 서버의 허용 목록과 일치하지 않습니다.';
    else message.textContent = error.message;
  }

  let rules;
  async function refresh() {
    input.value = '';
    rules = undefined;
    input.disabled = true;
    submit.disabled = true;
    try {
      rules = await api.uploadPolicy();
      const extensions = [...rules.imageExtensions, ...rules.videoExtensions];
      input.accept = extensions.map(ext => '.' + ext).join(',');
      input.disabled = extensions.length === 0;
      message.textContent = extensions.length ? '허용 형식: ' + input.accept : '첨부가 비활성화되어 있습니다.';
    } catch (error) {
      showError(error);
    }
  }

  form.closest('details').addEventListener('toggle', event => {
    if (event.currentTarget.open) refresh();
  });
  input.onchange = () => {
    submit.disabled = true;
    if (!input.files.length || !rules) return;
    try {
      api.validateAttachment(input.files[0], rules);
      message.textContent = '';
      submit.disabled = false;
    } catch (error) {
      showError(error);
    }
  };
  form.onsubmit = async event => {
    event.preventDefault();
    const file = input.files[0];
    if (!file) return;
    submit.disabled = input.disabled = true;
    try {
      const result = await api.uploadAttachment(reportId, file);
      message.textContent = file.name + ' 첨부 완료 · ' + result.attachmentId;
      input.value = '';
    } catch (error) {
      showError(error);
    } finally {
      input.disabled = false;
      submit.disabled = !input.files.length;
    }
  };
}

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
            attachmentForm(app.api, receipt.reportId, row);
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
