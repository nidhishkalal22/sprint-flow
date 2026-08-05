const Workspace = require("../models/workspace.schema")

// title , owner , description , member(user)


const createWorkspace = async(req , res) =>{

    const {title , description } = req.body
    if(!title || !description){
        return res.status(400).json({
            success : false,
            message : "Feilds are required"
        })
    }
    console.log(req.user)
    const doc = await Workspace.create({
        title,
        owner: req.user.id, 
        description,
        members : [req.user.id]
    })

    return res.status(201).json({
        success : true,
        message : "Workspace created successfully",
        doc 
    })
}

const getWorkspace = async(req, res) =>{
    // const user = req.user.userId
    // if(!user){
    //     return res.status(401).json({
    //         success : false,
    //         message : "Unautherized access"           
    //     })
    // } {NO NEED AS THE USER IS ALREADY AUTHERIZED}
    const doc = await Workspace.find({members : req.user.id});
    // if(!doc) [HERE !DOC WONT WORK .FIND() RETURN AN ARRAY]
    if(doc.length == 0){
        return res.status(404).json({
            success : true,
            data : []
        })
    }
    return res.status(200).json({
        success : true,
        doc
    })
}

const getWorkspaceWithId = async(req , res) => {

    // route parametes must match with req.params property
    // if not maintained ->  !doc will  run.
    const {workspace} = req.params
    const doc = await Workspace.findOne({ _id : workspace , members : req.user.id})
    if(!doc) {
        return res.status(404).json({
            success : false,
            message : "Workspace not found"
        })
    }
    return res.status(200).json({
        success : true, 
        doc
    })
}

// create workspace done
// update workspace 
// mongoose method ? -> findOneAndUpdate use {new : true}

const updateWorkspace = async(req ,res)=> {
    const {title , description} = req.body
    const updatedData = {}
    if(title){
        updatedData.title = title
    }
    if(description){
        updatedData.description = description
    }
    const doc = await Workspace.findByIdAndUpdate(req.params.id ,
        updatedData,
        {new : true, runValidators : true}
    )

    return res.status(200).json({
        success: true,
        message : "Workspace updated successfully",
        data : doc
    })
}

const deleteWorkspace = async(req , res) =>{
    const doc = await Workspace.findByIdAndDelete(req.params.id)
    if(!doc){
        return res.status(404).json({
            success : false,
            message : "No workspace found"
        })
    }
    res.status(200).json({
        success : true,
        message : "Workspace deleted successfully"
    })

}

module.exports = {createWorkspace,getWorkspace,getWorkspaceWithId , updateWorkspace ,  deleteWorkspace}