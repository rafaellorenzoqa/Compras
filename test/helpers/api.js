const { baseUrl } = require('./config');

// Envia a requisição e devolve { status, headers, body } (body null se vazio/não JSON).
async function request(method, path, { headers = {}, body, rawBody } = {}) {
  const init = { method, headers: { ...headers } };
  if (body !== undefined) {
    init.headers['Content-Type'] = 'application/json';
    init.body = JSON.stringify(body);
  } else if (rawBody !== undefined) {
    init.body = rawBody;
  }
  const res = await fetch(baseUrl + path, init);
  const text = await res.text();
  let json = null;
  try { json = text ? JSON.parse(text) : null; } catch { json = null; }
  return { status: res.status, headers: res.headers, text, body: json };
}

const bearer = (token) => ({ Authorization: `Bearer ${token}` });

module.exports = { request, bearer };
