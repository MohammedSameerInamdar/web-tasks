const {
  sendView,
  sendNotFound,
  sendError,
  sendJson,
  sendRedirect,
  sendStaticFile,
} = require('./fileHandler')

// url path -> name of the html file in the views folder
const pages = {
  '/home': 'home',
  '/about': 'about',
  '/contact': 'contact',
  '/services': 'services',
}

async function handleRequest(req, res) {
  // this server only reads data, so only GET (and HEAD) are allowed
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return sendError(res, 405, { Allow: 'GET, HEAD' })
  }

  // take only the path of the url (without ?something=1)
  let pathname
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
  } catch (err) {
    return sendError(res, 400)
  }

  // /home/ works the same as /home
  if (pathname.length > 1 && pathname.endsWith('/')) {
    pathname = pathname.slice(0, -1)
  }

  // the main address goes to the home page
  if (pathname === '/') {
    return sendRedirect(res, '/home')
  }

  // html pages
  const pageName = pages[pathname.toLowerCase()]
  if (pageName) {
    return sendView(res, pageName)
  }

  // extra route: server information as json
  if (pathname.toLowerCase() === '/api/status') {
    return sendJson(res, 200, {
      status: 'ok',
      server: 'Laundry Wallah Node.js server',
      nodeVersion: process.version,
      uptimeSeconds: Math.round(process.uptime()),
      time: new Date().toISOString(),
      routes: ['/home', '/about', '/contact', '/services', '/api/status'],
    })
  }

  // css and other files from the public folder
  if (await sendStaticFile(res, pathname)) {
    return
  }

  // nothing matched -> custom 404 page
  return sendNotFound(res, pathname)
}

module.exports = { handleRequest }
