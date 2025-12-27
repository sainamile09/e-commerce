const express = require('express')
const app = express()
const cors = require('cors')
require('dotenv').config()
const connectDb = require('./congif/db')
const userRouter = require('./routes/userRouter')


const port = process.env.PORT || 5000

app.use(express.json({limit: '50mb'}))
app.use(express.urlencoded({limit: '50mb', extended: true}))
app.use(cors())

connectDb()

app.use('/v1/api',userRouter)

app.listen(port,()=>{
    console.log(`server is running on port ${port}`)
})