const mongoose = require("mongoose")

const listSchema = new mongoose.Schema({
    board : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Board",
        required : true
    },
    name : {
        type : String,
        required : true,
        trim : true,
        lowercase : true
    },

    order : {
        type : Number,
        required : true
    }
//      these two are automatically created by timestamp -
    // createdAt : {
    //     type : Date,
    //     required : true
    // },
    // updatedAt : {
    //     type : Date,
    //     requireed : true
    // }
}, {timestamps : true})

const List = mongoose.model("List" , listSchema)

module.exports = List

