const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8081;
const FRONTEND_DIR = __dirname;

const server = http.createServer((req, res) => {
  // Default to index.html if root is accessed
  let filePath = path.join(FRONTEND_DIR, req.url === '/' ? 'index.html' : req.url);

  // Get file extension
  const extname = String(path.extname(filePath)).toLowerCase();
  const mimeTypes = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.wav': 'audio/wav',
    '.mp4': 'video/mp4',
    '.woff': 'application/font-woff',
    '.ttf': 'application/font-ttf',
    '.eot': 'application/vnd.ms-fontobject',
    '.otf': 'application/font-otf',
    '.wasm': 'application/wasm'
  };

  const contentType = mimeTypes[extname] || 'application/octet-stream';

  fs.readFile(filePath, (error, content) => {
    if (error) {
      if (error.code === 'ENOENT') {
        // Try to serve index.html for SPA routing
        fs.readFile(path.join(FRONTEND_DIR, 'index.html'), (err, defaultContent) => {
          res.writeHead(500, { 'Content-Type': 'text/html' });
          res.end('<h1>404 - File Not Found</h1>', 'utf-8');
        });
      } else {
        res.writeHead(500);
        res.end('Server error: ' + error.code + ' ..\n');
      }
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf-8');
    }
  });
});

server.listen(PORT, () => {
  console.log(`\n🎉 Frontend server is running!`);
  console.log(`📍 Open your browser and navigate to: http://localhost:${PORT}/pages/dashboard.html\n`);
  console.log(`\n💡 Application Features:`);
  console.log(`   ✅ Dashboard (clock, tasks, budget overview)`);
  console.log(`   ✅ AI Chat (powered by OpenAI)`);
  console.log(`   ✅ Friends Management`);
  console.log(`   ✅ Todo List with priorities`);
  console.log(`   ✅ Budget Tracker with charts\n`);
  console.log(`🔄 Backend API: http://localhost:3000`);
  console.log(`⚠️  Press Ctrl+C to stop the server\n`);
});
