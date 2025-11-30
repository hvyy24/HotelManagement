module.exports = () => {
  let filterStatus = [
    {
      name: "All",
      status: "",
      class:
        "text-red-600 bg-white border border-red-600 hover:bg-red-600 hover:text-white transition-all",
    },
    {
      name: "Available",
      status: "Available",
      class:
        "text-green-600 bg-white border border-green-600 hover:bg-green-600 hover:text-white transition-all",
    },
    {
      name: "Booked",
      status: "Booked",
      class:
        "text-green-600 bg-white border border-green-600 hover:bg-green-600 hover:text-white transition-all",
    },
    {
      name: "Cleaning",
      status: "Cleaning",
      class:
        "text-green-600 bg-white border border-green-600 hover:bg-green-600 hover:text-white transition-all",
    },
    {
      name: "Under Maintenance",
      status: "Under Maintenance",
      class:
        "text-green-600 bg-white border border-green-600 hover:bg-green-600 hover:text-white transition-all",
    },
  ];
  return filterStatus;
};
