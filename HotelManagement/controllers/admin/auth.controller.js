const md5 = require("md5");
const Account = require("../../models/account.model.js");
// [GET] /admin/auth/login
module.exports.login = async (req, res) => {
  if (req.cookies.token) {
    res.redirect("/admin/dashboard");
    return;
  } else {
    res.render("admin/pages/auth/login", {
      pageTitle: "Login page",
    });
  }
};

// [POST] /admin/auth/login
module.exports.loginPost = async (req, res) => {
  const username = req.body.username;
  const password = req.body.password;
  const user = await Account.findOne({
    username: username,
    deleted: false,
  });
  if (!user) {
    req.flash("error", "User is not existed");
    res.redirect("/admin/auth/login");
    return;
  }
  if (md5(password) != user.password) {
    req.flash("error", "Password wrongly");
    res.redirect("/admin/auth/login");
    return;
  }

  if (user.status != "active") {
    req.flash("error", "Your account is blocked");
    res.redirect("/admin/auth/login");
    return;
  }
  res.cookie("token", user.token);
  req.flash("success", "Login sucessfully");
  res.redirect("/admin/dashboard");
};

// [GET] /admin/auth/logout
module.exports.logout = async (req, res) => {
  // xoá token trong cookie
  res.clearCookie("token");
  res.redirect("/admin/auth/login");
};
