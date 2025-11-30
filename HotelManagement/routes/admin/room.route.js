const express = require("express");
const multer = require("multer");
const cloudinary = require("cloudinary").v2;
const streamifier = require("streamifier");
const router = express.Router();
const uploadCloud = require("../../middleware/admin/uploadCloud.middleware");
// const storageMulter = require("../../helpers/storageMulter");
const upload = multer();

// lay controller
const controller = require("../../controllers/admin/room.controller");
// tao route
router.get("/", controller.room);
// change status
router.patch("/change-status/:status/:id", controller.changeStatus);
// change multi
router.patch("/change-multi", controller.changeMulti);
// delete room
router.delete("/delete/:id", controller.deleteRoom);
// create
router.get("/create", controller.createRoom);
router.post(
  "/create",
  upload.single("thumbnail"),
  uploadCloud.upload,
  controller.createPost
);

// edit
router.get("/edit/:id", controller.editRoom);
router.patch(
  "/edit/:id",
  upload.single("thumbnail"),
  uploadCloud.upload,
  controller.editPatch
);
// export
module.exports = router;
