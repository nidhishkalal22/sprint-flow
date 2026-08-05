const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true,
        trim : true
    },
    password : {
        type : String,
        required : true,
        minLength : 8
    },
    email : {
        type : String,
        required : true,
        unique : true,
        lowercase : true
    },
    
} , {timestamps : true})

const User = new mongoose.model("User" , userSchema)

module.exports = User