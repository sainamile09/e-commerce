const userRegister = require('../model/userModel')
const bcrypt = require('bcrypt')

const register = async(req,res)=>{
    try{
        // Validate password confirmation before hashing
        if(req.body.password !== req.body.confirmpassword){
            return res.status(400).json({message:"Password and confirm password do not match"})
        }

        const findUser = await userRegister.findOne({email:req.body.email})
        if(findUser){
            return res.status(400).json({message:"User already exist"})
        }

        const hashedPassword = await bcrypt.hash(req.body.password,10)

        // Create user with hashed password for both fields
        const createUser = await userRegister.create({
            ...req.body,
            password:hashedPassword,
            confirmPassword:hashedPassword
        })
        return res.status(201).json({message:"User created successfully"})
    }
    catch(error){
        console.error('Registration error:', error)
        return res.status(500).json({message: error.message || 'Internal server error'})
    }
}

const loginUser = async (req,res)=>{
    const findlogin = await userRegister.findOne({email:req.body.email})
    if(!findlogin){
        return res.status(400).json({message:"User not found"})
    }
    const passwordMatch = await bcrypt.compare(req.body.password,findlogin.password)
    if(!passwordMatch){
        return res.status(400).json({message:"Invalid password"})
    }
    return res.status(200).json({message:"User logged in successfully"})
}


const editUser = async(req,res)=>{
    const findEditUser = await userRegister.findById(req.params.id)
    if(!findEditUser){
        return res.status(400).json({message:"User not found"})
    }
    const editUser = await userRegister.findByIdAndUpdate(req.params.id,req.body,{new:true})
    return res.status(200).json({message:"User updated Successfully"})
}

const deleteUser = async (req,res) =>{
    const findDeletedUser = await userRegister.findById(req.params.id)
    if(!findDeletedUser){
        return res.status(400).json({message:"User not found"})
    }
    const userDelete = await userRegister.findByIdAndDelete(req.params.id)
    return res.status(200).json({message:"User deleted successfuly"})
}

const getUserDetails = async(req,res) =>{
    const getDetails = await userRegister.find()
    return res.status(200).json({message:"User details fetched Successfully",results:getDetails})
}

const getSingleUserData = async(req,res)=>{
    const getdata = await userRegister.findById(req.params.id)
    if(!getdata){
        return res.status(400).json({message:"User not found"})
    }
    return res.status(200).json({message:"User details fetched successfully",results:getdata})
}


module.exports = {register,loginUser,deleteUser,editUser,getUserDetails,getSingleUserData}