const path = require('path')

// settings of the server in one place
module.exports = {
  // hosting sites (like Render) give the port in the PORT variable
  PORT: process.env.PORT || 3000,
  HOST: '0.0.0.0',
  VIEWS_DIR: path.join(__dirname, '..', 'views'),
  PUBLIC_DIR: path.join(__dirname, '..', 'public'),
}
