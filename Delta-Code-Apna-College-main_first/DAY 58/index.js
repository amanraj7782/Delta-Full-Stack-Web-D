//created folder routes and in routes created file listing.js and reviews.js
//created new folder classroom just to understand the router
// server.js is created in classroom folder
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js");
const listings = require("./routes/listing.js");
const reviews =require("./routes/reviews.js");

app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));
app.use("/listings/:_id/reviews",reviews) ;

main()
    .then(() => console.log("connected to DB"))
    .catch((err) => console.log(err));

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
}

// Root route (changed from router.get to app.get)
app.get("/", (req, res) => {
    res.send("Hi, I am root");
});

// Mount listings router (path comes first)
app.use("/listings", listings);

// 404 Catch-all Route
app.all("/{*splat}", (req, res, next) => {
    next(new ExpressError(404, "Page not found"));
});

// Global Error Handler
app.use((error, req, res, next) => {
    let { status = 500, message } = error;
    res.status(status).render("listings/error.ejs", { error });
});

const port = 8080;
app.listen(port, () => {
    console.log("Server is listening to the port 8080");
});