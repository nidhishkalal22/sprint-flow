const List = require("../models/list.schema")


const createList = async(req , res) =>{
    const {name} = req.body

    if(!name) {
        return res.status(400).json({
            success : false,
            message : "Feild is required"
        })
    }

    const isMatch = await List.findOne({ board : req.board._id , name :name})
    if(isMatch){
        return res.status(400).json({
            success : false,
            message : "A list with this name already exist"
        })
    }
    const doc = await List.create({
        name,
        board : req.board._id,
        order : 0   
    })
    return res.status(201).json({
        success : true,
        message : "List successfully created",
        data : doc
    })
}

const getList = async(req , res) =>{
    const doc = await List.find({board : req.board._id}).sort({order:-1})
    if(doc.length === 0){
        return res.status(404).json({
            success : true,
            data : []
        })
    }
    return res.status(200).json({
        success : true, 
        data : doc
    })

}

const getListById = async (req, res) =>{
    // req.list = list
    
    return res.status(200).json({
        success : true,
        data : req.list
    })
}

const updateList = async (req ,res) => {
    const {name} = req.body
    udpatedData = {}
    if(name){
        udpatedData.name = name
    }
    if(udpatedData.length === 0){
        return res.status(400).json({
            success : false,
            message : "Nothing to update"
        })
    }
    const doc = await List.findByIdAndUpdate(req.list._id,        
        udpatedData , 
        {new:true , runValidators : true}
    )
    return res.status(200).json({
        succes : true,
        data : doc
    })
}

const deleteList = async(req ,res) =>{
    await List.findByIdAndDelete(req.list._id)
    return res.status(200).json({
        success : true,
        message : "List deleted successfully"
    })
}
module.exports = {createList , getList, getListById , updateList, deleteList}
// api's :
// POST   /boards/:boardId/lists
// GET    /boards/:boardId/lists

// GET    /lists/:listId
// PATCH  /lists/:listId
// DELETE /lists/:listId