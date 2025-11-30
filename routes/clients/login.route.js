const express = require("express");
const router = express.Router();
const loginController = require("../../controllers/clients/login.controller.js");

router.get("/", loginController.index);

module.exports = router;
