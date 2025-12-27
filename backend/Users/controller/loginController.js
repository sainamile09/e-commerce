const userRegister = require('../model/userModel')
const bcrypt = require('bcrypt')
const jwt = require("jsonwebtoken")

const loginUser = async(req,res) =>{
    const {email,password} = req.body
    const findUser = await userRegister.findOne({email})
    if(!findUser){
        return res.status(400).json({message:"User not found"})
    }
    const passwordMatch = await bcrypt.compare(password,findUser.password)
    if(!passwordMatch){
        return res.status(400).json({message:"Invalid password"})
    }
    const token = jwt.sign({userId:findUser._id},process.env.secret_key,{expiresIn:"1d"})
    return res.status(200).json({message:"Login Successful",token})
}

module.exports = loginUser