const express = require('express');
const router = express.Router();
const wrapAsync = require('../utils/wrapAsync');
const { listingSchema } = require('../schemas');
const ExpressError = require('../utils/expressError');
const Listing = require('../models/listing');
const { isLoggedIn, isOwner,validateListing } = require("../middleware");
const listingController = require("../controllers/listings");


// index route
router.get('/',
	wrapAsync ( listingController.index ));

	// new route
router.get('/new', isLoggedIn, listingController.renderNewFome);


// filter 
	router.get("/filter/:category", listingController.filterRoute);

//search box
router.get("/search", listingController.searchBox);


// show route
router.get('/:id', wrapAsync(listingController.showListing));

// create route
router.post('/',
	 isLoggedIn,
	 validateListing,
	 wrapAsync(listingController.createListing));

// edit route
router.get('/:id/edit',
	isLoggedIn,
	isOwner,
	wrapAsync(listingController.renderEditFome)); 


// update route
router.put("/:id",
	isLoggedIn,
	isOwner,
  validateListing,
  wrapAsync(listingController.updateListing));

  

// delete route
router.delete('/:id',
	isLoggedIn,
	isOwner,
	wrapAsync(listingController.distroyListing));



module.exports = router;