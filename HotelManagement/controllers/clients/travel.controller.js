// [GET] /
module.exports.index = (req, res) => {
  res.render("clients/pages/travel/index.pug", { pageTitle: "Du lịch" });
};
