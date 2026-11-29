
     // lecture 2 creating our chat model



// acquiring the mongoose
const mongoose= require("mongoose") ;

// crating mongoose schema 
const chatschema= new mongoose.Schema({
    from :{
        type :String,
        required :true
    },
    to :{
        type :String ,
        required : true
    },
    msg : {
        type :String,
        maxLength:50
    },
    created_at : {
        type :Date,
        required : true
    }
})

//creating the model
const chat = new mongoose.model("chat",chatschema) ;


//export the chat
module.exports = chat ;




    //                       lecture 3             inicialize database
           


const mongoose= require("mongoose") ;

const chatschema= new mongoose.Schema({
    from :{
        type :String,
        required :true
    },
    to :{
        type :String ,
        required : true
    },
    msg : {
        type :String,
        maxLength:50
    },
    created_at : {
        type :Date,
        required : true
    }
})

const chat = new mongoose.model("chat",chatschema) ;


module.exports = chat ;




           