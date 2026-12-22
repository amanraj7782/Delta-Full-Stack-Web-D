const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Listing = require("../models/listing.js");
const Review = require("../models/reviews.js");
const { isLoggedin, validateReview ,isReviewAuthor} = require("../middleware.js");

router.post(
  "/",
  isLoggedin,
  validateReview,
  wrapAsync(async (req, res) => {
    let { _id } = req.params;
    let listing = await Listing.findById(_id);
    let newreview = new Review(req.body.review);
    newreview.author=req.user._id ;
    console.log(newreview) ;
    listing.reviews.push(newreview);
    await newreview.save();
    await listing.save();
    req.flash("success", "New Review Created!");
    res.redirect(`/listings/${_id}`);
  })
);

router.delete(
  "/:reviewID",
  isLoggedin,isReviewAuthor,
  wrapAsync(async (req, res) => {
    let { _id, reviewID } = req.params;
    await Listing.findByIdAndUpdate(_id, { $pull: { reviews: reviewID } });
    await Review.findByIdAndDelete(reviewID);
    req.flash("success", "Review Deleted!");
    res.redirect(`/listings/${_id}`);
  })
);

module.exports = router;