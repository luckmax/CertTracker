let createError = require('http-errors');
let express = require('express');
let path = require('path');
let cookieParser = require('cookie-parser');
let logger = require('morgan');

let indexRouter = require('../routes/index');
let certificationRouter = require('../routes/certification');
let authRouter = require('../routes/auth');
let app = express();


// connect to my MongoDB Atlas database
let mongoose = require('mongoose');
let DB = require('./db');   // gets the link from db.js

mongoose.connect(DB.URI);
let mongoDB = mongoose.connection;

// shows an error if it can't connect
mongoDB.on('error', console.error.bind(console, 'Connection Error:'));

// shows this message once it connects
mongoDB.once('open', () => {
  console.log('Connected to MongoDB Atlas');
});

// view engine setup
app.set('views', path.join(__dirname, '../views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, '../public')));

// lets my pages use bootstrap and font awesome from node_modules
app.use(express.static(path.join(__dirname, '../node_modules')));

// sessions so the site remembers who's logged in
// the secret comes from .env
let session = require('express-session');
app.use(session({
  secret: process.env.SESSION_SECRET,
  saveUninitialized: false,
  resave: false
}));

// set up passport (google and github login is in config/passport.js)
let passport = require('./passport');
app.use(passport.initialize());
app.use(passport.session());

// lets every page know who's logged in (for the navbar and buttons)
app.use((req, res, next) => {
  res.locals.user = req.user || null;
  next();
});

app.use('/', indexRouter);
app.use('/', authRouter);

app.use('/certifications', certificationRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error', { title: 'Error' });
});

module.exports = app;
