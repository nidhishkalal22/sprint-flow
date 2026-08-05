const List = require("../models/list.schema");
const Board = require("../models/board.schema");
const WorkspaceMember = require("../models/workspaceMember.schema");
const { asyncHandler } = require("../middlewares/asyncHandler.middleware");

const isListMember = asyncHandler(async (req, res, next) => {
    const { listId } = req.params;

    const list = await List.findById(listId);

    if (!list) {
        return res.status(404).json({
            success: false,
            message: "List not found"
        });
    }

    const board = await Board.findById(list.board);

    if (!board) {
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

    req.list = list;

    next();
});

module.exports = { isListMember };