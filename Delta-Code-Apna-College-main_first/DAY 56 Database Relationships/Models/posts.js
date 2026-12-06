//  lecture                     -  08	One to Squillions (in Detail)

// install mongoose
const mongoose =require("mongoose") ;

// configuring mongoose so that there should not be the need of using mongoose.schema
const {Schema}= mongoose ;

//establishing mongoose connection
main()
.then(()=> console.log("connection successfull ")) 
.catch(err => console.log(err));
async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/relationDemo');
}

//user schema
const userSchema = new Schema({
  name: String,
  email: String
});

//post schema
const postSchema = new Schema({
  content: String,
  likes: Number ,
  user: {
            //using populate to implement object
            type : Schema.Types.ObjectId, 
            ref: 'user'
        } 
});

//user model
const user = mongoose.model('user', userSchema);
//post model
const post = mongoose.model('post', postSchema);



const addData = async()=>{
    // creating user instance
    let user1= new user({
           name:"aman raj",
           email:"devil692005@gmail.com"
    })

    //creating post instance
    let post1= new post({
        content:"Hello World",
        likes:7
    })

     //assigning the user object to user1
    post1.user =user1 ;
    //savinv user instance
    await  user1.save() ;
    await post1.save() ;
};

//running the function
addData();




// second user 
const addData2 = async()=>{
    //finding the user
    let founduser= await user.findOne({name:"aman raj"}) ;

    let post2= new post({
        content:"Bye Bye",
        likes:23
    });

    post2.user =founduser ;
    await  post2.save() ;
};


addData2();


// to get data

const getdata= async()=>{
   let result= await post.findOne({}).populate("user") ;
   console.log(result);
} ;

getdata();