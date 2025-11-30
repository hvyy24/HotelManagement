// ma hoa password
const md5 = require("md5");
const Account = require("../../models/account.model.js");
const Role = require("../../models/role.model.js");
// [GET] /admin/accounts
module.exports.account = async (req, res) => {
  let find = {
    deleted: false,
  };
  const records = await Account.find(find).select("-password -token");
  for (const record of records) {
    const role = await Role.findOne({
      _id: record.role_id,
      deleted: false,
    });
    record.role = role;
  }
  res.render("admin/pages/account/index.pug", {
    pageTitle: "Account page",
    sidebarPage: "accounts",
    records: records,
  });
};

// [GET] /admin/accounts/create
module.exports.accountCreate = async (req, res) => {
  const roles = await Role.find({ deleted: false });
  res.render("admin/pages/account/create", {
    pageTitle: "Create a new account page",
    roles: roles,
    sidebarPage: "accounts",
  });
};

// [POST] /admin/accounts/create
module.exports.createPost = async (req, res) => {
  try {
    const emailExists = await Account.findOne({
      email: req.body.email,
      deleted: false,
    });
    if (emailExists) {
      req.flash("error", `Email "${req.body.email}" is already existed`);
      res.redirect("/admin/accounts/create");
    } else {
      req.body.password = md5(req.body.password);
      const record = new Account(req.body);
      await record.save();
      req.flash("success", "Create a new account sucessfully");
      res.redirect("/admin/accounts");
    }
  } catch (error) {
    req.flash("error", "Create a new account failed");
    res.redirect("/admin/accounts/create");
  }
};

// [GET] /admin/accounts/edit/:id
module.exports.accountEdit = async (req, res) => {
  let find = {
    _id: req.params.id,
    deleted: false,
  };
  try {
    const data = await Account.findOne(find);
    const roles = await Role.find({
      deleted: false,
    });
    res.render("admin/pages/account/edit", {
      pageTitle: "Edit account",
      sidebarPage: "accounts",
      data: data,
      roles: roles,
    });
  } catch (error) {
    res.redirect("/admin/accounts");
  }
};

// [PATCH] /admin/accounts/edit/:id
module.exports.editPatch = async (req, res) => {
  const id = req.params.id;
  const emailExists = await Account.findOne({
    // tìm những id ko có id này
    _id: { $ne: id },
    email: req.body.email,
    deleted: false,
  });
  if (emailExists) {
    req.flash("error", `Email ${req.body.email} is existed!`);
  } else {
    if (req.body.password) {
      req.body.password = md5(req.body.password);
    } else {
      delete req.body.password;
    }
    await Account.updateOne(
      {
        _id: id,
      },
      req.body
    );
    req.flash("success", "Edit your account sucessfullt");
  }
  res.redirect(`/admin/accounts/edit/${req.params.id}`);
};
