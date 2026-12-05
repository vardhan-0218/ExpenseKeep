const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const ROOT = __dirname;
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon'
};

const API_HOST = '127.0.0.1';
const API_PORT = Number(process.env.API_PORT || 3000);

function proxyApi(req, res) {
  const proxyReq = http.request(
    { hostname: API_HOST, port: API_PORT, path: req.url, method: req.method, headers: req.headers },
    proxyRes => {
      res.writeHead(proxyRes.statusCode || 502, proxyRes.headers);
      proxyRes.pipe(res);
    }
  );
  proxyReq.on('error', () => {
    res.writeHead(502, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({
      success: false,
      error: `Backend API is not running on http://localhost:${API_PORT}. Start it with "npm start" in the backend folder.`
    }));
  });
  req.pipe(proxyReq);
}

function serveStatic(req, res) {
  const reqPath = decodeURIComponent((req.url || '/').split('?')[0]);
  const relPath = reqPath === '/' ? 'index.html' : reqPath.replace(/^\/+/, '');
  const fullPath = path.resolve(ROOT, relPath);
  if (!fullPath.startsWith(ROOT + path.sep) && fullPath !== ROOT) {
    res.writeHead(403);
    return res.end('Forbidden');
  }
  fs.readFile(fullPath, (err, data) => {
    if (err) {
      res.writeHead(404);
      return res.end('Not found');
    }
    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    res.end(data);
  });
}

function startServer(port) {
  const server = http.createServer((req, res) => {
    if ((req.url || '').startsWith('/api')) return proxyApi(req, res);
    serveStatic(req, res);
  });
  server.on('error', err => {
    if (err.code === 'EADDRINUSE' && port < 8099) {
      startServer(port + 1);
    } else {
      console.error('Failed to start frontend server:', err.message);
      process.exit(1);
    }
  });
  server.listen(port, () => {
    const url = `http://localhost:${port}`;
    console.log(`ExpenseKeep frontend running at ${url}`);
    console.log(`Make sure the backend server is also running at http://localhost:${API_PORT}`);
    if (!process.env.NO_OPEN && process.platform === 'win32') {
      exec(`start "" "${url}"`);
    }
  });
}

startServer(Number(process.env.PORT || 8080));
