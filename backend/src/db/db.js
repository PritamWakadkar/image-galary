const mongoose = require("mongoose")

 async function connectDB(){
    await mongoose.connect(process.env.mongodb_uri)
    console.log("connected to DB");
     

}

module.exports = connectDB