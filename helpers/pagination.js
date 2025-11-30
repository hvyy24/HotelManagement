module.exports = (objectPagination, query, totalRooms) => {
  if (query.page) {
    objectPagination.currentPage = parseInt(query.page);
  }
  // skip
  objectPagination.skipItem =
    (objectPagination.currentPage - 1) * objectPagination.limitItem;
  // Tính toán tổng số phòng

  // Tính toán tổng số trang
  const totalPage = Math.ceil(totalRooms / objectPagination.limitItem);
  objectPagination.totalPage = totalPage;
  // firstPage, lastPage
  objectPagination.lastPage = totalPage;
  objectPagination.firstPage = 1;

  return objectPagination;
};
