// routes for logging in and out with google and github

let express = require('express');
let router = express.Router();
let passport = require('passport');

/* login page */
router.get('/login', (req, res, next) => {
  // if they're already logged in, send them to the list
  if (req.isAuthenticated()) {
    return res.redirect('/certifications');
  }
  res.render('auth/login', {
    title: 'Login',
    message: req.query.message || ''
  });
});

/* google login */
// sends the user to google to log in
router.get('/auth/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

// google sends them back here after they log in
router.get('/auth/google/callback',
  passport.authenticate('google', { failureRedirect: '/login?message=Google login did not work. Please try again.' }),
  (req, res) => {
    res.redirect('/certifications');
  }
);

/* github login */
// sends the user to github to log in
router.get('/auth/github', passport.authenticate('github', { scope: ['user:email'] }));

// github sends them back here after they log in
router.get('/auth/github/callback',
  passport.authenticate('github', { failureRedirect: '/login?message=GitHub login did not work. Please try again.' }),
  (req, res) => {
    res.redirect('/certifications');
  }
);

/* logout */
router.get('/logout', (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    res.redirect('/');
  });
});

module.exports = router;