const userMiddleware = require("../../middleware/client/user.middleware.js");
const homeRoutes = require("./home.route.js");
const travelRoutes = require("./travel.route.js");
const userRoutes = require("./user.route.js");
const roomRoutes = require("./room.route.js");
module.exports = (app) => {
  app.use(userMiddleware.infoUser);
  // home
  app.use("/", homeRoutes);
  // product
  app.use("/room", roomRoutes);
  // travel
  app.use("/travel", travelRoutes);
  // login
  app.use("/user", userRoutes);
};
