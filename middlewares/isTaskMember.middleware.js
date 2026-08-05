const Task = require("../models/task.schema")
const List = require("../models/list.schema");
const Board = require("../models/board.schema");
const WorkspaceMember = require("../models/workspaceMember.schema");
const { asyncHandler } = require("../middlewares/asyncHandler.middleware");

const isListMember = asyncHandler(async (req, res, next) => {
    const { taskId } = req.params;

    const task = await Task.findById(taskId);

    if (!task) {
        return res.status(404).json({
            success: false,
            message: "Task not found"
        });
    }

    const list = await List.findById(task.list);

    if (!list) {
        return res.status(404).json({
            success: false,
            message: "List not found"
        });
    }

    const board = await Board.findById(list.board)
    if(!board){
        return res.status(404).json({
            success: false,
            message: "Board not found"
        });
    }

    const member = await WorkspaceMember.findOne({
        workspace: board.workspace,
        user: req.user.id
    });

    if (!member) {
        return res.status(403).json({
            success: false,
            message: "Unauthorized access"
        });
    }

    req.task = task;

    next();
});

module.exports = { isTaskMember };