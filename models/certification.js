// this is the model for one certification
// the names here have to match the "name" in my forms exactly

let mongoose = require('mongoose');

let certificationModel = mongoose.Schema({
  name: String,          // like "AWS Certified Cloud Practitioner"
  provider: String,      // who gave it, like "Amazon Web Services"
  category: String,      // IT & Cloud, Safety, Health, Hospitality, Trades or Other
  status: String,        // Earned, In Progress or Expired
  dateEarned: Date,      // when I got it
  expiryDate: Date,      // when it expires (some never do)
  credentialId: String,  // the ID number on the certificate
  description: String    // a short note about it
},
{
  collection: "certifications"   // the collection name in MongoDB
});

module.exports = mongoose.model('Certification', certificationModel);