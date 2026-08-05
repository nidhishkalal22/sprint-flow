const mongoose = require("mongoose")

const boardSchema = new mongoose.Schema({    

    name : {
        type : String,
        required : true
    },
    createdBy : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User"
    },
    workspace: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Workspace",
        required: true
    },
    description : {
        type : String,
        maxLength : 200
    }

}, {timestamps : true})

const Board = mongoose.model("Board", boardSchema)
module.exports = Board


// task : {
//         type : mongoose.Schema.Types.ObjectId,
//         ref : "Task"
//     },

//     createdAt : {
//         type : Date,
//         required : true
//     },

//     isDone : {
//         type : Boolean,
//         default : false
//     },

//     isPending : {
//         type : Boolean,
//         default : false  
//     },
    
//     completedAt : {
//         type : Date,
//         required : true
//     }