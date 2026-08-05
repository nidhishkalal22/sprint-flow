const express = require("express")


const {createWorkspace,getWorkspace ,getWorkspaceWithId , updateWorkspace, deleteWorkspace} = require("../controllers/workspace.controller")

const { asyncHandler} = require("../middlewares/asyncHandler.middleware");
const {authMiddleware} = require("../middlewares/auth.middleware");
const {isWorkspaceOwner} = require("../middlewares/isWorkspaceOwner.middleware")
const router = express.Router()
router.post("/workspace" , authMiddleware ,asyncHandler(createWorkspace));
router.get("/getWorkspace", authMiddleware , asyncHandler(getWorkspace))
router.get("/getWorkspace/:workspace", authMiddleware , asyncHandler(getWorkspaceWithId))

router.patch("/workspace/:id", authMiddleware , isWorkspaceOwner , asyncHandler(updateWorkspace))
router.delete("/workspace/:id" , authMiddleware , isWorkspaceOwner , asyncHandler(deleteWorkspace))
module.exports = router;