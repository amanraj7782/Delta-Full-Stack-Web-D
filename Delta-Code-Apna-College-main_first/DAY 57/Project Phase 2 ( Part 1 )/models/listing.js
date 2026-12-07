const mongoose =require("mongoose") ;
const review= require("./reviews.js") ;
const { Schema } = mongoose;

const listingSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  image: {
    filename: {
      type: String,
      default: "listingimage",
    },
    url: {
      type: String,
      default: "https://images.unsplash.com/photo-1625505826533-5c80aca7d157?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGdvYXxlbnww",
      set: (v) =>
        v === ""
          ? "https://images.unsplash.com/photo-1625505826533-5c80aca7d157?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGdvYXxlbnww"
          : v,
    },
  },
  price: {
   type: Number,
   default:0
  },
  location: String,
  country: String,
  // adding reviews to it lecture 3 adding reviews
  reviews:[
    {
      // using populate (mongoose)
      type: Schema.Types.ObjectId ,
      ref:"review"
    }
  ]
});


//post middleware to delete the reviews left behind after post deletion
listingSchema.post("findOneAndDelete", async (listing) => {
  if (listing) {
    await review.deleteMany({ _id: { $in: listing.reviews } });
  }
});

const Listing = mongoose.model('listing', listingSchema);


module.exports =Listing ;