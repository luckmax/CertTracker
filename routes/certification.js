let express = require('express');
let router = express.Router();
let Certification = require('../models/certification');

// the choices for the drop-downs in the add and edit forms
const categories = ['IT & Cloud', 'Safety', 'Health', 'Hospitality', 'Trades', 'Other'];
const statuses = ['Earned', 'In Progress', 'Expired'];


// only lets logged-in users through
// if they're not logged in, it sends them to the login page
function requireAuth(req, res, next) {
  if (!req.isAuthenticated()) {
    return res.redirect('/login?message=Please log in to add, edit or delete certifications.');
  }
  next();
}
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
// shows the empty add form
router.get('/add', requireAuth, async (req, res, next) => {
  try {
    res.render('certifications/add', {
      title: 'Add Certification',
      categories: categories,
      statuses: statuses
    });
  }
  catch (err) {
    console.log(err);
    next(err);
  }
});

// saves the new certification when the form is submitted
router.post('/add', requireAuth, async (req, res, next) => {
  try {
    let newCertification = new Certification({
      "name": req.body.name,
      "provider": req.body.provider,
      "category": req.body.category,
      "status": req.body.status,
      "dateEarned": req.body.dateEarned,
      "expiryDate": req.body.expiryDate || null,   // empty if it never expires
      "credentialId": req.body.credentialId,
      "description": req.body.description
    });
    await Certification.create(newCertification);
    // go back to the list after saving
    res.redirect('/certifications');
  }
  catch (err) {
    console.log(err);
    res.render('certifications/add', {
      title: 'Add Certification',
      categories: categories,
      statuses: statuses,
      error: 'Something went wrong. The certification was not saved.'
    });
  }
});

/* Update */

// shows the edit form with the certification's info already filled in
router.get('/edit/:id', requireAuth, async (req, res, next) => {
  try {
    const id = req.params.id;   // the _id from the link
    const certToEdit = await Certification.findById(id);
    res.render('certifications/edit', {
      title: 'Edit Certification',
      cert: certToEdit,
      categories: categories,
      statuses: statuses
    });
  }
  catch (err) {
    console.log(err);
    next(err);
  }
});

// saves the changes to the same certification
router.post('/edit/:id', requireAuth, async (req, res, next) => {
  try {
    let id = req.params.id;
    let updatedCertification = Certification({
      "_id": id,
      "name": req.body.name,
      "provider": req.body.provider,
      "category": req.body.category,
      "status": req.body.status,
      "dateEarned": req.body.dateEarned,
      "expiryDate": req.body.expiryDate || null,
      "credentialId": req.body.credentialId,
      "description": req.body.description
    });
    await Certification.findByIdAndUpdate(id, updatedCertification);
    res.redirect('/certifications');
  }
  catch (err) {
    console.log(err);
    next(err);
  }
});

/* Delete */

// deletes the certification with this _id
// the "are you sure?" pop-up happens before this, in public/Script/app.js
router.get('/delete/:id', requireAuth, async (req, res, next) => {
  try {
    let id = req.params.id;
    await Certification.deleteOne({ _id: id });
    res.redirect('/certifications');
  }
  catch (err) {
    console.log(err);
    next(err);
  }
});

module.exports = router;