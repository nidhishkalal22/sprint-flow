const mongoose = require("mongoose")

const taskSchema = new mongoose.Schema({

    name : {
        type : String,
        required : true,
        trim : true,
        maxLength : 100
    },
    list : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "List",
        required : true
    },
    currentStatus: {
    type: String,
    enum: [
        "Todo",
        "Doing",
        "Review",
        "Done"
    ],
        default: "Todo"
    },
    priority : {
        type : String,
        enum : ["Very high" , "High" , "Medium" , "Low"] , default : "Low",
    },
    
    description : {
        type : String,
        required : true,
        maxLength : 500
    },

    deadline : {
        type : Date,
        required : true
    },
    order: {
        type: Number,
        default: 0
    },
    assignee : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        required : true
    }
}, {timestamps : true})

const Task = mongoose.model("Task" , taskSchema)

module.exports = Task