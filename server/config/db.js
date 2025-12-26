const mongoose = require("mongoose");

const DatabaseConnect = ()=>{
   try { 
    mongoose.connect(process.env.MONGO_URL).then(()=>{
        console.log("Connected to MongoDB")
    })}catch(error){
        if(error){
            console.log(error) 
        }
    }
}

module.exports  = DatabaseConnect