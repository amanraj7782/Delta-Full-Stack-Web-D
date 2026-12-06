
                 //  lecture 4 - One to Few (implementation)

// requiring mongoose
const mongoose =require("mongoose") ;

//to write Schema insted of writing mongoose.Schema we are using JavaScript object destructuring
const {Schema}= mongoose ;

// mongoose connection setup
main()
.then(()=> console.log("connection successfull ")) 
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/relationDemo');
}

//creating schema
const userSchema = new Schema({
  username: String,
  addresses: [{
    // to disable the id creation of address
    _id:false,
    location: String,
    city:  String
  }
]
});

//creating model
const user = mongoose.model('user', userSchema);

// to use await we are creating async function
const addusers =async()=>  {

    // creating instances
let user1 = new user({ username: 'Sharlockhomles',
                          addresses:[{
                                      location:"221B Baker Street"   ,
                                      city:"london"
                                    }]
        
 })
   user1.addresses.push({location:"P32 WallStreet", city:"London "});
  
   //saving the object
   let result = await user1.save() ;
   console.log(result) ;
}


// calling the function
addusers();
