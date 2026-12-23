const mongoose= require("mongoose") ;

const finaldata =require("./data.js") ;

const Listings= require("../models/listing.js") ;


main()
.then(()=>{console.log("connected to DB");})
.catch((err)=>{ console.log(err);});

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');

}



let initialdb = async( )=>{
    await Listings.deleteMany({}) ;
    //adding ownere property to all posts
    finaldata.data=finaldata.data.map((obj)=>({...obj  , owner : "6b27777db2e385b4c0d60fbd"}) ) ;
    await Listings.insertMany( finaldata.data);
    console.log("data is initialized") ;
}


initialdb();
