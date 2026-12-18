const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Listing = require("../models/listing.js");
const Review = require("../models/reviews.js");
const { listingSchema, } = require("../schema.js");


const validatelisting = (req, res, next) => {
    let { error } = listingSchema.validate(req.body);
    if (error) {
        let errorMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errorMsg);
    } else {
        next();
    }
};


router.get("/", wrapAsync(async (req, res) => {
    let alllistings = await Listing.find({});
    res.render("./listings/index.ejs", { alllistings });
}));


router.get("/new", (req, res) => {
    res.render("./listings/newpost.ejs");
});


router.get("/:id", wrapAsync(async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id).populate("reviews");
    //if listing dont not exist
    if( !listing){
        req.flash("error","Listing you requested for Does not exist!");
        return res.redirect("/listings") ;
    }
    res.render("./listings/show.ejs", { listing });
}));


router.get("/:_id/edit", wrapAsync(async (req, res) => {
    let { _id: id } = req.params;
    const dataa = await Listing.findById(id);
     //if listing dont not exist
    if( !dataa){
        req.flash("error","Listing you requested for Does not exist!");
        return res.redirect("/listings") ;
    }
    res.render("./listings/edit.ejs", { dataa });
}));


router.post("/", validatelisting, wrapAsync(async (req, res) => {
    const newpost = new Listing(req.body.listing);
    await newpost.save();
    //displaying the flash here
    req.flash("success","New Listing Created!") ;
    res.redirect("/listings");
}));


router.put("/:id/edit", validatelisting, wrapAsync(async (req, res) => {
    if (!req.body.listing) {
        throw new ExpressError(404, "Send valid data for listing");
    }
    let { id } = req.params;
    const updatedlisting = req.body.listing;
    await Listing.findByIdAndUpdate(id, { ...updatedlisting });
    //flash message
    req.flash("success","Listing updated!")
    res.redirect(`/listings/${id}`);
}));


router.delete("/:id", wrapAsync(async (req, res) => {
    let { id } = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success", "Listing Deleted!");
    res.redirect("/listings");
}));

// router.delete("/:_id/reviews/:reviewID", wrapAsync(async (req, res) => {
//     let { _id, reviewID } = req.params;
//     await Listing.findByIdAndUpdate(_id, { $pull: { reviews: reviewID } });
//     await Review.findByIdAndDelete(reviewID);
//     res.redirect(`/listings/${_id}`);
// }));

module.exports = router;