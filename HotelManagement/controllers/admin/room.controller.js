const Room = require("../../models/room.model.js");
const Account = require("../../models/account.model.js");
const filterHelper = require("../../helpers/filterQuery.js");
const searchHelper = require("../../helpers/search.js");

// [GET] /admin/room
module.exports.room = async (req, res) => {
  const filterStatus = filterHelper(req.query);
  // tim trong database
  let find = {
    deleted: false,
  };
  // filter
  if (req.query.status) {
    find.status = req.query.status;
  }
  // search
  const objectSearch = searchHelper(req.query);
  if (objectSearch.keyword) {
    find.roomType = objectSearch.regex;
  }
  //
  try {
    // Pagination logic
    const page = parseInt(req.query.page) || 1;
    const limit = 5;
    const totalRooms = await Room.countDocuments(find);
    const totalPages = Math.ceil(totalRooms / limit);
    const rooms = await Room.find(find)
      .sort({ position: "desc" })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    // stats card (biểu đồ)
    const countByStatus = (status) =>
      rooms.filter((r) => r.status === status).length;
    // tim 1 phong
    const room = await Room.findOne(find);
    const totalAvailable = countByStatus("Available");
    const totalBooked = countByStatus("Booked");
    const totalCleaning = countByStatus("Cleaning");
    const totalMaintenance = countByStatus("Under Maintenance");
    // tim 1 phong bang id
    res.render("admin/pages/room/index.pug", {
      pageTitle: "Trang room AD",
      // nhieu phong
      rooms,
      // 1 phòng
      room: room,
      // pagination
      currentPage: page,
      totalPages,
      totalRooms,
      // filter and search
      filterStatus: filterStatus,
      keyword: objectSearch.keyword,
      // chuyển trang sidebar
      sidebarPage: "room",
      // Thể hiện tình trạng phòng
      totalAvailable,
      totalBooked,
      totalCleaning,
      totalMaintenance,
      // Người tạo
    });
  } catch (err) {
    console.error("Lỗi truy vấn phòng:", err);
    res.status(500).send("Có lỗi xảy ra khi lấy danh sách phòng");
  }
};

// [PATCH] /admin/room/change-status/:status/:id
module.exports.changeStatus = async (req, res) => {
  const status = req.params.status;
  const id = req.params.id;
  // cật nhập trong database
  await Room.updateOne({ _id: id }, { status: status });
  req.flash("success", "Update status successfully!");
  const backURL = req.get("Referer") || "/admin/room";
  return res.redirect(backURL);
};

// [PATCH] /admin/room/change-multi
module.exports.changeMulti = async (req, res, next) => {
  try {
    const type = req.body.type;
    const ids = req.body.ids?.split(", ").filter(Boolean);

    if (!ids || ids.length === 0) {
      req.flash("error", "No IDs provided!");
      return res.redirect("/admin/room");
    }

    switch (type) {
      case "Available":
        await Room.updateMany({ _id: { $in: ids } }, { status: "Available" });
        req.flash("success", `Updated ${ids.length} rooms to Available!`);
        break;
      case "Booked":
        await Room.updateMany({ _id: { $in: ids } }, { status: "Booked" });
        req.flash("success", `Updated ${ids.length} rooms to Booked!`);
        break;
      case "Cleaning":
        await Room.updateMany({ _id: { $in: ids } }, { status: "Cleaning" });
        req.flash("success", `Updated ${ids.length} rooms to Cleaning!`);
        break;
      case "Under Maintenance":
        await Room.updateMany(
          { _id: { $in: ids } },
          { status: "Under Maintenance" }
        );
        req.flash(
          "success",
          `Updated ${ids.length} rooms to Under Maintenance!`
        );
        break;
      case "deleteAll":
        await Room.updateMany(
          { _id: { $in: ids } },
          { deleted: true, deleteAt: new Date() }
        );
        req.flash("success", `Deleted ${ids.length} rooms!`);
        break;
      case "change-position":
        for (const room of ids) {
          let [_id, position] = room.split("-");
          position = parseInt(position);
          await Room.updateOne({ _id }, { position });
        }
        req.flash("success", `Changed positions successfully!`);
        break;
      default:
        req.flash("error", "Invalid type!");
        break;
    }
    const backURL = req.get("Referer") || "/admin/room";
    return res.redirect(backURL);
  } catch (err) {
    console.error("Error in changeMulti:", err);
    next(err);
  }
};

// [DELETE] /admin/room/delete/:id
module.exports.deleteRoom = async (req, res) => {
  const id = req.params.id;
  // cật nhập trong database
  // await Room.deleteOne({ _id: id });
  // xoa mem
  await Room.updateOne(
    { _id: id },
    {
      deleted: true,
      deleteAt: new Date(),
    }
  );
  const backURL = req.get("Referer") || "/admin/room";
  return res.redirect(backURL);
};

// [GET] /admin/room/create
module.exports.createRoom = async (req, res) => {
  console.log(res.locals.user);
  res.render("admin/pages/room/create.pug", {
    pageTitle: "Thêm mới phòng",
    sidebarPage: "room",
  });
};
// [POST] /admin/room/create
module.exports.createPost = async (req, res) => {
  req.body.price = parseInt(req.body.price);
  req.body.discountPercentage = parseInt(req.body.discountPercentage);
  req.body.area = parseInt(req.body.area);
  req.body.numberOfRoom = parseInt(req.body.numberOfRoom);

  // position tự tăng nếu không nhập
  if (!req.body.position || req.body.position === "") {
    const countRooms = await Room.countDocuments();
    req.body.position = countRooms + 1;
  } else {
    req.body.position = parseInt(req.body.position);
  }
  req.body.createdBy = {
    account_id: res.locals.user.id,
  };
  const room = new Room(req.body);
  await room.save();
  res.redirect(`/admin/room`);
};

// [GET] /admin/room/:id chinh sua phong
module.exports.editRoom = async (req, res) => {
  try {
    const find = {
      deleted: false,
      _id: req.params.id,
    };
    const room = await Room.findOne(find);
    console.log(room);
    res.render("admin/pages/room/edit.pug", {
      pageTitle: "Chỉnh sửa mới phòng",
      sidebarPage: "room",
      room: room,
    });
  } catch (error) {
    req.flash("Error", "Không tồn tại sản phẩm này!");
    res.redirect(`/admin/room`);
  }
};

// [PATCH] /admin/room/:id chinh sua phong
module.exports.editPatch = async (req, res) => {
  req.body.price = parseInt(req.body.price);
  req.body.discountPercentage = parseInt(req.body.discountPercentage);
  req.body.area = parseInt(req.body.area);
  req.body.numberOfRoom = parseInt(req.body.numberOfRoom);
  // position tự tăng nếu không nhập
  req.body.position = parseInt(req.body.position);
  try {
    await Room.updateOne(
      {
        _id: req.params.id,
      },
      req.body
    );
  } catch (error) {}
  res.redirect("back");
};
