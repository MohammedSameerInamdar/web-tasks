const fs = require('fs/promises')
const path = require('path')
const { VIEWS_DIR, PUBLIC_DIR } = require('./config')

// content type for each file extension
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
}

// titles and messages for the error pages
const ERROR_TEXT = {
  400: { title: 'Bad Request', message: 'The address you typed is not valid.' },
  405: { title: 'Method Not Allowed', message: 'This server only accepts GET requests.' },
  500: { title: 'Server Error', message: 'Something went wrong on our side. Please try again later.' },
}

// stops html from the url being run as code on the page
function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

// sends a response (HEAD requests get only the headers, no body)
function send(res, statusCode, contentType, body, extraHeaders = {}) {
  const buffer = Buffer.isBuffer(body) ? body : Buffer.from(body)

  res.writeHead(statusCode, {
    'Content-Type': contentType,
    'Content-Length': buffer.length,
    'X-Content-Type-Options': 'nosniff',
    ...extraHeaders,
  })

  if (res.req.method === 'HEAD') {
    res.end()
  } else {
    res.end(buffer)
  }
}

// reads an html page and puts the shared navbar and footer inside it
async function renderView(name, values = {}) {
  const [page, nav, footer] = await Promise.all([
    fs.readFile(path.join(VIEWS_DIR, name + '.html'), 'utf8'),
    fs.readFile(path.join(VIEWS_DIR, 'partials', 'nav.html'), 'utf8'),
    fs.readFile(path.join(VIEWS_DIR, 'partials', 'footer.html'), 'utf8'),
  ])

  let html = page.replace('{{nav}}', nav).replace('{{footer}}', footer)

  // {{active_home}} becomes "active" only on the page we are showing
  html = html.replace(/\{\{active_(\w+)\}\}/g, (match, pageName) => {
    return pageName === name ? 'active' : ''
  })

  // other placeholders like {{path}} or {{code}}
  for (const key in values) {
    html = html.split('{{' + key + '}}').join(values[key])
  }

  return html
}

async function sendView(res, name, statusCode = 200, values = {}) {
  const html = await renderView(name, values)
  send(res, statusCode, MIME_TYPES['.html'], html)
}

// the custom 404 page
async function sendNotFound(res, requestedPath) {
  await sendView(res, '404', 404, { path: escapeHtml(requestedPath) })
}

// 400, 405 and 500 pages
async function sendError(res, statusCode, extraHeaders = {}) {
  const text = ERROR_TEXT[statusCode]

  try {
    const html = await renderView('error', {
      code: statusCode,
      title: text.title,
      message: text.message,
    })
    send(res, statusCode, MIME_TYPES['.html'], html, extraHeaders)
  } catch (err) {
    // if even the error page can not be read, send plain text
    send(res, statusCode, 'text/plain; charset=utf-8', statusCode + ' ' + text.title, extraHeaders)
  }
}

function sendJson(res, statusCode, data) {
  send(res, statusCode, MIME_TYPES['.json'], JSON.stringify(data, null, 2))
}

function sendRedirect(res, location) {
  res.writeHead(301, { Location: location, 'Content-Length': 0 })
  res.end()
}

// sends a file from the public folder (css, images...), returns false if there is no such file
async function sendStaticFile(res, urlPath) {
  const filePath = path.join(PUBLIC_DIR, path.normalize(urlPath))

  // do not allow urls that try to get out of the public folder (like ../server.js)
  if (!filePath.startsWith(PUBLIC_DIR + path.sep)) {
    return false
  }

  try {
    const data = await fs.readFile(filePath)
    const type = MIME_TYPES[path.extname(filePath).toLowerCase()] || 'application/octet-stream'
    send(res, 200, type, data)
    return true
  } catch (err) {
    // file not found, or the url is a folder
    if (err.code === 'ENOENT' || err.code === 'EISDIR') {
      return false
    }
    throw err
  }
}

module.exports = {
  sendView,
  sendNotFound,
  sendError,
  sendJson,
  sendRedirect,
  sendStaticFile,
}
