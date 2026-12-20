// creater user.js in models , created new route user.js ,created another folder in veiws i.e. users and ccreated signup.ejs in it and login.ejs,
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js");
const listingrouter=require("./routes/listing.js");
const reviewrouter=require("./routes/reviews.js");
const session = require("express-session") ;
const flash=require("connect-flash") ;
//requiring passport
const passport = require("passport");
const localStrategy = require("passport-local" );
const User=require("./models/user.js");

//creating login/logout
const userrouter=require("./routes/user.js");



app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));


const sessionoption = {
    secret:"mysupersecretcode" ,
    resave:false,
    saveUninitialized :true,
    cookie :{
      expires:Date.now() + 7 * 24 * 60 * 60 *1000 ,
      maxAge: 7 * 24 * 60 * 60 *1000 ,
      httpOnly :true
    }
}


app.use(session(sessionoption)) ;
app.use(flash()) ;

//using passport
app.use(passport.initialize());
app.use(passport.session() ) ;
passport.use( new localStrategy( User.authenticate() ) ) ;
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


app.get("/", (req, res) => {
    res.send("Hi, I am root");
});


app.use( (req,res,next)=>{
    res.locals.success = req.flash("success") ;
    res.locals.error = req.flash("error");
    next();
})

//creating demo user 
/*
app.get("/demouser",async(req,res)=>{
    let fakeuser= new User ({
        email:"student@gmail.com",
        username:"delta-student"
    })
    let registereduser =await User.register(fakeuser,"helloworld") ;
    res.send(registereduser) ;
})
*/

main()
    .then(() => console.log("connected to DB"))
    .catch((err) => console.log(err));

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
}


app.use("/listings", listingrouter);
app.use("/listings/:_id/reviews",reviewrouter) ;
//creating new router 
app.use("/",userrouter) ;



app.all("/{*splat}", (req, res, next) => {
    next(new ExpressError(404, "Page not found"));
});


app.use((error, req, res, next) => {
    let { status = 500, message } = error;
    res.status(status).render("listings/error.ejs", { error });
});

const port = 8080;
app.listen(port, () => {
    console.log("Server is listening to the port 8080");
});