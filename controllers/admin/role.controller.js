const Role = require("../../models/role.model.js");
// [GET] /admin/roles
module.exports.role = async (req, res) => {
  let find = {
    deleted: false,
  };
  const records = await Role.find(find);
  res.render("admin/pages/roles/index.pug", {
    pageTitle: "Roles pages",
    sidebarPage: "roles",
    records: records,
  });
};

// [GET] /admin/roles/create
module.exports.create = async (req, res) => {
  res.render("admin/pages/roles/create", {
    pageTitle: "Create a new role",
    sidebarPage: "roles",
  });
};

// [POST] /admin/roles/createPost
module.exports.createPost = async (req, res) => {
  try {
    console.log(req.body);
    const record = new Role(req.body);
    await record.save();
    req.flash("success", "Create a new role successfully");
    res.redirect("/admin/roles");
  } catch (error) {
    req.flash("error", "Create a new role failed");
    res.redirect("/admin/roles/create");
  }
};

// [GET] /admin/roles/edit:id
module.exports.edit = async (req, res) => {
  try {
    const id = req.params.id;
    let find = {
      _id: id,
      deleted: false,
    };
    const data = await Role.findOne(find);
    console.log(data);
    res.render("admin/pages/roles/edit", {
      pageTitle: "Edit role page",
      sidebarPage: "roles",
      data: data,
    });
  } catch (error) {
    res.redirect("/admin/roles");
  }
};

// [PATCH] /admin/roles/edit:id
module.exports.editPatch = async (req, res) => {
  try {
    const id = req.params.id;
    await Role.updateOne({ _id: id }, req.body);
    req.flash("success", "Update the role successfully");
    res.redirect("/admin/roles");
  } catch (error) {
    req.flash("error", "Update the role failed");
    res.redirect("/admin/roles");
  }
};

// [DELETE] /admin/room/delete/:id
module.exports.deleteRole = async (req, res) => {
  const id = req.params.id;
  // cật nhập trong database
  // await Room.deleteOne({ _id: id });
  // xoa mem
  await Role.updateOne(
    { _id: id },
    {
      deleted: true,
      deleteAt: new Date(),
    }
  );
  req.flash("success", "delete the role successfully");
  const backURL = req.get("Referer") || "/admin/room";
  return res.redirect(backURL);
};

// [GET] /admin/roles/permissions
module.exports.permissions = async (req, res) => {
  let find = {
    deleted: false,
  };
  const records = await Role.find(find);
  res.render("admin/pages/roles/permissions", {
    pageTitle: "Authentication page",
    sidebarPage: "permissions",
    records: records,
  });
};

// [PATCH] /admin/roles/permissions
module.exports.permissionsPatch = async (req, res) => {
  const permissions = JSON.parse(req.body.permissions);
  for (const item of permissions) {
    await Role.updateOne({ _id: item.id }, { permissions: item.permissions });
  }
  req.flash("success", "Update the new authentication successfully");
  res.redirect("/admin/roles/permissions");
};
