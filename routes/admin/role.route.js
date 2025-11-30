const express = require("express");
// lay controller
const controller = require("../../controllers/admin/role.controller");
// tao route
const router = express.Router();
router.get("/", controller.role);
// create
router.get("/create", controller.create);
router.post("/create", controller.createPost);
// edit
router.get("/edit/:id", controller.edit);
router.patch("/edit/:id", controller.editPatch);

//permissions
router.get("/permissions", controller.permissions);
router.patch("/permissions", controller.permissionsPatch);
// export
module.exports = router;
