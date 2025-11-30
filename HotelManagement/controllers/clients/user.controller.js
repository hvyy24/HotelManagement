const md5 = require("md5");
const User = require("../../models/user.model");
const ForgotPassword = require("../../models/forgot-password.model");
const generateHelper = require("../../helpers/generate");
const sendMailHelper = require("../../helpers/sendMail");

// [GET] /ser/login
module.exports.login = async (req, res) => {
  res.render("clients/pages/user/login.pug", { pageTitle: "Login" });
};
// [POST] /user/login
module.exports.loginPost = async (req, res) => {
  const email = req.body.email;
  const password = req.body.password;
  const user = await User.findOne({
    email: email,
    deleted: false,
  });
  if (!user) {
    req.flash("error", "Your account is not existed");
    res.redirect("/user/login");
    return;
  }
  if (md5(password) !== user.password) {
    req.flash("error", "Your password is wrong");
    res.redirect("/user/login");
    return;
  }
  if (user.status === "inactive") {
    req.flash("error", "Your account is blocked");
    res.redirect("/user/login");
    return;
  }
  res.cookie("tokenUser", user.tokenUser);
  req.flash("success", "Login successfully");
  res.redirect("/room");
};

// [GET] /user/register
module.exports.register = async (req, res) => {
  res.render("clients/pages/user/register.pug", { pageTitle: "Register" });
};

// [POST] /user/register
module.exports.registerPost = async (req, res) => {
  console.log(req.body);
  const existEmail = await User.findOne({
    email: req.body.email,
  });
  if (existEmail) {
    req.flash("error", "Email is already existed");
    res.redirect("/user/register");
    return;
  }
  req.body.password = md5(req.body.password);
  const user = new User(req.body);
  req.flash("success", "Your account is created");
  await user.save();
  res.cookie("tokenUser", user.tokenUser);
  res.redirect("/user/login");
  console.log(user);
};

// [GET] /user/logout

module.exports.logout = async (req, res) => {
  res.clearCookie("tokenUser");
  res.redirect("/user/login");
};

// [GET] /user/password/forgot
module.exports.forgotPassword = async (req, res) => {
  res.render("clients/pages/user/forgot-password.pug", {
    pageTitle: "Forgot password",
  });
};

// [POST] /user/password/forgot
module.exports.forgotPasswordPost = async (req, res) => {
  const email = req.body.email;
  console.log(email);
  const user = await User.findOne({
    email: email,
    deleted: false,
  });
  if (!user) {
    req.flash("error", "Email is not existed");
    res.redirect("/user/forgot-password");
    return;
  }
  // luu thong tin vao db
  const otp = generateHelper.generateRandomNumber(5);
  const objectForgotPassword = {
    email: email,
    otp: otp,
    expireAt: Date.now(),
  };
  const forgotPassword = new ForgotPassword(objectForgotPassword);
  req.flash("success", "Sent OTP in your email, check it!");
  await forgotPassword.save();
  // neu ton tai thi gui otp qua email
  const subject = "OTP code to verify password";
  const html = `Here is you OTP code <b>${otp}</b>. You have 3 mins to use`;
  sendMailHelper.sendMail(email, subject, html);

  res.redirect(`/user/password/otp?email=${email}`);
};

// [GET] /user/password/otp
module.exports.otpPassword = async (req, res) => {
  const email = req.query.email;
  res.render("clients/pages/user/otp-password", {
    pageTitle: "OTP Password",
    email: email,
  });
};
// [POST] /user/password/otp?
module.exports.otpPasswordPost = async (req, res) => {
  const email = req.body.email;
  const otp = req.body.otp;
  const result = await ForgotPassword.findOne({
    email: email,
    otp: otp,
  });
  if (!result) {
    req.flash("error", "OTP is not verified!");
    res.redirect("/user/password/otp");
  }
  const user = await User.findOne({
    email: email,
  });
  req.flash("success", "OTP is verified!");
  res.cookie("tokenUser", user.tokenUser);
  res.redirect("/user/password/reset");
};

// [GET] /user/password/reset
module.exports.resetPassword = async (req, res) => {
  res.render("clients/pages/user/reset-password", {
    pageTitle: "Reset Password",
  });
};

// [POST] /user/password/reset
module.exports.resetPasswordPost = async (req, res) => {
  const password = req.body.password;
  const confirmPassword = req.body.confirmPassword;
  const tokenUser = req.cookies.tokenUser;
  if (!confirmPassword == password) {
    req.flash("error", "Your confirmed password is not the same!");
    res.redirect("/user/password/reset");
    return;
  }
  await User.updateOne(
    {
      tokenUser: tokenUser,
    },
    { password: md5(password) }
  );
  req.flash("success", "Change your password successfully!");
  res.redirect("/user/login");
};
