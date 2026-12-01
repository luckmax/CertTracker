// this is the model for a user who logs in with google or github
// I don't save any passwords, google and github handle that part

let mongoose = require('mongoose');

let userModel = mongoose.Schema({
  displayName: String,   // the name from their google or github account
  email: String,         // their email (github sometimes keeps it private)
  provider: String,      // "google" or "github"
  providerId: String,    // the user's id from google or github
  created: {
    type: Date,
    default: Date.now    // when they first logged in
  }
},
{
  collection: "users"
});

module.exports = mongoose.model('User', userModel);