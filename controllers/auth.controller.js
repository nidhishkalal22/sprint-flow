const bcrypt = require("bcrypt")

const jwt = require("jsonwebtoken")
const User = require("../models/user.schema")
const registerUser = async(req , res) =>{
    try {
    const {name , password, email} = req.body

    if(!name || !password || !email){
        return res.status(400).json({
            success : false,
            messaege : "Feilds are required"
        })
    }
    const isMatch = await User.findOne({email})
    if(isMatch) {
        return res.status(409).json({
            success : false,
            message : "User already exist"
        })
    }
    const hashedPassword = await bcrypt.hash(password,10)

    const doc = await User.create({
        name,
        email,
        password : hashedPassword
    })

    return res.status(201).json({
        success : true,
        message : "User successfully created",
        doc
    })
    } catch (error) {
        next(error)
    }
    // next();
}


const login = async(req ,res)=>{
        const {email , password} = req.body
        if(!email || !password) {
            return res.status(400).json({
                success : false,
                message : "Fields are required"
            })
        }
        const doc = await User.findOne({email})
        if(!doc){
            return res.status(404).json({
                success : false,
                message : "User not found"
            })
        }
        const isMatch = await bcrypt.compare(password , doc.password)
        if(!isMatch){
            return res.status(400).json({
                success : false,
                message : "Invalid credentials!"
            })
        }
        // return res.status(200).json({
        //     success : true,
        //     message : "User logged in successfully"
        // })
        const token = jwt.sign(
            { // payload
                id : doc._id,
                email : doc.email
            },
            // secret key
            process.env.JWT_SECRET,
            // options
            {
                expiresIn : "6h"
            }

// Header = How was this token signed?
// Payload = What data does this token carry?
// Signature = Proof that the token hasn't been tampered with, created using the secret key.
        )
        return res.status(200).json({
            success: true,
            message: "User logged in successfully",
            token
        })
}

const me = async (req ,res)=>{
    const {id} = req.user

    const doc = await User.findById(id).select("-password");
    if(!doc){
        return res.status(404).json({
            success : false,
            message : "User not found"
        })
    }
    return res.status(200).json({
        success : true,
        message : "User fetched successfully",
        data : doc
    })
}
module.exports = {registerUser , login , me}