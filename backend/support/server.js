const express = require('express')
const connectDb = require('./db/supportDb')
const env = require('dotenv').config()
const http = require('http')
const {Server} = require('socket.io')


const app = express()

const server = http.createServer(app)

const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST","PUT","DELETE"]
    }
})

const PORT = process.env.PORT || 5001

connectDb()

io.on('connection',(socket)=>{
    console.log('connection successfully done')
    socket.on('message',(msg)=>{
        io.emit('message',msg)
    })
    socket.on('disconnect',()=>{
        console.log('disconnected')
    })
})

server.listen(PORT,()=>{
    console.log(`Socket.IO server running on port ${PORT}`)
})