const express = require("express");
const router = express.Router();
const roomController = require("../../controllers/clients/room.controller.js");

router.get("/", roomController.index);

module.exports = router;
