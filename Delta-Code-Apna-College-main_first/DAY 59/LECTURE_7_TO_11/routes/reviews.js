

const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Listing = require("../models/listing.js"); 
const Review = require("../models/reviews.js");


router.post("/", wrapAsync(async (req, res) => {
    let { _id } = req.params;
    let listing = await Listing.findById(_id);
    let newreview = new Review(req.body.review);
    listing.reviews.push(newreview);
    await newreview.save();
    await listing.save();
    //flash message 
    req.flash("success", "New Review Created!");
    res.redirect(`/listings/${_id}`);
}));


router.delete("/:reviewID", wrapAsync(async (req, res) => {
    let { _id, reviewID } = req.params;
    await Listing.findByIdAndUpdate(_id, { $pull: { reviews: reviewID } });
    await Review.findByIdAndDelete(reviewID);
    //flash message
    req.flash("error","Review Deleted!")
    res.redirect(`/listings/${_id}`);
}));

module.exports = router;