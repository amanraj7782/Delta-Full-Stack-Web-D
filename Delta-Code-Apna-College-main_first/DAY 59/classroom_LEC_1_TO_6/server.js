//                                                    lecture one to 3 
// 1. IMPORTING REQUIRED PACKAGES
// Imports the Express framework so we can build a web server.
const express = require("express");

// Creates the actual Express application object. This 'app' variable is what we use to set up our server.
const app = express();

// Imports your custom route handlers from other files (likely containing router setups for '/users' and '/posts').
const users = require("./user.js"); 
const posts = require("./post.js"); 

// Imports the 'express-session' package. This is a middleware that allows the server to remember individual users across multiple requests.
const session = require('express-session');

// 2. CONFIGURING THE SESSION MIDDLEWARE
// 'app.use()' tells Express to run this middleware on every incoming request.
app.use(session({
  // The 'secret' is a cryptographic key used to sign the session ID cookie. 
  // It ensures that users can't tamper with their session ID. (In a real app, this should be a complex, hidden environment variable).
  secret: "mysupersecretstring",
  
  // 'resave: false' tells the server NOT to save the session back to the memory store if nothing inside the session was changed during the request. This saves server resources.
  resave: false,
  
  // 'saveUninitialized: true' tells the server to force a brand new, unmodified session to be saved to the store. 
  // It gives a session ID to every new visitor right away, even if they haven't done anything yet.
  saveUninitialized: true
}))

// 3. SETTING UP ROUTES
// A basic GET route for testing. If you go to 'http://localhost:3000/test', it simply responds with text.
app.get("/test", (req, res) => {
    res.send("test sucessfull") ;
})

// The route where the session magic happens.
app.get("/reqcount", (req, res) => {
    // 'req.session' is an object provided by the express-session middleware. 
    // This 'if' statement checks: "Does this specific user already have a 'count' property in their session?"
    if (req.session.count) {
           // If they do, they have been here before. Increase their count by 1.
           req.session.count++;
        }
    else {
           // If they don't, this is their first time visiting this route. Create the 'count' property and set it to 1.
           req.session.count = 1;
        }
    
    // Send a response back to the browser showing them their personal count.
    res.send(`you send a request ${req.session.count} times`) ;
})

// 4. STARTING THE SERVER
// Defines the port number the server will listen on.
const port = 3000;

// Tells the app to start listening for incoming web traffic on port 3000.
app.listen(port, () => {
    // Prints a message to your terminal so you know it's running. 
    // (Note: The port variable is 3000, but the string here says 8080. You might want to fix that typo so it says 3000!)
    console.log("Server is listening to the port 8080");
});

  


//                            lecture 4 

const express = require("express");
const app = express();
const session = require('express-session');

// 1. CONFIGURATION
const sessionOptions = {
  secret: "mysupersecretstring",
  resave: false,
  saveUninitialized: true
};

app.use(session(sessionOptions));

// 2. THE LOGIN / REGISTER ROUTE
app.get("/register", (req, res) => {
    // Grab the name from the URL query (e.g., ?name=Aman)
    let {name = "ananomyous"} = req.query; 
    
    // Save the name into the server's session memory for this specific user
    req.session.name = name; 
    console.log(req.session.name); 
    
    // THE NEW PART: Instead of sending a text response directly, 
    // you tell the browser: "I saved your data. Now automatically go to the /hello page!"
    res.redirect("/hello");
});

// 3. THE GREETING ROUTE
app.get("/hello", (req, res) => {
     // The browser arrives here with its session cookie. 
     // The server looks inside the session, finds the name you just saved, and uses it.
     res.send(`hello ${req.session.name}`);
});

app.get("/test", (req, res) => {
    res.send("test sucessfull");
});

const port = 3000;

app.listen(port, () => {
    console.log("Server is listening to the port 8080");
});



                                                          //lecture 5
//created new folder views
// created file page.ejs in folder "views"

const express = require("express");
const app = express();
const session = require('express-session');
//requiring flash 
const flash = require('connect-flash');
const path = require("path") ;


//needed for flash messages
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

const sessionOptions = {
  secret: "mysupersecretstring",
  resave: false,
  saveUninitialized: true
};

app.use(session(sessionOptions));
//using flash
app.use(flash());


app.get("/register", (req, res) => {
    let {name = "ananomyous"} = req.query; 
    req.session.name = name; 
    //creating flash 
    req.flash("sucess"," user registered sucessfully ") ;
    // console.log(req.session.name); 
    res.redirect("/hello");
});


app.get("/hello", (req, res) => {
    // console.log(req.flash("sucess"))
     res.render("page.ejs",{ name :req.session.name , msg: req.flash("sucess") }) ;
});

app.get("/test", (req, res) => {
    res.send("test sucessfull");
});

const port = 3000;

app.listen(port, () => {
    console.log("Server is listening to the port 8080");
});


//                                                         lecture 6 


const express = require("express");
const app = express();

const session = require('express-session');
const flash = require('connect-flash');
const path = require("path") ;



app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

const sessionOptions = {
  secret: "mysupersecretstring",
  resave: false,
  saveUninitialized: true
};

app.use(session(sessionOptions));
app.use(flash());

app.use( (req,res,next)=>{
        res.locals.sucessMSG=req.flash("sucess") ;
        res.locals.errorMSG=req.flash("error") ;
        next();
})

app.get("/register", (req, res) => {
    let {name = "ananomyous"} = req.query; 
    req.session.name = name; 
    if(name=="ananomyous")
      {
         req.flash("sucess"," user registered sucessfully ") ;
      }
    else{
           req.flash("error"," some error happened ") ;
        }
    res.redirect("/hello");
});


app.get("/hello", (req, res) => {
    // res.locals.sucessMSG=req.flash("sucess") ;
    // res.locals.errorMSG=req.flash("error") ;
     res.render("page.ejs",{ name :req.session.name }) ;
});

app.get("/test", (req, res) => {
    res.send("test sucessfull");
});

const port = 3000;

app.listen(port, () => {
    console.log("Server is listening to the port 8080");
});