# Creating a Simple Web Server with Node.js (Laundry Wallah)

## Project Overview
A web server built with the Node.js **`http` module only** (no Express or other packages). It serves different HTML pages for different routes, sends proper HTTP status codes, shows a custom 404 page for wrong routes and logs every request. The pages are styled with CSS and use a laundry service theme.

## Routes
| Route | What it does | Status |
|-------|--------------|--------|
| `/home` | Home page | 200 |
| `/about` | About page | 200 |
| `/contact` | Contact page | 200 |
| `/services` | Services and price list (extra route) | 200 |
| `/api/status` | Server information as JSON (extra route) | 200 |
| `/` | Redirects to `/home` | 301 |
| `/css/style.css` | The stylesheet | 200 |
| any other route | Custom 404 page | 404 |
| non GET / HEAD requests (POST, DELETE...) | "Method Not Allowed" page | 405 |
| bad url (broken `%` code) | "Bad Request" page | 400 |
| unexpected error in the server | "Server Error" page, the server keeps running | 500 |

## Decisions Made During the Enhancement Process
1. **Only the built-in `http` module:** as the task asks, no framework is used. Routing, file sending and errors are all written by hand.
2. **Modular code:** every job has its own file in `src/` - `config.js` (settings), `logger.js` (request log), `fileHandler.js` (reading and sending files), `router.js` (which url goes where) and `app.js` (creates the server). `server.js` only starts it.
3. **Asynchronous code:** files are read with `fs/promises` and `async/await`, so a slow file never blocks the other visitors. The page, the navbar and the footer are read at the same time with `Promise.all`.
4. **Shared navbar and footer:** they are written once in `views/partials/` and put into every page using placeholders like `{{nav}}`. The link of the current page is highlighted automatically.
5. **Routing table:** an object maps the url (`/home`) to the page file (`home.html`). The router also ignores the query string (`/home?x=1`), a slash at the end (`/home/`) and capital letters in page routes.
6. **Correct status codes and headers:** 200, 301, 400, 404, 405 and 500 are used, with the right `Content-Type`, `Content-Length` and the `Allow` header on a 405 response.
7. **Custom 404 page:** it has the site design and shows the address that was not found. The address is escaped, so html typed in the url can not run on the page.
8. **Safe file serving:** only files inside the `public/` folder can be downloaded, urls like `/../server.js` are blocked.
9. **Error handling:** everything is inside a `try / catch`, so a problem (for example a missing page file) gives a 500 page and the server keeps running. A message is also shown if the port is already in use.
10. **Request logging:** one line for every request with time, method, url, status code and how long it took.
11. **CSS styling and responsive design:** the css file is served by the server itself. The layout works on mobile, with a dropdown menu made only with CSS (no JavaScript).
12. **Ready for hosting:** the port is read from the `PORT` variable (hosting sites set it) and the server closes properly when the host stops it.

## Testing
- `npm test` starts the server on a free port and checks 17 requests (all routes, redirect, 404, 405, 400, css file, HEAD request, path tricks, query string...). All 17 pass.
- `test-logs.txt` has the test results, `curl` requests with the responses (status codes and headers), a 500 error test and the console log of the server.
- `screenshots/` has the browser screenshots of every route:
  - `01-home.png`, `02-about.png`, `03-contact.png`, `04-services.png`
  - `05-404-page.png` (custom 404 page), `06-api-status-json.png` (JSON route)
  - `07-mobile-menu.png` (mobile view with the menu open)

## How to Run
1. Install Node.js (version 18 or newer)
2. Open the folder in a terminal
3. Start the server: `npm start` (or `node server.js`)
4. Open http://localhost:3000/home in the browser

To use another port: `PORT=4000 node server.js` (on Windows Command Prompt: `set PORT=4000 && node server.js`).

## Deployment (Render)
The server is deployed as a free Web Service on Render:
- Build command: `npm install`
- Start command: `npm start`
- The live link is given in the submission portal.

## Folder Structure
- server.js - starts the server
- package.json
- src/ - config.js, logger.js, fileHandler.js, router.js, app.js
- views/ - home.html, about.html, contact.html, services.html, 404.html, error.html
- views/partials/ - nav.html, footer.html
- public/css/style.css
- test/check-routes.js
- test-logs.txt
- screenshots/
- README.md
