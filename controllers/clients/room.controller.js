const Room = require("../../models/room.model.js");
const paginationHelper = require("../../helpers/pagination.js");
// [GET]
module.exports.index = async (req, res) => {
  let find = { deleted: false, status: "Available" };

  // Lọc loại phòng
  if (req.query.roomType && req.query.roomType !== "All") {
    find.roomType = req.query.roomType;
  }
  // Lọc số khách
  if (req.query.guests && req.query.guests !== "All") {
    find.capacity = req.query.guests;
  }
  // pagination
  const totalRooms = await Room.countDocuments(find);
  let objectPagination = paginationHelper(
    {
      currentPage: 1,
      limitItem: 6,
      firstPage: 1,
      lastPage: 1,
    },
    req.query,
    totalRooms
  );

  // end pagination
  // Tính toán tổng số phòng hien thi
  const rooms = await Room.find(find)
    .sort({ position: "desc" })
    .limit(objectPagination.limitItem)
    .skip(objectPagination.skipItem);
  res.render("clients/pages/room/index.pug", {
    pageTitle: "Danh sách phòng",
    roomTypes: rooms,
    selectedRoomType: req.query.roomType || "",
    selectedGuests: req.query.guests || "",
    selectedCheckIn: req.query.checkIn,
    selectedCheckOut: req.query.checkOut,
    objectPagination,

    // ...các biến khác
  });
};
