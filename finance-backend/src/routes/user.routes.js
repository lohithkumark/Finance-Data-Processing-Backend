// src/routes/user.routes.js
const express = require("express");
const router = express.Router();

const { getUsers, updateUser } = require("../controllers/user.controller");
const { protect } = require("../middleware/auth.middleware");
const { authorize } = require("../middleware/role.middleware");

router.use(protect);

router.get("/", authorize("admin"), getUsers);
router.patch("/:id", authorize("admin"), updateUser);

module.exports = router;