const mongoose = require("mongoose")

const workspaceSchema = new mongoose.Schema({
    title : {
        type : String,
        required : true
    },
    owner : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        required : true
    },
    
    description : {
        type : String,
        required : true,
        maxLength : 200
    },
    members : [{
        type : mongoose.Schema.Types.ObjectId,
        ref: "User"
    }]
} , {timestamps : true})

const Workspace = mongoose.model("Workspace" , workspaceSchema)

module.exports = Workspace

// title , owner , description , member(user)