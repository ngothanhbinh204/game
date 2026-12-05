
const http = require('http')
const fs = require('fs')
const path = require('path')

const root = __dirname

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.wasm': 'application/wasm',
  '.data': 'application/octet-stream'
}

http.createServer((req, res) => {
  const pathname = decodeURIComponent(
    new URL(req.url, 'http://localhost').pathname
  )

  // Mặc định trả về index.html
  const relativePath = pathname === '/'
    ? 'index.html'
    : pathname.slice(1)

  const filePath = path.resolve(root, relativePath)

  // Chặn truy cập ra ngoài thư mục dự án
  if (filePath !== root &&
      !filePath.startsWith(root + path.sep)) {
    res.writeHead(403)
    return res.end('Forbidden')
  }

  if (!fs.existsSync(filePath) ||
      !fs.statSync(filePath).isFile()) {
    res.writeHead(404)
    return res.end('Not Found: ' + pathname)
  }

  const isCompressed = filePath.endsWith('.br')

  const originalPath = isCompressed
    ? filePath.slice(0, -3)
    : filePath

  const ext = path.extname(originalPath)

  res.setHeader(
    'Content-Type',
    mimeTypes[ext] || 'application/octet-stream'
  )

  if (isCompressed) {
    res.setHeader('Content-Encoding', 'br')
  }

  fs.createReadStream(filePath).pipe(res)

}).listen(8000, () => {
  console.log('FarmLegend running at http://localhost:8000')
})
