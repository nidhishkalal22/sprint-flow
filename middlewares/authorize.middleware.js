const asyncHandler = require("./asyncHandler.middleware");
const WorkspaceMember = require("../models/workspaceMember.schema");

const authorize = (allowedRoles) => {

    return asyncHandler(async (req, res, next) => {

        const workspaceId = req.params.workspaceId;

        const member = await WorkspaceMember.findOne({
            workspace: workspaceId,
            user: req.user.id
        });

        if (!member) {
            return res.status(403).json({
                message: "You are not a workspace member"
            });
        }

        if (!allowedRoles.includes(member.role)) {
            return res.status(403).json({
                message: "Permission denied"
            });
        }

        next();
    });
};

module.exports = authorize;