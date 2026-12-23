const User= require("../models/user.js") ;


module.exports.renderSignup =(req,res)=>{
    res.render("users/signup.ejs");
} ;



module.exports.signup=async (req, res, next) => {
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
  };


module.exports.renderLoginForm =  (req,res)=>{
    res.render("users/login.ejs");
}

module.exports.login = async (req, res) => {
        req.flash("success", "Welcome to Wanderlust, You are logged in.");
        let redirectUrl = res.locals.redirectUrl || "/listings";
        res.redirect(redirectUrl);
    };



module.exports.logout = (req,res,next)=>{
    req.logout((error)=>{
        if(error){
           return  next(error);
        }
        req.flash("success","you are logged out!") ;
        res.redirect("/listings") ;
    })
 };