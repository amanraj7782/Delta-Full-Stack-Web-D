// Import the Express framework
const express = require("express");

// Create a new router object to handle routes for a specific path 
const router = express.Router();

// Index - users: Define a GET route for the root of this router ("/")
router.get("/", (req, res) => {
    // Send a response when the client requests the main list or index
    res.send("GET for users");
});

// Show - users: Define a GET route with a dynamic path parameter ":id"
router.get("/:id", (req, res) => {
    // Send a response indicating it's showing a specific item based on its ID
    res.send("GET for show users");
});

// Post - users: Define a POST route for the root ("/") to handle data submission
router.post("/", (req, res) => {
    // Send a response confirming that new data is being created/posted
    res.send("POST for users");
});

// Delete - users: Define a DELETE route with a dynamic path parameter ":_id"
router.delete("/:_id", (req, res) => {
    // Send a response confirming the deletion of the specified item
    res.send("Delete");
});

// Export the router object so it can be mounted in the main server file
module.exports = router;