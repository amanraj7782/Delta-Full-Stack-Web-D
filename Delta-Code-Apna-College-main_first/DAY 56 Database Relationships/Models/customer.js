                                          // lecture 6 one to many
// in models we are creating another file customer.js
/*
const mongoose =require("mongoose") ;

const {Schema}= mongoose ;

main()
.then(()=> console.log("connection successfull ")) 
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/relationDemo');
}

//creating order schema
const OrderSchema = new Schema({
  item: String,
  price: Number
});

// creating customer schema and to maker forignkey like we are using mongooose populate
const customerSchema = new Schema({
  name: String,
  orders: [
            { type: Schema.Types.ObjectId ,
              ref: 'order'
            }
          ]
});

//creating model for oder schema
const order = mongoose.model('order', OrderSchema);

//creating customer model
const customer = mongoose.model('customer', customerSchema);

//order details adding 
const addOrder= async()=>{
      let res = await order.insertMany( [
               { item:"samosha", price:12 },
               { item:"chips", price:10 } ,
               { item:"chocalate", price:40}
                           ] );
    console.log(res) ;
}


const addcustomer = async()=>{
     
      let customer1 = new customer ({
         name:"rahul kumar",
      });

      let order1= await order.findOne( { item:"chips" }) ;
      let order2= await order.findOne( { item:"chocalate" }) ;

      customer1.orders.push(order1) ;
      customer1.orders.push(order2) ;

      let result= await customer1.save() ;
      console.log(result) ;


};
          
addOrder() ;

addcustomer() ;


*/



                                          // lecture 7 using populate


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
     

        //populate("xyz") converts the id into the value like orderid to order (string)
        let result = await customer.find({}).populate("orders") ;
        // console.log(result) ;
        // instead of writing object because of populate we can use result[0] for order
        console.log(result[0]);


};


addcustomer() ;