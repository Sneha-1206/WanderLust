const mongoose=require('mongoose');
const initData=require('./data.js');
const Listing=require('../models/listing.js');

const MONGO_URL="mongodb://localhost:27017/wanderlust";

main().then(()=>{
    console.log("MongoDB is connected");
}).catch((err)=>{
    console.log(err);
});

async function main(){
    await mongoose.connect(MONGO_URL);
}

const initDB = async()=>{
   await Listing.deleteMany({});
   initData.data = initData.data.map((obj)=>({ 
    ...obj,
    owner:"6b22790bb2787ab156c0f30b",
    }));
   await Listing.insertMany(initData.data);
   console.log("data was initialised");
};
initDB();