// Import the Express framework
const express = require("express");

// Create an instance of an Express application
const app = express();

// Import the router for user-related routes from 'user.js'
const users = require("./user.js"); 

// Import the router for post-related routes from 'post.js'
const posts = require("./post.js"); 

// Import the cookie-parser middleware to parse Cookie headers
const cookieparser = require('cookie-parser');

// Mount the 'users' router for any requests that start with '/users'
app.use("/users", users); 

// Mount the 'posts' router for any requests that start with '/posts'
app.use("/posts", posts); 

// Enable the cookie-parser middleware and provide a secret string ("secretcode") to sign and verify cookies
app.use(cookieparser("secretcode")); 

// Define a GET route at '/signedcookie'
app.get("/signedcookie", (req, res) => {
    // Set a signed cookie named 'made-in' with the value 'india' (requires the secret code provided above)
    res.cookie("made-in", "india", {signed: true});
    
    // Send a text response back to the client
    res.send("signed cookie sent ... "); 
});

// Define a GET route at '/verify' to check the received cookies
app.get("/verify", (req, res) => {
    // Log standard (unsigned) cookies sent by the client to the server console
    console.log(req.cookies);
    
    // Log signed cookies (verified using the secret key) to the server console
    console.log(req.signedCookies); 
    
    // Send a response confirming verification
    res.send("verified"); 
});

// Define a GET route at '/getcookies'
app.get("/getcookies", (req, res) => {
    // Set an unsigned cookie named 'great' with the value 'hello'
    res.cookie("great", "hello"); 
    
    // Set an unsigned cookie named 'madeIN' with the value 'india'
    res.cookie("madeIN", "india"); 
    
    // Send a text response back to the client
    res.send("sent you some cookies..."); 
});

// Define a GET route at '/greet'
app.get("/greet", (req, res) => {
    // Extract the 'name' cookie, defaulting to "anonymous" if it doesn't exist in the request
    let {name = "anonymous"} = req.cookies; 
    
    // Send a personalized greeting using the extracted cookie value
    res.send(`hi ${name}`); 
});

// Define the root GET route ('/')
app.get("/", (req, res) => {
    // Print all standard cookies as a JavaScript object to the server console
    console.dir(req.cookies);
    
    // Send a simple text response for the home page
    res.send("i am root"); 
});

// Define the port number the server will use
const port = 3000;

// Start the server and listen for incoming connections on the defined port
app.listen(port, () => {
    // Log a message to the terminal when the server successfully starts (Note: variable is 3000, but the log says 8080)
    console.log("Server is listening to the port 8080");
});