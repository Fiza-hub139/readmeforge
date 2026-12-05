// ReadmeForge local server: serves the UI and proxies Gemini so your API key stays private.
const http = require('http'), fs = require('fs'), path = require('path');

// Minimal .env loader (no dependencies)
try {
  fs.readFileSync(path.join(__dirname, '.env'), 'utf8').split('\n').forEach(l => {
    const m = l.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  });
} catch (e) {}

const KEY = process.env.GEMINI_API_KEY;
const MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
const PORT = process.env.PORT || 3000;

const send = (res, code, obj) => { res.writeHead(code, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(obj)); };

http.createServer(async (req, res) => {
  if (req.method === 'GET' && req.url === '/api/health') return send(res, 200, { gemini: !!KEY, model: MODEL });

  if (req.method === 'POST' && req.url === '/api/ai') {
    if (!KEY) return send(res, 500, { error: 'GEMINI_API_KEY missing in .env' });
    let body = ''; for await (const c of req) body += c;
    try {
      const { prompt } = JSON.parse(body);
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': KEY },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      });
      const data = await r.json();
      if (!r.ok) return send(res, r.status, { error: data.error?.message || 'Gemini error' });
      const text = (data.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('');
      return send(res, 200, { text });
    } catch (e) { return send(res, 500, { error: String(e.message || e) }); }
  }

  // static files
  const file = path.join(__dirname, 'public', req.url === '/' ? 'index.html' : req.url.split('?')[0]);
  if (!file.startsWith(path.join(__dirname, 'public'))) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, buf) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': file.endsWith('.html') ? 'text/html; charset=utf-8' : 'application/octet-stream' });
    res.end(buf);
  });
}).listen(PORT, () => console.log(`ReadmeForge running at http://localhost:${PORT}  (Gemini: ${KEY ? 'on' : 'OFF - add key to .env'})`));
