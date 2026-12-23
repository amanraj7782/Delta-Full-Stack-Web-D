const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Listing = require("../models/listing.js");
const {isLoggedin , isOwner , validatelisting} = require("../middleware.js") ;
const listingcontroller = require("../controllers/listings.js") ;
const multer  = require('multer')
const {storage}=require("../cloudConfig.js") ;

const upload = multer({ storage }) ;


router.route("/")
  .get(wrapAsync(listingcontroller.index))
  .post(
    isLoggedin,
    upload.single("listing[image]"), // <-- Move this BEFORE validatelisting
    validatelisting,
    wrapAsync(listingcontroller.updateListing)
  );

router.get("/new", isLoggedin, listingcontroller.rendernewform);

router.route("/:id")
  .get(wrapAsync(listingcontroller.showlisting))
  .delete(isLoggedin, isOwner, wrapAsync(listingcontroller.destroyListing));

router.route("/:id/edit")
  .get(isLoggedin, isOwner, wrapAsync(listingcontroller.createListing))
  .put(
    isLoggedin,
    isOwner,
    upload.single("listing[image]"), // <-- Add this here, BEFORE validatelisting
    validatelisting,
    wrapAsync(listingcontroller.renderEdit)
  );



module.exports = router;