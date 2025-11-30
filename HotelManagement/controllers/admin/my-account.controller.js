// [GET] /admin/roles
module.exports.index = async (req, res) => {
  res.render("admin/pages/my-account/index.pug", {
    pageTitle: "User Infor Page",
    sidebarPage: "accounts",
  });
};
