
             // lecture 2 creating our chat model


// configure express             
const express = require("express")  ;
const app =express() ;

//accepting the chat from models folder
const chat = require("./models/chat.js")

// setup the port
const port =8080 ;

// config mongoose
const mongoose= require("mongoose") ;

// inclize the path process
const path=require("path");

//config views and ejs
app.set("views",path.join(__dirname,"views") );
app.set("view engine","ejs");

//config mongoose connection 
main()
.then(console.log("connection sucessfull")) 
.catch((err) =>{ console.log(err) } )

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

// creating the new instance in the memory
let chat1 = new chat({
    from:"aman",
    to:"shayam",
    msg:"gn",
    created_at:new Date()
})

// sending chat1 to mongoose
chat1.save()
.then( (res)=>{
    console.log(res)
} )
.catch( (error)=>{
    console.log(error) ;
} )

// creating home route
app.get( "/", (req,res)=>{
    res.send("root is working ") ;
} )

// stabilizing the node connection
app.listen(port,()=>{
    console.log("server is connected to port 8080 ") ;
})



    //                       lecture 3             inicialize database


const express = require("express")  ;
const app =express() ;

const chat = require("./models/chat.js")

const port =8080 ;

const mongoose= require("mongoose") ;

const path=require("path");

//config views and ejs
app.set("views",path.join(__dirname,"views") );
app.set("view engine","ejs");

main()
.then(console.log("connection sucessfull")) 
.catch((err) =>{ console.log(err) } )

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

let chat1 = new chat({
    from:"aman",
    to:"shayam",
    msg:"gn",
    created_at:new Date()
})

chat1.save()
.then( (res)=>{
    console.log(res)
} )
.catch( (error)=>{
    console.log(error) ;
} )

app.get( "/", (req,res)=>{
    res.send("root is working ") ;
} )

app.listen(port,()=>{
    console.log("server is connected to port 8080 ") ;
})




  //                       lecture 4             Index route


const express = require("express")  ;
const app =express() ;



const port =8080 ;

const mongoose= require("mongoose") ;

const path=require("path");


const chat = require("./models/chat.js")


//config views and ejs
app.set("views",path.join(__dirname,"views") );
app.set("view engine","ejs");


app.use(express.static(path.join(__dirname,"public" )) ) ;


main()
.then(console.log("connection sucessfull")) 
.catch((err) =>{ console.log(err) } )

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}


let chat1 = new chat({
    from:"aman",
    to:"shayam",
    msg:"gn",
    created_at:new Date()
})

chat1.save()
.then( (res)=>{
    console.log(res)
} )
.catch( (error)=>{
    console.log(error) ;
} )


app.get( "/", (req,res)=>{
    res.send("root is working ") ;
} )

//index route 
app.get( "/chats", async(req,res)=>{
   let chats = await  chat.find() ;
//    console.log(chats);
//    res.send("working ") ;
      res.render("index.ejs",{chats}) ;
})

app.listen(port,()=>{
    console.log("server is connected to port 8080 ") ;
})



            


  //                       lecture 5            new route


const express = require("express")  ;
const app =express() ;

// to parse the data
app.use(express.urlencoded({extended:true})) ;

const port =8080 ;

const mongoose= require("mongoose") ;

const path=require("path");


const chat = require("./models/chat.js")


//config views and ejs
app.set("views",path.join(__dirname,"views") );
app.set("view engine","ejs");


app.use(express.static(path.join(__dirname,"public" )) ) ;


main()
.then(console.log("connection sucessfull")) 
.catch((err) =>{ console.log(err) } )

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}



app.get( "/", (req,res)=>{
    res.send("root is working ") ;
} )

//index route 
app.get( "/chats", async(req,res)=>{
   let chats = await  chat.find() ;
      res.render("index.ejs",{chats}) ;
})

//new route

app.get( "/chats/new", (req,res)=>{
    res.render("new.ejs");
})

