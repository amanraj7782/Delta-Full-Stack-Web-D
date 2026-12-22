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
     url:String,
     filename:String
  },
  price: {
   type: Number,
   default:0
  },
  location: String,
  country: String,
  reviews:[
    {
      type: Schema.Types.ObjectId ,
      ref:"Review"
    }
  ],
  // adding authorization functionility
  owner:{
      type:Schema.Types.ObjectId ,
      ref:"User"
  }
});


listingSchema.post("findOneAndDelete", async (listing) => {
  if (listing) {
    await review.deleteMany({ _id: { $in: listing.reviews } });
  }
});

const Listing = mongoose.model('listing', listingSchema);


module.exports =Listing ;