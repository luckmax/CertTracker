#!/usr/bin/env node

/**
 * server.js
 * Starts the web server. Moved here from bin/www (like in class),
 * so the project can be started with "npm start" -> "node server.js".
 */

// Load the Express app from the config folder
let app = require('./config/app');
let debug = require('debug')('certtracker:server');
let http = require('http');

/**
 * Get the port from the environment (Render sets PORT) or use 3000 locally.
 */
let port = normalizePort(process.env.PORT || '3000');
app.set('port', port);

/**
 * Create the HTTP server.
 */
let server = http.createServer(app);

/**
 * Listen on the port, on all network interfaces.
 */
server.listen(port);
server.on('error', onError);
server.on('listening', onListening);

/**
 * Turn the port into a number, a string (named pipe) or false.
 */
function normalizePort(val) {
  let port = parseInt(val, 10);

  if (isNaN(port)) {
    // named pipe
    return val;
  }

  if (port >= 0) {
    // port number
    return port;
  }

  return false;
}

/**
 * Event listener for the HTTP server "error" event.
 */
function onError(error) {
  if (error.syscall !== 'listen') {
    throw error;
  }

  let bind = typeof port === 'string'
    ? 'Pipe ' + port
    : 'Port ' + port;

  // handle specific listen errors with friendly messages
  switch (error.code) {
    case 'EACCES':
      console.error(bind + ' requires elevated privileges');
      process.exit(1);
      break;
    case 'EADDRINUSE':
      console.error(bind + ' is already in use');
      process.exit(1);
      break;
    default:
      throw error;
  }
}

/**
 * Event listener for the HTTP server "listening" event.
 */
function onListening() {
  let addr = server.address();
  let bind = typeof addr === 'string'
    ? 'pipe ' + addr
    : 'port ' + addr.port;
  debug('Listening on ' + bind);
  console.log('CertTrack is running on http://localhost:' + addr.port);
}
