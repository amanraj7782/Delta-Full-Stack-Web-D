//   part  50   - Lecture 5handling asy error


const express = require("express")  ;
const app =express() ;

const methodoverride= require("method-override") ;

app.use(express.urlencoded({extended:true})) ;

const port =8080 ;

const mongoose= require("mongoose") ;

const path=require("path");


const chat = require("./models/chat.js")

 // lecture 50 backend error 
const ExpressError =require("./ExpressError.js")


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



 // lecture 50 backend error 
app.get( "/chats/new", (req,res)=>{
    throw new  ExpressError(404,"page not found") ;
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

 // creating new file here expresserror.js
//   in file index.ejs we are adding one more show button
//lecture 50 backend errors
//                        show Route
app.get("/chats/:_id", async (req, res, next) => {
    try {
        let { _id } = req.params;
        let chats = await chat.findById(_id);
        if (!chats) {
            return next(new ExpressError(404, "chat not found"));
        }
        res.render("edit.ejs", { chats });
    } catch (err) {
        next(err);
    }
});



app.get("/chats/:_id/edit",async(req,res)=>{
    let {_id}=req.params;
    let chats = await chat.findById(_id) ;
    res.render("edit.ejs",{chats});
})


app.put("/chats/:_id" , async(req,res)=>{
    let {_id}=req.params;
      let {msg}=req.body;
      let updatedmeg=  await chat.findByIdAndUpdate(_id,{msg},{runValidators:true,new :true});
      console.log(updatedmeg) ;
     res.redirect("/chats");
})

 
app.delete("/chats/:_id",async (req,res)=>{
    let {_id} =req.params;
    let  CHATTOBED = await chat.findByIdAndDelete(_id);
    console.log(CHATTOBED);
    res.redirect("/chats");
})


//lecture 50 backend errors
// error handling middleware middleware 
app.use((error,req,res,next)=>{
     let {status=500,message="some error occured"} =error ;
     res.status(status).send(message) ;
} )

app.listen(port,()=>{
    console.log("server is connected to port 8080 ") ;
})





                                         //   part  50   - Lecture 6 using try catch

const express = require("express")  ;
const app =express() ;

const methodoverride= require("method-override") ;

app.use(express.urlencoded({extended:true})) ;

const port =8080 ;

const mongoose= require("mongoose") ;

const path=require("path");


const chat = require("./models/chat.js")


const ExpressError =require("./ExpressError.js")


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

// now we are adding every async function with try catch
app.get( "/chats", async(req,res,next)=>{
    try{
           let chats = await  chat.find() ;
           res.render("index.ejs",{chats}) ;
       }
    catch(error)
     {
        next(error);
     }
})



app.get( "/chats/new", (req,res)=>{
    res.render("new.ejs");
})



 // lecture 50 backend error 
app.get( "/chats/new", (req,res)=>{
    // throw new  ExpressError(404,"page not found") ;
    res.render("new.ejs");
})


// create route 
//lect 6 using try , catch for validation error means if required filled is left empty
app.post("/chats", async(req,res,next)=>{
    try{
          let {from ,msg,to}= req.body ;
          let newchat = new chat({
          from :from,
          msg:msg,
          to:to,
          created_at : new Date() 
                                  });
           await newchat.save();
           res.redirect("/chats") ;
        }
    catch(error){
        next(error) ;
    }
   
})


app.get("/chats/:_id", async (req, res, next) => {
    try {
        let { _id } = req.params;
        let chats = await chat.findById(_id);
        if (!chats) {
            return next(new ExpressError(404, "chat not found"));
        }
        res.render("edit.ejs", { chats });
    } catch (err) {
        next(err);
    }
});


// now we are adding every async function with try catch
app.get("/chats/:_id/edit",async(req,res,next)=>{
     try{
           let {_id}=req.params;
           let chats = await chat.findById(_id) ;
           res.render("edit.ejs",{chats});
        }
      catch(error){
                    next(error);
                  }
})


// now we are adding every async function with try catch
app.put("/chats/:_id" , async(req,res,next)=>{
    try{
         let {_id}=req.params;
         let {msg}=req.body;
         let updatedmeg=  await chat.findByIdAndUpdate(_id,{msg},{runValidators:true,new :true});
         console.log(updatedmeg) ;
         res.redirect("/chats");
       }
     catch(error)
       {
         next(error);
       }
})

 // now we are adding every async function with try catch
app.delete("/chats/:_id",async (req,res,next)=>{
    try{
          let {_id} =req.params;
          let  CHATTOBED = await chat.findByIdAndDelete(_id);
          console.log(CHATTOBED);
           res.redirect("/chats");
       }
    catch(error){
        next(error);
    }
})



app.use((error,req,res,next)=>{
     let {status=500,message="some error occured"} =error ;
     res.status(status).send(message) ;
} )

app.listen(port,()=>{
    console.log("server is connected to port 8080 ") ;
})



                                     //   part  50   - Lecture 7 Using wrapAsync

const express = require("express")  ;
const app =express() ;

const methodoverride= require("method-override") ;

app.use(express.urlencoded({extended:true})) ;

const port =8080 ;

const mongoose= require("mongoose") ;

const path=require("path");


const chat = require("./models/chat.js")


const ExpressError =require("./ExpressError.js")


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


app.get( "/chats", async(req,res,next)=>{
    try{
           let chats = await  chat.find() ;
           res.render("index.ejs",{chats}) ;
       }
    catch(error)
     {
        next(error);
     }
})



app.get( "/chats/new", (req,res)=>{
    res.render("new.ejs");
})




app.get( "/chats/new", (req,res)=>{
    // throw new  ExpressError(404,"page not found") ;
    res.render("new.ejs");
})



app.post("/chats", async(req,res,next)=>{
    try{
          let {from ,msg,to}= req.body ;
          let newchat = new chat({
          from :from,
          msg:msg,
          to:to,
          created_at : new Date() 
                                  });
           await newchat.save();
           res.redirect("/chats") ;
        }
    catch(error){
        next(error) ;
    }
   
})


app.get("/chats/:_id", async (req, res, next) => {
    try {
        let { _id } = req.params;
        let chats = await chat.findById(_id);
        if (!chats) {
            return next(new ExpressError(404, "chat not found"));
        }
        res.render("edit.ejs", { chats });
    } catch (err) {
        next(err);
    }
});



app.get("/chats/:_id/edit",async(req,res,next)=>{
     try{
           let {_id}=req.params;
           let chats = await chat.findById(_id) ;
           res.render("edit.ejs",{chats});
        }
      catch(error){
                    next(error);
                  }
})



app.put("/chats/:_id" , async(req,res,next)=>{
    try{
         let {_id}=req.params;
         let {msg}=req.body;
         let updatedmeg=  await chat.findByIdAndUpdate(_id,{msg},{runValidators:true,new :true});
         console.log(updatedmeg) ;
         res.redirect("/chats");
       }
     catch(error)
       {
         next(error);
       }
})

// wrap function
function asyncwrap(fn){
    return function(req,res,next){
        fn(req,res,next).catch((errpor)=>next(error) )
    }
}

// now we do'nt have need to use try and catch we can just use asyncwrap
//just pass it in async wrap function
app.delete("/chats/:_id",asyncwrap(  async (req,res,next)=>{
   
          let {_id} =req.params;
          let  CHATTOBED = await chat.findByIdAndDelete(_id);
          console.log(CHATTOBED);
           res.redirect("/chats");
       

})
)



app.use((error,req,res,next)=>{
     let {status=500,message="some error occured"} =error ;
     res.status(status).send(message) ;
} )

app.listen(port,()=>{
    console.log("server is connected to port 8080 ") ;
})


*/



                                     //   part  50   - Lecture 8 Mongoose Errors

const express = require("express")  ;
const app =express() ;

const methodoverride= require("method-override") ;

app.use(express.urlencoded({extended:true})) ;

const port =8080 ;

const mongoose= require("mongoose") ;

const path=require("path");


const chat = require("./models/chat.js")


const ExpressError =require("./ExpressError.js")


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


app.get( "/chats", async(req,res,next)=>{
    try{
           let chats = await  chat.find() ;
           res.render("index.ejs",{chats}) ;
       }
    catch(error)
     {
        next(error);
     }
})



app.get( "/chats/new", (req,res)=>{
    res.render("new.ejs");
})




app.get( "/chats/new", (req,res)=>{
    res.render("new.ejs");
})



app.post("/chats", async(req,res,next)=>{
    try{
          let {from ,msg,to}= req.body ;
          let newchat = new chat({
          from :from,
          msg:msg,
          to:to,
          created_at : new Date() 
                                  });
           await newchat.save();
           res.redirect("/chats") ;
        }
    catch(error){
        next(error) ;
    }
   
})


app.get("/chats/:_id", async (req, res, next) => {
    try {
        let { _id } = req.params;
        let chats = await chat.findById(_id);
        if (!chats) {
            return next(new ExpressError(404, "chat not found"));
        }
        res.render("edit.ejs", { chats });
    } catch (err) {
        next(err);
    }
});



app.get("/chats/:_id/edit",async(req,res,next)=>{
     try{
           let {_id}=req.params;
           let chats = await chat.findById(_id) ;
           res.render("edit.ejs",{chats});
        }
      catch(error){
                    next(error);
                  }
})



app.put("/chats/:_id" , async(req,res,next)=>{
    try{
         let {_id}=req.params;
         let {msg}=req.body;
         let updatedmeg=  await chat.findByIdAndUpdate(_id,{msg},{runValidators:true,new :true});
         console.log(updatedmeg) ;
         res.redirect("/chats");
       }
     catch(error)
       {
         next(error);
       }
})



function asyncwrap(fn){
    return function(req,res,next){
        fn(req,res,next).catch((errpor)=>next(error) )
    }
}


app.delete("/chats/:_id",asyncwrap(  async (req,res,next)=>{
   
          let {_id} =req.params;
          let  CHATTOBED = await chat.findByIdAndDelete(_id);
          console.log(CHATTOBED);
           res.redirect("/chats");
       
})
)

const validationerrors=(error)=>{
     console.log("this is ValidationError , Please follow the rules :") ;
     return error ;
    //  console.dir(error);
     console.dir(error.message);
}

app.use((error,req,res,next)=>{
    console.log(error.name) ;
    if(error.name=="ValidationError")
    {
        // console.log("this is ValidationError , Please follow the rules :") ;
        //   validationerrors(error)
        error =  validationerrors(error);
    }
    next(error) ;
})


// middleware 
app.use((error,req,res,next)=>{
     let {status=500,message="some error occured"} =error ;
     res.status(status).send(message) ;
} )

app.listen(port,()=>{
    console.log("server is connected to port 8080 ") ;
})



                        

                        
                        

                        
                        

                        
                        

                        