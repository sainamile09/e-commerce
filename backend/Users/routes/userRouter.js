const {register,loginUser,deleteUser,editUser,getUserDetails,getSingleUserData} = require('../controller/userController')
const userRouter = require('express').Router()

userRouter.get('/users',getUserDetails)
userRouter.get('/users/:id',getSingleUserData)
userRouter.post('/register',register)
userRouter.post('/login',loginUser)
userRouter.delete('/users/:id',deleteUser)
userRouter.put('/users/:id',editUser)

module.exports = userRouter


