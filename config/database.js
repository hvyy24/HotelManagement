const mongoose = require("mongoose");

// nhung mongoose
module.exports.connect = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Connect successfully");
  } catch (error) {
    console.log("Connect failed");
  }
};
