const API = 'http://localhost:4000';

const out = document.getElementById('out');
const form = document.getElementById('uploadForm');
const pingBtn = document.getElementById('pingBtn');

pingBtn.addEventListener('click', async () => {
  out.textContent = 'Pinging...';
  const r = await fetch(API + '/ping');
  const j = await r.json();
  out.textContent = JSON.stringify(j, null, 2);
});

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const fd = new FormData(form);
  out.textContent = 'Uploading...';
  try {
    const r = await fetch(API + '/upload', { method: 'POST', body: fd });
    const j = await r.json();
    out.textContent = JSON.stringify(j, null, 2);
  } catch (err) {
    out.textContent = 'Error: ' + err.message;
  }
});
