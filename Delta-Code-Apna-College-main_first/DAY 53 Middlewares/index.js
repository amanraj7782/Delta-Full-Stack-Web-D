
//                                             lecture 2 - OUR FIRST MIDDLEWARE
/*
const express = require("express") ;

let app = express() ;

let port=8080;

// creating middleware 
// if address is not provied it always runs 
// middleware can do two things either can send response or start othere middlewares
// http://localhost:8080/?query=bbb
app.use((req,res)=>{
    let {query} =req.query;
     console.log("hi ! i am a middlwware ",query) ;
     res.send("middleware finished") ;
})

// home route
app.get("/",(req,res)=>{
     console.log("i am root ") ;
})

// random route 

app.get("/random",(req,res)=>{
     console.log("i am random route ") ;
})

app.listen(port,()=>{
    console.log("app is working fine") ;
})



                                  // lecture 3- using next()  
const express = require("express") ;

let app = express() ;

let port=8080;

//first middleware
app.use((req,res,next)=>{
     console.log("hi ! i am 1st middlwware ") ;
     next() ;
     console.log("this is after next") ;
})

//second middleware
app.use((req,res,next)=>{
     console.log("hi ! i am 2nd middlwware ") ;
    return  next() ;
     console.log("because of return this  line will not execute") ;
})

app.get("/",(req,res )=>{
     console.log("i am root ") ;
})



app.get("/random",(req,res)=>{
     console.log("i am random route ") ;
})

app.listen(port,()=>{
    console.log("app is working fine") ;
})




                                  // lecture 4- creating utility middlewares  
const express = require("express") ;

let app = express() ;

let port=8080;

//    middleware LOGGER -MORGAN
app.use((req,res,next)=>{
    req.time = new Date(Date.now() ).toString();
     console.log(req.hostname ,req.method , req.path  , req.time) ;
     next() ;
    
})




app.get("/",(req,res )=>{
     console.log("i am root ") ;
})



app.get("/random",(req,res)=>{
     console.log("i am random route ") ;
})

app.listen(port,()=>{
    console.log("app is working fine") ;
})





                                  // lecture 5- Explorning app.use()  

// for authanticatio we can use middleware so that when user try to access
// any route then he must me loged-in
const express = require("express") ;

let app = express() ;

let port=8080;

// this middleware only work for the random route 
app.use( "/random",(req,res,next)=>{
    console.log(" I am only for Random ") ;
    next() ;
} )

// this will work for every route 
app.use( "/",(req,res,next)=>{
    console.log(" I am only for Random ") ;
    next() ;
} )


app.get("/",(req,res )=>{
     console.log("i am root ") ;
})


app.get("/random",(req,res)=>{
     console.log("i am random route ") ;
})

    // we can use a end of the page middleware so that 
    // if the page does not exist then this will log
    app.use((req,res)=>{
        // res.send("page not exist ") ;
         res.sendStatus(404).send("page not found") ;
    })  

app.listen(port,()=>{
    console.log("app is working fine") ;
})




                                  // lecture 7- API Token as Query String


const express = require("express") ;

let app = express() ;

let port=8080;

//middleware to protect data  and check authentication
app.use("/api", (req,res,next)=>{
    let {token}= req.query ;
    if(token === "giveaccess")
         {
            next();
         }
    res.send("access denied !");
})

app.get("/api", (req,res)=>{
     res.send("data") ;
} )


app.get("/",(req,res )=>{
     console.log("i am root ") ;
})


app.get("/random",(req,res)=>{
     console.log("i am random route ") ;
})

   
    app.use((req,res)=>{
         res.sendStatus(404).send("page not found") ;
    })  

app.listen(port,()=>{
    console.log("app is working fine") ;
})




                                  // lecture 8- Passing multiple middlewares


const express = require("express") ;

let app = express() ;

let port=8080;

//middleware to protect data  and check authentication
const checktokenMW = ("/api", (req,res,next)=>{
    let {token}= req.query ;
    if(token === "giveaccess")
         {
            next();
         }
    res.send("access denied !");
})


app.get("/api",checktokenMW ,(req,res)=>{
     res.send("data") ;
} )


app.get("/",(req,res )=>{
     console.log("i am root ") ;
})


app.get("/random",(req,res)=>{
     console.log("i am random route ") ;
})

   
    app.use((req,res)=>{
         res.sendStatus(404).send("page not found") ;
    })  

app.listen(port,()=>{
    console.log("app is working fine") ;
})

*/



                                  // lecture 9- Error Handling (Express Default)


const express = require("express") ;

let app = express() ;

let port=8080;

// sending it as an error 
const checktokenMW = ("/api", (req,res,next)=>{
    let {token}= req.query ;
    if(token === "giveaccess")
         {
            next();
         }
    // res.send("access denied !");
    throw new Error("Access Denied ") ;
})

// error handling
app.get("/wrong",(req,res)=>{
      abcd=abcd
})

app.get("/api",checktokenMW ,(req,res)=>{
     res.send("data") ;
} )


app.get("/",(req,res )=>{
     console.log("i am root ") ;
})


app.get("/random",(req,res)=>{
     console.log("i am random route ") ;
})

   
    app.use((req,res)=>{
         res.sendStatus(404).send("page not found") ;
    })  

app.listen(port,()=>{
    console.log("app is working fine") ;
})