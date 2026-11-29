let express = require('express');
let router = express.Router();
let Certification = require('../models/certification');

// the choices for the drop-downs in the add and edit forms
const categories = ['IT & Cloud', 'Safety', 'Health', 'Hospitality', 'Trades', 'Other'];
const statuses = ['Earned', 'In Progress', 'Expired'];

/* Read */
// shows every certification in the database
router.get('/', async (req, res, next) => {
  try {
    const CertList = await Certification.find();
    res.render('certifications/list', {
      title: 'Certifications',
      CertList: CertList
    });
  }
  catch (err) {
    console.log(err);
    res.render('certifications/list', {
      title: 'Certifications',
      CertList: [],
      error: 'Something went wrong. Could not load the certifications.'
    });
  }
});

/* Create */

/* Update */

/* Delete */

module.exports = router;