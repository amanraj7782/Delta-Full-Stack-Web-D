                                                                     // lecture l handling Delete 

const mongoose =require("mongoose") ;

const {Schema}= mongoose ;

main()
.then(()=> console.log("connection successfull ")) 
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/relationDemo');
}


const OrderSchema = new Schema({
  item: String,
  price: Number
});


const customerSchema = new Schema({
  name: String,
  orders: [
            { type: Schema.Types.ObjectId ,
              ref: 'order'
            }
          ]
});


const order = mongoose.model('order', OrderSchema);


const customer = mongoose.model('customer', customerSchema);


const addOrder= async()=>{
      let res = await order.insertMany( [
               { item:"samosha", price:12 },
               { item:"chips", price:10 } ,
               { item:"chocalate", price:40}
                           ] );
    console.log(res) ;
}


const addcustomer = async()=>{
     

        let result = await customer.find({}).populate("orders") ;
        console.log(result[0]);


};


// addcustomer() ;


// lecture 1 handling deletion

//add a customer

const addCus= async()=>{

    let newcus= new customer({
      name : "karan_arjun"
    })
   

    let neword= new order({
      item:"chocalate",
      price:250
    })

     newcus.orders.push(neword) ;

    
     await newcus.save();
      await neword.save();

     console.log("added new customer") ;

     // Close the connection after all awaits finish
     await mongoose.connection.close();
}

// addCus();

// deleting customer
const deletecus= async()=>{
   let data =  await customer.findByIdAndDelete("6b151e8a298625522ccedc3f");
   console.log(data);
    // Close the connection after all awaits finish
     await mongoose.connection.close();
}


deletecus();



                         //                                          lecture  - Mongoose Middlewares

const mongoose =require("mongoose") ;

const {Schema}= mongoose ;

main()
.then(()=> console.log("connection successfull ")) 
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/relationDemo');
}


const OrderSchema = new Schema({
  item: String,
  price: Number
});


const customerSchema = new Schema({
  name: String,
  orders: [
            { type: Schema.Types.ObjectId ,
              ref: 'order'
            }
          ]
});

//pre middleware 
// runs at start
// customerSchema.pre("findOneAndDelete",async ()=>{
//     console.log("pre middleware ") ;
// })

// //post middleware 
// customerSchema.post("findOneAndDelete",async (data)=>{
//     console.log("post middleware ",data) ;
// })


// delete many 
 customerSchema.post( "findOneAndDelete" , async(customer )=>{
        if(customer.orders.length ){
            let result = await order.deleteMany( { _id : {  $in:customer.orders } } );
            console.log(result);
        }
 })


const order = mongoose.model('order', OrderSchema);


const customer = mongoose.model('customer', customerSchema);


const addOrder= async()=>{
      let res = await order.insertMany( [
               { item:"samosha", price:12 },
               { item:"chips", price:10 } ,
               { item:"chocalate", price:40}
                           ] );
    console.log(res) ;
}


const addcustomer = async()=>{
     

        let result = await customer.find({}).populate("orders") ;
        console.log(result[0]);


};


// addcustomer() ;



const addCus= async()=>{

    let newcus= new customer({
      name : "karan_arjun"
    })
   

    let neword= new order({
      item:"Burger",
      price:250
    })

     newcus.orders.push(neword) ;

    
     await newcus.save();
      await neword.save();

     console.log("added new customer") ;

   
     await mongoose.connection.close();
}

// addCus();


const deletecus= async()=>{
   let data =  await customer.findByIdAndDelete("6b1538f2e7e5d7b4727f5ba5");
   console.log(data);

     await mongoose.connection.close();
}


deletecus();

