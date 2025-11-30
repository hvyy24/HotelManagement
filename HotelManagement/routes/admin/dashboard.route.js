const express = require("express");
// lay controller
const controller = require("../../controllers/admin/dashboard.controller");
// tao route
const router = express.Router();
router.get("/", controller.dashboard);
// export
module.exports = router;
