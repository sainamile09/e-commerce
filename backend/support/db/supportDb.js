const mongoose = require('mongoose')
const env = require('dotenv').config()

const connectDb = async ()=>{
    try{
        const connection = await mongoose.connect(process.env.mongodb_url)
        console.log("db connection successful")
    }
    catch(error){
        console.log("error",error)
    }
    
}

module.exports = connectDb