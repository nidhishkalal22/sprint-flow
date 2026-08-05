const mongoose = require("mongoose")

const commentSchema = new mongoose.Schema({

    description : {
        type : String,
        required : true,
        maxLength : 500,
        trim : true
    },
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        required : true
    },
    task : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Task"
    }

}, {timestamps : true})

const Comment = mongoose.model("Comment" , commentSchema)

module.exports = Comment