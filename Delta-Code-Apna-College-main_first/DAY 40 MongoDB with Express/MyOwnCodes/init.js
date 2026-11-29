
    //                       lecture 3             inicialize database

const mongoose= require("mongoose") ;
    
const chat = require("./models/chat.js")
    
main()
    .then(console.log("connection sucessfull")) 
    .catch((err) =>{ console.log(err) } )
    
async function main() {
      await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
    }


let allchat =  [ {
    from:"aman",
    to:"shayam",
    msg:"gn",
    created_at:new Date()
} ,
{
    from:"ram",
    to:"sita",
    msg:"hello",
    created_at:new Date()
} ,
{
    from:"sidhartha",
    to:"yashodhra",
    msg:"where are you ",
    created_at:new Date()
} ,
{
    from:"lakchman",
    to:"urmila",
    msg:"when you will come",
    created_at:new Date()
} ,
{
    from:"krishn",
    to:"Radha",
    msg:"radhey",
    created_at:new Date()
} ,
{
    from:"arjun",
    to:"draupadi",
    msg:"looking beautiful",
    created_at:new Date()
} 
] ;

chat.insertMany(allchat)
.then( (res)=>{
    console.log("data inserted sucessfully",res);
})
.catch( (error)=>{
    console.log(error,"here is the errror in insertion")
})