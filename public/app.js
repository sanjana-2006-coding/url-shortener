// public/app.js
const BASE = "http://localhost:4000";

document.getElementById('shortenBtn').addEventListener('click', async () => {
  const longUrl = (document.getElementById('urlInput').value || '').trim();
  const alias = (document.getElementById('aliasInput').value || '').trim();
  const result = document.getElementById('result');
  const error = document.getElementById('error');
  result.innerHTML = ''; error.textContent = '';

  if (!longUrl) { error.textContent = 'Enter a URL'; return; }

  try {
    const body = alias ? { longUrl, customAlias: alias } : { longUrl };
    const res = await fetch(`${BASE}/api/shorten`, {
      method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(body)
    });
    const data = await res.json();
    if (!res.ok) { error.textContent = data.error || 'Server error'; return; }
    const short = `${BASE}/${data.shortId}`;
    result.innerHTML = `<div>Short URL: <a href="${short}" target="_blank">${short}</a></div>`;
  } catch (e) {
    error.textContent = 'Server not reachable';
  }
});
