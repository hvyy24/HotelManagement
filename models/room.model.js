const mongoose = require("mongoose");
const slug = require("mongoose-slug-updater");
const Account = require("./account.model");
mongoose.plugin(slug);
const roomSchema = new mongoose.Schema(
  {
    roomNumber: String,
    thumbnail: String,
    roomName: String,
    roomType: String,
    price: Number,
    area: Number,
    capacity: String,
    bedType: String,
    direction: String,
    position: Number,
    desc: String,
    status: String,
    description: String,
    discount: {
      type: Number,
      default: 0,
    },
    slug: {
      type: String,
      slug: "roomName",
      unique: true,
    },
    createdBy: {
      account_id: String,
      createAt: {
        type: Date,
        default: Date.now,
      },
    },
    deleted: {
      type: Boolean,
      default: false,
    },
    deleteAt: Date,
  },
  {
    timestamps: true,
  }
);
const Room = mongoose.model("Room", roomSchema, "roomTypes");
module.exports = Room;
