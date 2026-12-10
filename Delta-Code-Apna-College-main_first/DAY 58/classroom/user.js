// Import the Express framework
const express = require("express");

// Create a new router object to handle routes for a specific path (e.g., '/users')
const router = express.Router();

// Index - users: Define a GET route for the root of this router ("/")
router.get("/", (req, res) => {
    // Send a response when the user requests the list of all users
    res.send("GET for users");
});

// New - users: Define a GET route for "/new" (usually used to serve a form to create a new user)
router.get("/new", (req, res) => {
    // Send a response for the new user form
    res.send("new...............");
});

// Show - users: Define a GET route with a path parameter ":id" to fetch a specific user
router.get("/:id", (req, res) => {
    // Send a response indicating it's showing a specific user based on their ID
    res.send("GET for show users");
});

// Post - users: Define a POST route for the root ("/") to handle form submissions/data creation
router.post("/", (req, res) => {
    // Send a response confirming a new user is being created
    res.send("POST for users");
});

// Delete - users: Define a DELETE route with a path parameter ":_id" to remove a specific user
router.delete("/:_id", (req, res) => {
    // Send a response confirming the deletion of the user
    res.send("Delete");
});

// Export the router object so it can be imported and used in the main server file (e.g., server.js)
module.exports = router;