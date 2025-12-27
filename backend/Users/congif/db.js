const mongoose = require('mongoose');
const dotenv = require('dotenv').config()

const connectDb = async () =>{
    try{
        const connect = await mongoose.connect(process.env.mongo_db_url)
        console.log("Database connected successfully")
    }
    catch(error){
        console.log('connection failed',error)
        process.exit(1)
    }
}

module.exports = connectDb;