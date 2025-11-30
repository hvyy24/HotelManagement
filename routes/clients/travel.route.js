const express = require("express");
const router = express.Router();
const travelController = require("../../controllers/clients/travel.controller.js");

router.get("/", travelController.index);

module.exports = router;
