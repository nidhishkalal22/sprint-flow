const express = require("express")
const { route } = require("./auth.route")

const {isBoardMember} = require("../middlewares/isBoardMember.middleware")
const {asyncHandler} = require("../middlewares/asyncHandler.middleware")
const { authMiddleware } = require("../middlewares/auth.middleware")
const { isListMember } = require("../middlewares/isListMember.middleware")

const {createList , getList, getListById,  updateList , deleteList} = require("../controllers/list.controller")

const router = express.Router()

router.post("/board/:boardId/list" , authMiddleware ,isBoardMember ,asyncHandler(createList))
router.get("/boards/:boardId/lists" , authMiddleware ,isBoardMember ,asyncHandler(getList))
router.get("lists/:listId" , authMiddleware ,isListMember, asyncHandler(getListById))
router.patch("lists/:listId" , authMiddleware ,isListMember , asyncHandler(updateList))
router.delete("lists/:listId" , authMiddleware ,isListMember , asyncHandler(deleteList))
module.exports = router


// api's :
// POST   /boards/:boardId/lists
// GET    /boards/:boardId/lists

// GET    /lists/:listId
// PATCH  /lists/:listId
// DELETE /lists/:listId