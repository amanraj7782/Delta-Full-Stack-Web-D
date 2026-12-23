const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Listing = require("../models/listing.js");
const Review = require("../models/reviews.js");
const { isLoggedin, validateReview ,isReviewAuthor} = require("../middleware.js");
const reviewController = require("../controllers/reviews.js") ;

router.post(
  "/",
  isLoggedin,
  validateReview,
  wrapAsync(reviewController.createreview) 
);

router.delete(
  "/:reviewID",
  isLoggedin,isReviewAuthor,
  wrapAsync( reviewController.destroyReview)
);


module.exports = router;