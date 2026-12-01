// this file sets up login with google and github using passport
// the client ids and secrets come from the .env file, not from the code

require('dotenv').config();

let passport = require('passport');
let GoogleStrategy = require('passport-google-oauth20').Strategy;
let GitHubStrategy = require('passport-github2').Strategy;
let User = require('../models/user');

// the link of the site (localhost on my laptop, the render link when it's online)
const baseURL = process.env.BASE_URL || 'http://localhost:3000';

// finds the user in the database, or makes a new one the first time they log in
async function findOrCreateUser(provider, profile) {
  let user = await User.findOne({ provider: provider, providerId: profile.id });

  if (!user) {
    user = await User.create({
      displayName: profile.displayName || profile.username,
      email: (profile.emails && profile.emails.length > 0) ? profile.emails[0].value : '',
      provider: provider,
      providerId: profile.id
    });
  }
  return user;
}

// google login
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: baseURL + '/auth/google/callback'
  },
  async (accessToken, refreshToken, profile, done) => {
    try {
      const user = await findOrCreateUser('google', profile);
      return done(null, user);
    }
    catch (err) {
      return done(err);
    }
  }
));

// github login
passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: baseURL + '/auth/github/callback',
    scope: ['user:email']
  },
  async (accessToken, refreshToken, profile, done) => {
    try {
      const user = await findOrCreateUser('github', profile);
      return done(null, user);
    }
    catch (err) {
      return done(err);
    }
  }
));

// saves just the user's _id in the session
passport.serializeUser((user, done) => {
  done(null, user._id.toString());
});

// gets the full user back from the database using that _id
passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  }
  catch (err) {
    done(err);
  }
});

module.exports = passport;