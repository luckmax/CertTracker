// this file holds my database link
// the real link (with my password) is in the .env file, not here
// .env is in .gitignore so it never goes on github

require('dotenv').config();   // loads the stuff from .env

module.exports = {
  "URI": process.env.MONGO_URI
};