const express = require("express");
const { registerUser, login , me } = require("../controllers/auth.controller");
const { asyncHandler} = require("../middlewares/asyncHandler.middleware");
const {authMiddleware} = require("../middlewares/auth.middleware");

const router = express.Router();

router.post("/register", asyncHandler(registerUser))
router.post("/login", asyncHandler(login))

router.get("/me", authMiddleware , asyncHandler(me))
module.exports = router;