const Task = require("../models/task.schema")
const Board = require("../models/board.schema")
const WorkspaceMember = require("../models/workspaceMember.schema")

// { IMPORTANT NOTE : MOVE TASK IS STILL PENDING }

const createTask = async(req, res) =>{
    const {name , description , deadline , assignee} = req.body

    if(!name || !description || !deadline || !assignee){
        // work from here 
        return res.status(404).json({
            success : false,
            message : "Feilds are required"
        })
    }

    // check if list belong to workspace
    const board = await Board.findById(req.list.board)
    // check if assignee is member of workspace

    const member = await WorkspaceMember.findOne({
        workspace : board.workspace,
        user : assignee
    })
    if(!member){
        return res.status(400).json({
            success : false,
            message : "Assignee is not the member of this workspace"
        })
    }
    const doc = await Task.create({
        name ,
        description,
        deadline,
        assignee,
        list : req.list._id,
        order: 0
    })
    return res.status(201).json({
        success : true,
        message : "Task created successfully",
        data : doc
    })
}

const getTask = async (req, res) => {
    const doc = await Task.find({
        list: req.list._id
    }).sort({ order: 1 });

    return res.status(200).json({
        success: true,
        data: doc
    });
};

const getTaskById = async (req , res) =>{
    return res.status(200).json({
        success : true,
        data : req.task
    })
}

const updateTask = async(req , res) =>{
    // isTaskMember will return current task
    const {title, description, deadline}= req.body
    const updatedData = {} 
    if(title) updatedData.title = title
    if(description) updatedData.description = description
    if(deadline) updatedData.deadline = deadline

    if(updatedData.length === 0){
        return res.status(400).json({
            success : false,
            message : "No field to update"
        })
    }
    const doc = await Task.findByIdAndUpdate(req.task._id,
        updatedData,
        {new : true , runValidators : true}
    )
    return res.status(200).json({
        success : true,
        message : "Task updated successfully",
        data : doc
    })
}

const updateTaskStatus = async(req ,res)=>{
    const {currentStatus} = req.body
    if(!currentStatus){
        return res.status(400).json({
            success : false,
            message : "Nothing to update"
        })
    }
    const doc = await Task.findByIdAndUpdate(req.task._id ,
        {currentStatus : currentStatus},
        {new : true , runValidators : true}
    )
    return res.status(200).json({
        success : true,
        message : "Current status updated successfully",
        data : doc
    })
}

const updateTaskPriority = async(req ,res)=>{
    const {priority} = req.body
    if(!priority){
        return res.status(400).json({
            success : false,
            message : "Nothing to update"
        })
    }
    const doc = await Task.findByIdAndUpdate(req.task._id ,
        {priority : priority},
        {new : true , runValidators : true}
    )
    return res.status(200).json({
        success : true,
        message : "Priority updated successfully",
        data : doc
    })
}

const updateTaskAssignee = async(req ,res)=>{
    const {assignee} = req.body
    if(!assignee){
        return res.status(400).json({
            success : false,
            message : "Nothing to update"
        })
    }
    const board = await Board.findById(req.list.board);

    // Check whether the new assignee belongs to this workspace
    const member = await WorkspaceMember.findOne({
        workspace: board.workspace,
        user: assignee
    });

    if (!member) {
        return res.status(400).json({
            success: false,
            message: "Assignee is not a member of this workspace"
        });
    }

    const doc = await Task.findByIdAndUpdate(
        req.task._id,
        { assignee },
        {
            new: true,
            runValidators: true
        }
    );

    return res.status(200).json({
        success: true,
        message: "Assignee updated successfully",
        data: doc
    });
}
// POST    /lists/:listId/tasks          -> Create a task in a list
// GET     /lists/:listId/tasks          -> Get all tasks of a list

// GET     /tasks/:taskId                -> Get one task
// PATCH   /tasks/:taskId                -> Update title, description, deadline
// DELETE  /tasks/:taskId                -> Delete task

// PATCH   /tasks/:taskId/status         -> Todo → Doing → Review → Done
// PATCH   /tasks/:taskId/priority       -> Low → Medium → High
// PATCH   /tasks/:taskId/assignee       -> Assign/Reassign user
// PATCH   /tasks/:taskId/move           -> Move task to another list (drag & drop)