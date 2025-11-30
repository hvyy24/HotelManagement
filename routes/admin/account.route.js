const express = require("express");
// lay controller
const controller = require("../../controllers/admin/account.controller");
const multer = require("multer");
const upload = multer();
const uploadCloud = require("../../middleware/admin/uploadCloud.middleware");
// tao route
const router = express.Router();
//
router.get("/", controller.account);
router.get("/create", controller.accountCreate);
router.post(
  "/create",
  upload.single("avatar"),
  uploadCloud.upload,
  controller.createPost
);

// chỉnh sửa
router.get("/edit/:id", controller.accountEdit);
router.patch(
  "/edit/:id",
  upload.single("avatar"),
  uploadCloud.upload,
  controller.editPatch
);
// export
module.exports = router;
