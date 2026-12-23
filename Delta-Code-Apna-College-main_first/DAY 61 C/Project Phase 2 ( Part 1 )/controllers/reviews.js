const Listing = require("../models/listing.js");
const Review = require("../models/reviews.js");


module.exports.createreview=async (req, res) => {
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
  } ;


module.exports.destroyReview =async (req, res) => {
    let { _id, reviewID } = req.params;
    await Listing.findByIdAndUpdate(_id, { $pull: { reviews: reviewID } });
    await Review.findByIdAndDelete(reviewID);
    req.flash("success", "Review Deleted!");
    res.redirect(`/listings/${_id}`);
  };