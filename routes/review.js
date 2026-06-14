const express = require('express');
const router = express.Router({mergeParams: true });
const wrapAsync = require('../utils/wrapAsync');
const ExpressError = require('../utils/expressError');
const Review = require('../models/review'); 
const Listing = require('../models/listing');
const {validateReview, isLoggedIn, isReviewAuthor} = require("../middleware");
const reviewController = require("../controllers/reviews");



// reviews
// post route for reviews
router.post('/',
	isLoggedIn,
	validateReview, wrapAsync(reviewController.createReview)); 

// delete route for reviews
router.delete('/:reviewId',
	isLoggedIn,
    isReviewAuthor,
	 wrapAsync(reviewController.deleteReview));

module.exports = router;
