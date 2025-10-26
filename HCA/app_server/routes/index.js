

const homepage = (req,res) => {
  res.render('index', { title: 'Express App' });
};


const express = require('express');
const router = express.Router();
const ctrlMain = require('../Controllers/main');

/* GET homepage. */
router.get('/', ctrlMain.index);

const ctrlLocations = require('../Controllers/locations');
const ctrlabout = require('../Controllers/about');

/* Locations pages */
router.get('/', ctrlLocations.homelist);
router.get('/location', ctrlLocations.locationInfo);
router.get('/location/review/new', ctrlLocations.addReview);

/* about pages */
router.get('/about', ctrlabout.about);

module.exports = router;
