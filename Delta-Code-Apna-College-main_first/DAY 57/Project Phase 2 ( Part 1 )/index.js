// lecture 3 creating review model
//created a file reviews.js in models folder
// index.js , review.js,listing.js

let {listingSchema}= require("./schema.js");


const wrapAsync=require("./utils/wrapAsync.js");


const ExpressError =require("./utils/ExpressError.js");

const ejsmate = require("ejs-mate") ;

const express = require("express") ;

const app=express();


app.engine('ejs', ejsmate);

const mongoose = require("mongoose") ;


const Listing= require("./models/listing") ;

const path= require("path") ;

const  methodOverride = require('method-override') ;

//requiring review model
const review=require("./models/reviews.js")

app.set("view engine","ejs") ;
app.set("views",path.join(__dirname,"views"));

app.use(express.urlencoded( {extended:true })) ;

app.use(methodOverride('_method'));


app.use(express.static(path.join(__dirname,"public"))) ;

main()
.then(()=>{console.log("connected to DB");})
.catch((err)=>{ console.log(err);});

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');

}


let port=8080;
app.listen(port,()=>{
    console.log("Server is listning to the port 8080") ;
})

app.get("/",(req,res)=>{
    res.send("Hi , i am root ") ;
})


app.get("/listings", wrapAsync (async(req,res,next)=>{
   let alllistings= await Listing.find({}) ;
   res.render("./listings/index.ejs",{alllistings}) ;

}) )



app.get("/listings/new",(req,res)=>{
    res.render("./listings/newpost.ejs") ;
})



const validatelisting=(req,res,next)=>{
        let {error}=listingSchema.validate(req.body) ;
        if (error)
         {
            let errorMsg= error.details.map((el)=>el.message).join(",");
             throw new ExpressError(400, errorMsg);
         }
        else{
           next(); 
        }
      
};




app.post( "/listings", validatelisting  ,wrapAsync( async (req,res,next)=>{

    const newpost = new Listing(req.body.listing);
    await newpost.save();
    res.redirect("/listings");
       
   
}) )

app.put("/listings/:id/edit",validatelisting ,wrapAsync( async (req,res)=>{
         if( !req.body.listing)
             {
                throw new ExpressError( 404 ,"Send valid data for listing") ;
             }
    let {id}=req.params ;
    const updatedlisting=req.body.listing;
    await Listing.findByIdAndUpdate(id,{...updatedlisting}) ;
    res.redirect(`/listings/${id}`) ;
}))


app.get("/listings/:id",wrapAsync ( async (req,res,next)=>{
   let {id} = req.params ;
   // to send reviews we are using populate
   const listing= await  Listing.findById(id).populate("reviews");
   res.render("./listings/show.ejs",{listing}) ;
}) )


app.get("/listings/:_id/edit",wrapAsync( async(req,res)=>{
    let {_id:id} =req.params ;
    const dataa= await Listing.findById(id);
    res.render("./listings/edit.ejs",{dataa}) ;
}))


app.delete("/listings/:_id/delete",wrapAsync ( async (req,res)=>{
    let {_id}=req.params;
    await Listing.findByIdAndDelete(_id);
    res.redirect("/listings");
}))

//creating reviews route
// POST Route: Create a new review and attach it to a specific listing
app.post("/listing/:_id/reviews", async (req, res) => {
    // 1. Extract the listing's MongoDB ID from the URL parameters
    let { _id } = req.params;

    // 2. Find the corresponding listing document in the database
    let listing = await Listing.findById(_id);

    // 3. Create a new Review document using the form data (req.body.review = { rating, comment })
    let newreview = new review(req.body.review);

    // 4. Add the new review (its ObjectId) into the listing's 'reviews' array
    listing.reviews.push(newreview);

    // 5. Save the new review document into the 'reviews' collection in MongoDB
    await newreview.save();

    // 6. Save the updated listing document so the new review reference is persisted
    await listing.save();

    // 7. Log confirmation in the server console and send a response to the browser
    // console.log("new review saved");
    // res.send("new review saved");

    res.redirect(`/listings/${_id}`) ;
});

//delete route
app.delete( "/listings/:_id/reviews/:reviewID", wrapAsync ( async(req,res)=>{
      let {_id,reviewID}=req.params;
      // find in reviews array and deleting like picking a straw from grassfield i.e pull
      //whenever this findbyidandupdate listing is called then in reviews file reviewschema post will run
      await Listing.findByIdAndUpdate(_id, { $pull :{reviews:reviewID}})
      await review.findByIdAndDelete(reviewID);
      res.redirect(`/listings/${_id}`) ;
}))

app.all("/{*splat}",(req,res,next)=>{
    next( new ExpressError( 404,"Page not found") ) ;
})


// middleware 
app.use( (error , req,res,next)=>{
    let {status=500,message}=error ;
    res.status(status).render("listings/error.ejs", { error });
} )

