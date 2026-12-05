// Project Phase 1 (Part C) — Lectures 1–8 Setup Notes:
// 1. Created a "js" folder inside the "public" directory (public/js)
// 2. Created "script.js" inside "public/js" for client-side Bootstrap form validation
// 3. Created a "utils" folder in the root directory for helper utilities
// 4. Created "wrapAsync.js" inside "utils" to catch asynchronous route errors
// 5. Created "ExpressError.js" inside "utils" for custom HTTP status codes and error messages
// 6. Created "error.ejs" inside the "views" (or "views/listings") folder for styled error alerts
// 7. Created "schema.js" in the root directory for server-side schema validation using Joi

//importing joy.dev schema 
let {listingSchema}= require("./schema.js");

// accept the wrapasync function
const wrapAsync=require("./utils/wrapAsync.js");

//accepting expresserror.js
const ExpressError =require("./utils/ExpressError.js");

const ejsmate = require("ejs-mate") ;

const express = require("express") ;

const app=express();


app.engine('ejs', ejsmate);

const mongoose = require("mongoose") ;


const Listing= require("./models/listing") ;

const path= require("path") ;

const  methodOverride = require('method-override') ;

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


// updating try catch method for error handling
/*
app.post( "/listings",async (error,req,res,next)=>{
    try{
         let listing =req.body.listing;
         const newpost = new Listing(listing ) ;
         await newpost.save();
         res.redirect("/listings") ;
       }
       catch(error){
          next(error);
                   }
   
})
*/

const validatelisting=(req,res,next)=>{
       //new way of schema validation by using joy.dev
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

       // old way of schema validation
       // if data is send incomplete 
        //  if( !req.body.listing)
        //      {
        //         throw new ExpressError( 404 ,"Send valid data for listing") ;
        //      }
        //  let listing =req.body.listing;
        //  const newpost = new Listing(listing ) ;
        //  if( !newpost.description)
        //     {
        //         throw new ExpressError( 404 ,"Description is missing") ;
        //     }
        //  if( !newpost.title)
        //     {
        //         throw new ExpressError( 404 ,"Title is missing") ;
        //     }
        //  if( !newpost.location)
        //     {
        //         throw new ExpressError( 404 ,"Location is missing") ;
        //     }

      

         // 2. Create and save the new listing (you had this commented out!)
    const newpost = new Listing(req.body.listing);
    await newpost.save();
    res.redirect("/listings");
       
   
}) )

app.put("/listings/:id/edit",validatelisting ,wrapAsync( async (req,res)=>{
       // if data is send incomplete 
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
   const listing= await  Listing.findById(id);
   res.render("./listings/show.ejs",{listing }) ;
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

// if other than above routes has been searched then 
app.all("/{*splat}",(req,res,next)=>{
    next( new ExpressError( 404,"Page not found") ) ;
})


// middleware 
app.use( (error , req,res,next)=>{
    let {status=500,message}=error ;
    // res.status(status).send(message="something went wrong! Contact developer at  devil692005@gmail.com ") ;
    //  res.send("something went wrong! Contact developer at  devil692005@gmail.com ") ;
    res.status(status).render("listings/error.ejs", { error });
} )

