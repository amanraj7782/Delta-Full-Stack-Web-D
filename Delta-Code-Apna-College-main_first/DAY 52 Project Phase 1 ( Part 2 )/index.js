
// ==========================================
// Project Phase 2 (Section B) - Setup Notes
// ==========================================
// 1. Created the 'layouts' folder inside 'views'
// 2. Created 'boilerplate.ejs' inside 'views/layouts'
// 3. Created the 'public' folder in the root directory
// 4. Created the 'css' folder inside 'public'
// 5. Created 'style.css' inside 'public/css'
// 6. Created the 'includes' folder inside 'views'
// 7. Created 'navbar.ejs' inside 'views/includes'
// 8. Created 'footer.ejs' inside 'views/includes'



// install ejs-mate by npm i ejs-mate
// require ejs mate 
const ejsmate = require("ejs-mate") ;

const express = require("express") ;

const app=express();

// use ejs-locals for all ejs templates: to use the same thig everywhere like includes
app.engine('ejs', ejsmate);

const mongoose = require("mongoose") ;


const Listing= require("./models/listing") ;

const path= require("path") ;

const  methodOverride = require('method-override') ;

app.set("view engine","ejs") ;
app.set("views",path.join(__dirname,"views"));

app.use(express.urlencoded( {extended:true })) ;

app.use(methodOverride('_method'));

//using static file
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


app.get("/listings", async(req,res)=>{
   let alllistings= await Listing.find({})
   res.render("./listings/index.ejs",{alllistings}) ;

})



app.get("/listings/new",(req,res)=>{
    res.render("./listings/newpost.ejs") ;
})

app.post( "/listings",async (req,res)=>{

    let listing =req.body.listing;

   const newpost = new Listing(listing ) ;
   await newpost.save();
   res.redirect("/listings") ;

})


app.put("/listings/:id/edit", async (req,res)=>{
    let {id}=req.params ;
    const updatedlisting=req.body.listing;
    await Listing.findByIdAndUpdate(id,{...updatedlisting}) ;
    res.redirect(`/listings/${id}`) ;
})


app.get("/listings/:id", async (req,res)=>{
   let {id} = req.params ;
   const listing= await  Listing.findById(id);
   res.render("./listings/show.ejs",{listing }) ;
})


app.get("/listings/:_id/edit", async(req,res)=>{
    let {_id:id} =req.params ;
    const dataa= await Listing.findById(id);
    res.render("./listings/edit.ejs",{dataa}) ;
})


app.delete("/listings/:_id/delete", async (req,res)=>{
    let {_id}=req.params;
    await Listing.findByIdAndDelete(_id);
    res.redirect("/listings");
})


