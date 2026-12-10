const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Listing = require("../models/listing.js");
const Review = require("../models/reviews.js");
const { listingSchema, } = require("../schema.js");


// Validation middleware moved here to prevent circular dependency with index.js
const validatelisting = (req, res, next) => {
    let { error } = listingSchema.validate(req.body);
    if (error) {
        let errorMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errorMsg);
    } else {
        next();
    }
};

// Index Route
router.get("/", wrapAsync(async (req, res) => {
    let alllistings = await Listing.find({});
    res.render("./listings/index.ejs", { alllistings });
}));

// New Route
router.get("/new", (req, res) => {
    res.render("./listings/newpost.ejs");
});

// Show Route
router.get("/:id", wrapAsync(async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id).populate("reviews");
    res.render("./listings/show.ejs", { listing });
}));

// Edit Route
router.get("/:_id/edit", wrapAsync(async (req, res) => {
    let { _id: id } = req.params;
    const dataa = await Listing.findById(id);
    res.render("./listings/edit.ejs", { dataa });
}));

// Create Route
router.post("/", validatelisting, wrapAsync(async (req, res) => {
    const newpost = new Listing(req.body.listing);
    await newpost.save();
    res.redirect("/listings");
}));

// Update Route
router.put("/:id/edit", validatelisting, wrapAsync(async (req, res) => {
    if (!req.body.listing) {
        throw new ExpressError(404, "Send valid data for listing");
    }
    let { id } = req.params;
    const updatedlisting = req.body.listing;
    await Listing.findByIdAndUpdate(id, { ...updatedlisting });
    res.redirect(`/listings/${id}`);
}));


// Delete Review Route
router.delete("/:_id/reviews/:reviewID", wrapAsync(async (req, res) => {
    let { _id, reviewID } = req.params;
    await Listing.findByIdAndUpdate(_id, { $pull: { reviews: reviewID } });
    await Review.findByIdAndDelete(reviewID);
    res.redirect(`/listings/${_id}`);
}));

module.exports = router;