const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Listing = require("../models/listing.js");


//require isLoggedin
const {isLoggedin , isOwner , validatelisting} = require("../middleware.js") ;




router.get("/", wrapAsync(async (req, res) => {
    let alllistings = await Listing.find({});
    res.render("./listings/index.ejs", { alllistings });
}));


//using middleware to authenticate 
router.get("/new",isLoggedin, (req, res) => {
    // //adding loged in check but by this conventional way we need to paste everwhere this lines so we use middlewares
    // if( !req.isAuthenticated()){
    //     req.flash("error","You must be logged in to create  Listing!") ;
    //     return res.redirect("/login") ;
    // }
    res.render("./listings/newpost.ejs");
});


router.get("/:id", wrapAsync(async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id)
        .populate({
            path: "reviews",
            populate: {
                path: "author",
            },
        })
        .populate("owner");
    if (!listing) {
        req.flash("error", "Listing you requested for Does not exist!");
        return res.redirect("/listings");
    }
    res.render("./listings/show.ejs", { listing });
}));

//adding middle to check logedin or not 
router.get("/:id/edit",isLoggedin,isOwner ,wrapAsync(async (req, res) => {
    let {  id } = req.params;
    const dataa = await Listing.findById(id);
    if( !dataa){
        req.flash("error","Listing you requested for Does not exist!");
        return res.redirect("/listings") ;
    }
    res.render("./listings/edit.ejs", { dataa });
}));


router.post("/", validatelisting,isLoggedin, wrapAsync(async (req, res) => {
    const newpost = new Listing(req.body.listing);
    //printing the req.user
    // console.log(rerq.user) ;
    newpost.owner = req.user._id ;
    await newpost.save();
    req.flash("success","New Listing Created!") ;
    res.redirect("/listings");
}));



router.put(
  "/:id/edit",
  isLoggedin,isOwner,
  validatelisting,
  wrapAsync(async (req, res) => {
    if (!req.body.listing) {
      throw new ExpressError(404, "Send valid data for listing");
    }
    let { id } = req.params;
    const updatedlisting = req.body.listing;

    // applying authorization
    // let listing = await Listing.findById(id);
    // if (res.locals.curruser && !listing.owner._id.equals(res.locals.curruser._id)) {
    //   req.flash("error", "You don't have permission to edit");
    //   return res.redirect(`/listings/${id}`);
    // }

    await Listing.findByIdAndUpdate(id, { ...updatedlisting });
    req.flash("success", "Listing updated!");
    res.redirect(`/listings/${id}`);
  })
);


router.delete("/:id",isLoggedin,isOwner ,wrapAsync(async (req, res) => {
    let { id } = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success", "Listing Deleted!");
    res.redirect("/listings");
}));


module.exports = router;