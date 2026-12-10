
//  express.Router() creates a modular, mini Express app just for Listing routes.
// Instead of attaching routes to "app" in index.js, we attach them to "router"
// and export it at the bottom of this file.
const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Listing = require("../models/listing.js"); // Added missing Listing model
const Review = require("../models/reviews.js");

// Create Review Route (Full path: POST /listings/:_id/reviews)
router.post("/", wrapAsync(async (req, res) => {
    let { _id } = req.params;
    let listing = await Listing.findById(_id);
    let newreview = new Review(req.body.review);
    listing.reviews.push(newreview);
    await newreview.save();
    await listing.save();
    res.redirect(`/listings/${_id}`);
}));

// Delete Review Route (Full path: DELETE /listings/:_id/reviews/:reviewID)
router.delete("/:reviewID", wrapAsync(async (req, res) => {
    let { _id, reviewID } = req.params;
    await Listing.findByIdAndUpdate(_id, { $pull: { reviews: reviewID } });
    await Review.findByIdAndDelete(reviewID);
    res.redirect(`/listings/${_id}`);
}));

module.exports = router;