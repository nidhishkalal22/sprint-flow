const express = require("express")

const router = express.Router()

const {isBoardMember } = require("../middlewares/isBoardMember.middleware")
// const {isWorkspaceOwner} = require("../middlewares/isWorkspaceOwner.middleware")
const { asyncHandler} = require("../middlewares/asyncHandler.middleware");
const {authMiddleware} = require("../middlewares/auth.middleware");
const {isWorkspaceOwner} = require("../middlewares/isWorkspaceOwner.middleware")

const {createBoard , getBoard , getBoardWithId, patchBoardWithId} = require("../controllers/board.controller")

router.post("/workspace/:workspaceId/board" , authMiddleware , isWorkspaceOwner , asyncHandler(createBoard))
router.get("/workspace/:workspaceId/getBoard" , authMiddleware , isWorkspaceOwner, asyncHandler(getBoard))
router.get("/board/:boardId" , authMiddleware , isBoardMember , asyncHandler(getBoardWithId))
router.patch("/board/:boardId" , authMiddleware , isBoardMember , asyncHandler(patchBoardWithId))

module.exports = router