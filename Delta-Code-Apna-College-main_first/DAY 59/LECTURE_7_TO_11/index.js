//file used in this lecture index.js , listings.js(routes)  , listing.js , boilerplates ,reviews.js
//creatdd new files flash.ejs in includes
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js");
const listings = require("./routes/listing.js");
const reviews =require("./routes/reviews.js");
//configure express-session
const session = require("express-session") ;
//configure connect-flash
const flash=require("connect-flash") ;

app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

//confugring session-options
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

//using middleware to use everywhere session
app.use(session(sessionoption)) ;
//using flash
app.use(flash()) ;

app.get("/", (req, res) => {
    res.send("Hi, I am root");
});

//matking flash reachable to all
app.use( (req,res,next)=>{
    res.locals.success = req.flash("success") ;
    res.locals.error = req.flash("error");
    // console.log(success) ;
    next();
})




main()
    .then(() => console.log("connected to DB"))
    .catch((err) => console.log(err));

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
}


app.use("/listings", listings);

app.use("/listings/:_id/reviews",reviews) ;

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