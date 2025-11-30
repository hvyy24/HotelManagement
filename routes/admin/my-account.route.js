const express = require("express");
// lay controller
const controller = require("../../controllers/admin/my-account.controller");
// tao route
const router = express.Router();
router.get("/", controller.index);
// export
module.exports = router;
