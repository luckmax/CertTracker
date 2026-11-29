let express = require('express');
let router = express.Router();
let Certification = require('../models/certification');

// home page
// it also counts my certifications so the page can show some numbers
async function showHome(req, res, next) {
  try {
    // countDocuments() counts how many are in the database (from tutorial 2B)
    const total = await Certification.countDocuments();
    const earned = await Certification.countDocuments({ status: 'Earned' });
    const inProgress = await Certification.countDocuments({ status: 'In Progress' });

    res.render('index', {
      title: 'Home',
      stats: { total: total, earned: earned, inProgress: inProgress }
    });
  }
  catch (err) {
    // if the database doesn't work, still show the page with 0s
    console.log(err);
    res.render('index', {
      title: 'Home',
      stats: { total: 0, earned: 0, inProgress: 0 }
    });
  }
}

/* GET home page */
router.get('/', showHome);
router.get('/home', showHome);

module.exports = router;