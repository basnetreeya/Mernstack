const mongoose = require("mongoose")

const connectDB = async()=>{
    mongoose.connect("mongodb+srv://Reeya:1234567890@cluster0.ctuiuyb.mongodb.net/?appName=Cluster0")
    console.log("database connected")

}

module.exports = connectDB