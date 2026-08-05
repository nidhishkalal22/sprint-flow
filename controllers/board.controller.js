const Board = require("../models/board.schema")
const Workspace = require("../models/workspace.schema")

const createBoard = async(req ,res) => {

    //board must be created only by an workspace owner
    // we already had confirmed it by isWorkspaceOwner so we can write our login
    // directly here
    const {workspaceId} = req.params

    const {name , description} = req.body

    if(!name || !description){
        return res.status(400).json({
            success : false,
            messsage : "Fields are required"
        })
        }
    const existingBoard = await Board.findOne({
    workspace: workspaceId,
    name
    });
    if(existingBoard){
        return res.status(409).json({
    success: false,
    message: "Board already exists"
});
    }
    const doc = await Board.create({
        name,
        description,
        createdBy : req.user.id,
        workspace : workspaceId
    })
    return res.status(201).json({
        success : true,
        message : "Board created successfully",
        data : doc
    })
}

const getBoard = async (req ,res) => {
    const {workspaceId} = req.params
    const doc = await Board.find({workspace:workspaceId}).sort({createdAt : -1})

    if(doc.length === 0){
        return res.status(200).json({
            success : true,
            data : []
        })
    }
    return res.status(200).json({
        success : true,
        message : "Board(s) fetch successfully",
        data : doc
    })
}

// req.board = board;
const getBoardWithId = async (req , res) =>{
    return res.status(200).json({
        successs : true,
        data : req.board
    })
}

const patchBoardWithId = async( req , res) =>{
    const {name , description} = req.body
    const updatedData = {}
    if(name){
        updatedData.name = name
    }
    if(description){
        updatedData.description = description
    }
    if (Object.keys(updatedData).length === 0) {
    return res.status(400).json({
        success: false,
        message: "Nothing to update"
    });
}
    const doc = await Board.findByIdAndUpdate(req.board._id,
        updatedData,
        {new : true , runValidators : true}
     )
     return res.status(200).json({
        success : true,
        message : "Board updated successfully",
        data : doc
     })
}

const deleteBoard = async (req , res)=>{
    await Board.findByIdAndDelete(req.board._id)
    return res.status(200).json({
        success : true, 
        message : "Board deleted successfully"
    })
}



module.exports = {createBoard , getBoard , getBoardWithId , patchBoardWithId}



// POST /workspaces/:workspaceId/boards
// GET  /workspaces/:workspaceId/boards
// PATCH /boards/:boardId
// DELETE /boards/:boardId