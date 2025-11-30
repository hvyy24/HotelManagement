const express = require("express");
// lay controller
const controller = require("../../controllers/admin/auth.controller");
// tao route
const router = express.Router();
router.get("/login", controller.login);
router.post("/login", controller.loginPost);
router.get("/logout", controller.logout);
// export
module.exports = router;
