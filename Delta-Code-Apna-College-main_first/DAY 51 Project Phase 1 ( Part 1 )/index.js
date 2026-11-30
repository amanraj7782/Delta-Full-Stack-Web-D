const express = require("express") ;

const app=express();

const mongoose = require("mongoose") ;

// Relative Paths: "./" refers to the current directory (same folder as this file),
// while "../" moves one level up to the parent directory.
const Listing= require("./models/listing") ;

const path= require("path") ;

const  methodOverride = require('method-override') ;

app.set("view engine","ejs") ;
app.set("views",path.join(__dirname,"views"));

app.use(express.urlencoded( {extended:true })) ;

app.use(methodOverride('_method'));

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

/*
app.get("/testlisting",async (req,res)=>{

let samplelisting = new Listing({
     title:"My New Villa" ,
     description:"By the beach",
     price:1200,
     location:"Calangute , Goa",
     country:"India" 
        });
    
await samplelisting.save()

console.log("sample was saved");
res.send("sucessfull testing") ;
}) 

*/
//index route 
app.get("/listings", async(req,res)=>{
   let alllistings= await Listing.find({})
   res.render("./listings/index.ejs",{alllistings}) ;

})


//new route 
app.get("/listings/new",(req,res)=>{
    res.render("./listings/newpost.ejs") ;
})

app.post( "/listings",async (req,res)=>{
    //old way to extract the data using the same name but new way to crate object
//    let { title , description , price,country,location }=req.body;
    //   new way
    let listing =req.body.listing;

   const newpost = new Listing(listing ) ;
   await newpost.save();
   res.redirect("/listings") ;
// console.log(listing);
})

//edit post
app.put("/listings/:id/edit", async (req,res)=>{
    let {id}=req.params ;
    const updatedlisting=req.body.listing;
    // Spread operator (...) unpacks req.body.listing into a shallow copy object (same as passing req.body.listing directly)
    await Listing.findByIdAndUpdate(id,{...updatedlisting}) ;
    res.redirect(`/listings/${id}`) ;
})

//show route 
app.get("/listings/:id", async (req,res)=>{
   let {id} = req.params ;
   const listing= await  Listing.findById(id);
   res.render("./listings/show.ejs",{listing }) ;
})

//edit route 
app.get("/listings/:_id/edit", async(req,res)=>{
    let {_id:id} =req.params ;
    const dataa= await Listing.findById(id);
    res.render("./listings/edit.ejs",{dataa}) ;
})

//delete route 
app.delete("/listings/:_id/delete", async (req,res)=>{
    let {_id}=req.params;
    await Listing.findByIdAndDelete(_id);
    res.redirect("/listings");
})

