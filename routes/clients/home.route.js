const express = require("express");
// import route
const route = express.Router();
// import controller
const controller = require("../../controllers/clients/home.controller");
route.get("/", controller.index);

// export
module.exports = route;
