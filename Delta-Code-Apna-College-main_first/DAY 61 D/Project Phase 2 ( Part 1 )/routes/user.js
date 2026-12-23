const express = require("express") ;
const router =express.Router({mergeParams:true}) ;
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport") ;
const {saveRedirectUrl} =require("../middleware.js")
const usercontroller = require("../controllers/users.js") ;


router.route("/signup")
.get( usercontroller.renderSignup ) 
.post(
  wrapAsync( usercontroller.signup)
);


router.route("/login")
.get( usercontroller.renderLoginForm) 
.post(
    saveRedirectUrl,
    passport.authenticate("local", {
        failureRedirect: "/login",
        failureFlash: true,
    }),
     usercontroller.login
);


router.get("/logout", usercontroller.logout) ;

module.exports = router ;



