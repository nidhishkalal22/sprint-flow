const Workspace = require("../models/workspace.schema")
const isWorkspaceOwner = async(req , res , next) => {
    const {id} = req.params;

    const doc = await Workspace.findById({id})

    if(!doc){
        return res.status(404).json({
            success : false,
            message : "No workspace found"
        })
    }

    if(doc.owner.toString() === req.user.id){
        return next();
    }
    return res.status(403).json({
        success : false,
        message : "Unautherized access"
    })
}

module.exports = { isWorkspaceOwner }