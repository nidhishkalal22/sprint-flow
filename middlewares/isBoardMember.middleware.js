const Board = require("../models/board.schema");
const WorkspaceMember = require("../models/workspaceMember.schema");

const isBoardMember = async (req, res, next) => {
    const { boardId } = req.params;

    const board = await Board.findById(boardId);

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

    req.board = board;

    return next();
};

module.exports = { isBoardMember };