//create route
app.post("/chats",(req,res)=>{
     let {from ,msg,to}= req.body ;
     let newchat = new chat({
        from :from,
        msg:msg,
         to:to,
        created_at : new Date() 
     });
     newchat.save()
     .then((res)=>{ console.log("new chat is saved") ; }) 
     .catch((error)=>{  console.log("there is error ",error) }) ;

     res.redirect("/chats") ;
    //  console.log(newchat);
    //  res.send("working") ;
})


app.listen(port,()=>{
    console.log("server is connected to port 8080 ") ;
})



                        

   // lecture 7 using date 

const express = require("express")  ;
const app =express() ;

// to parse the data
app.use(express.urlencoded({extended:true})) ;

const port =8080 ;

const mongoose= require("mongoose") ;

const path=require("path");


const chat = require("./models/chat.js")


//config views and ejs
app.set("views",path.join(__dirname,"views") );
app.set("view engine","ejs");


app.use(express.static(path.join(__dirname,"public" )) ) ;


main()
.then(console.log("connection sucessfull")) 
.catch((err) =>{ console.log(err) } )

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}



app.get( "/", (req,res)=>{
    res.send("root is working ") ;
} )

//index route 
app.get( "/chats", async(req,res)=>{
   let chats = await  chat.find() ;
      res.render("index.ejs",{chats}) ;
})

//new route

app.get( "/chats/new", (req,res)=>{
    res.render("new.ejs");
})

//create route
app.post("/chats",(req,res)=>{
     let {from ,msg,to}= req.body ;
     let newchat = new chat({
        from :from,
        msg:msg,
         to:to,
        created_at : new Date() 
     });
     newchat.save()
     .then((res)=>{ console.log("new chat is saved") ; }) 
     .catch((error)=>{  console.log("there is error ",error) }) ;

     res.redirect("/chats") ;
    //  console.log(newchat);
    //  res.send("working") ;
})


app.listen(port,()=>{
    console.log("server is connected to port 8080 ") ;
})




                         // lecture 8 Edit Route to lecture  10

const express = require("express")  ;
const app =express() ;

const methodoverride= require("method-override") ;

app.use(express.urlencoded({extended:true})) ;

const port =8080 ;

const mongoose= require("mongoose") ;

const path=require("path");


const chat = require("./models/chat.js")


app.set("views",path.join(__dirname,"views") );
app.set("view engine","ejs");


app.use(express.static(path.join(__dirname,"public" )) ) ;

app.use( methodoverride( "_method")) ;

main()
.then(console.log("connection sucessfull")) 
.catch((err) =>{ console.log(err) } )

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}



app.get( "/", (req,res)=>{
    res.send("root is working ") ;
} )


app.get( "/chats", async(req,res)=>{
   let chats = await  chat.find() ;
      res.render("index.ejs",{chats}) ;
})



app.get( "/chats/new", (req,res)=>{
    res.render("new.ejs");
})


app.post("/chats",(req,res)=>{
     let {from ,msg,to}= req.body ;
     let newchat = new chat({
        from :from,
        msg:msg,
         to:to,
        created_at : new Date() 
     });
     newchat.save()
     .then((res)=>{ console.log("new chat is saved") ; }) 
     .catch((error)=>{  console.log("there is error ",error) }) ;

     res.redirect("/chats") ;
 
})

//edit route
app.get("/chats/:_id/edit",async(req,res)=>{
    let {_id}=req.params;
    let chats = await chat.findById(_id) ;
    res.render("edit.ejs",{chats});
})

// post edit
app.put("/chats/:_id" , async(req,res)=>{
    let {_id}=req.params;
      let {msg}=req.body;
      let updatedmeg=  await chat.findByIdAndUpdate(_id,{msg},{runValidators:true,new :true});
      console.log(updatedmeg) ;
     res.redirect("/chats");
})

// delete 
app.delete("/chats/:_id",async (req,res)=>{
    let {_id} =req.params;
    let  CHATTOBED = await chat.findByIdAndDelete(_id);
    console.log(CHATTOBED);
    res.redirect("/chats");
})

app.listen(port,()=>{
    console.log("server is connected to port 8080 ") ;
})



                        

                        