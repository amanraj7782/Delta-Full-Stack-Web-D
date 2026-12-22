const express = require("express") ;
const router =express.Router({mergeParams:true}) ;
const User= require("../models/user.js") ;
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport") ;
const {saveRedirectUrl} =require("../middleware.js")

router.get("/signup",(req,res)=>{
    res.render("users/signup.ejs");
})

router.post(
  "/signup",
  wrapAsync(async (req, res, next) => {
    try {
      let { username, email, password } = req.body;
      const newuser = new User({ email, username });
      const registereduser = await User.register(newuser, password);
      console.log(registereduser);

      // automatically login
      req.login(registereduser, (error) => {
        if (error) {
          return next(error);
        }
        req.flash("success", "Welcome to Wanderlust!");
        res.redirect("/listings");
      });
    } catch (er) {
      req.flash("error", er.message);
      res.redirect("/signup");
    }
  })
);


router.get("/login",(req,res)=>{
    res.render("users/login.ejs");
})


router.post(
    "/login",
    saveRedirectUrl,
    passport.authenticate("local", {
        failureRedirect: "/login",
        failureFlash: true,
    }),
    async (req, res) => {
        req.flash("success", "Welcome to Wanderlust, You are logged in.");
        // 3. Use res.locals.redirectUrl, and fall back to "/listings" if user logged in directly
        let redirectUrl = res.locals.redirectUrl || "/listings";
        res.redirect(redirectUrl);
    }
);



 router.get("/logout",(req,res,next)=>{
    req.logout((error)=>{
        if(error){
           return  next(error);
        }
        req.flash("success","you are logged out!") ;
        res.redirect("/listings") ;
    })
 })

module.exports = router ;