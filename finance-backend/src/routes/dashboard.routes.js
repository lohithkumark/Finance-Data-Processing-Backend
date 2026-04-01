// src/routes/dashboard.routes.js
const express = require("express");
const router = express.Router();

const { getSummary } = require("../controllers/dashboard.controller");
const { protect } = require("../middleware/auth.middleware");
const { authorize } = require("../middleware/role.middleware");

router.use(protect);

router.get("/", authorize("admin", "analyst"), getSummary);

module.exports = router;