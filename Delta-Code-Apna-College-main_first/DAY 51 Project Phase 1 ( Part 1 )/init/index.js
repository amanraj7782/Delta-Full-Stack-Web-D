const mongoose= require("mongoose") ;

const finaldata =require("./data.js") ;

const Listings= require("../models/listing.js") ;


main()
.then(()=>{console.log("connected to DB");})
.catch((err)=>{ console.log(err);});

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');

}

// clean the database

let initialdb = async( )=>{
    await Listings.deleteMany({}) ;
    await Listings.insertMany( finaldata.data);
    console.log("data is initialized") ;
}


initialdb();
