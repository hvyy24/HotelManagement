const express = require("express");
const methodOverride = require("method-override");
const bodyParser = require("body-parser");
const session = require("express-session");
const cookieParser = require("cookie-parser");
const flash = require("express-flash");
const moment = require("moment");
// nhung evn
require("dotenv").config();
const app = express();
// method
app.use(methodOverride("_method"));
app.use(bodyParser.urlencoded({ extended: false }));
// flash
app.use(cookieParser("GHJGHFGHFHGF"));
app.use(
  session({
    secret: "yourSecretKey",
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false },
  })
);
app.use(flash());
// nhung database
const database = require("./config/database.js");
database.connect();
// nhung system config
const systemConfig = require("./config/system.js");
// cai dat pug
app.set("views", `${__dirname}/views`);
app.set("view engine", "pug");
// route client
const clientRoute = require("./routes/clients/index.route.js");
// route admin
const adminRoute = require("./routes/admin/index.route.js");
// su dung route
clientRoute(app);
adminRoute(app);

// app locals variables
app.locals.prefixAdmin = systemConfig.prefixAdmin;
app.locals.moment = moment;
// Port 3000
const port = process.env.PORT;
// nhung file tinh

app.use(express.static(`${__dirname}/public`));

app.listen(port, () => {
  console.log(`It's working with localhost: ${port}`);
});
