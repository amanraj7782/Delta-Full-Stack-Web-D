const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Listing = require("../models/listing.js");
const {isLoggedin , isOwner , validatelisting} = require("../middleware.js") ;
//importing async function from listings from controllers
const listingcontroller = require("../controllers/listings.js") ;
//using multer to upload images
const multer  = require('multer')
//requiring cloudconfig
const {storage}=require("../cloudConfig.js") ;

const upload = multer({ storage }) ;


//index funtion is in listing/controller
//same routes are combined using router.route
// router.get("/", wrapAsync(listingcontroller.index));
// router.post("/", validatelisting,isLoggedin, wrapAsync(listingcontroller.updateListing));


router.route("/")
.get( wrapAsync(listingcontroller.index))
.post(isLoggedin,
  validatelisting,
  upload.single("listing[image]"),
   wrapAsync(listingcontroller.updateListing))



router.get("/new",isLoggedin,listingcontroller.rendernewform);


router.route("/:id")
.get( wrapAsync( listingcontroller.showlisting))
.delete(isLoggedin,isOwner ,wrapAsync( listingcontroller.destroyListing)) ;



router.route("/:id/edit")
.get(isLoggedin,isOwner ,wrapAsync(listingcontroller.createListing))
.put(
  isLoggedin,isOwner,
  validatelisting,
  wrapAsync( listingcontroller.renderEdit)
);



module.exports = router;