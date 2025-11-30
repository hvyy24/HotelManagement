// tailwind
tailwind.config = {
  theme: {
    extend: {
      colors: { primary: "#3b82f6", secondary: "#64748b" },
      borderRadius: {
        none: "0px",
        sm: "4px",
        DEFAULT: "8px",
        md: "12px",
        lg: "16px",
        xl: "20px",
        "2xl": "24px",
        "3xl": "32px",
        full: "9999px",
        button: "8px",
      },
    },
  },
};

// mobileMenuScript
document.addEventListener("DOMContentLoaded", function () {
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileMenu = document.getElementById("mobileMenu");

  mobileMenuBtn.addEventListener("click", function () {
    mobileMenu.classList.toggle("hidden");
  });
});

// searchToggleScript
document.addEventListener("DOMContentLoaded", function () {
  const toggleSearch = document.getElementById("toggleSearch");
  const searchContent = document.getElementById("searchContent");

  toggleSearch.addEventListener("click", function () {
    searchContent.classList.toggle("hidden");
    const icon = toggleSearch.querySelector("i");
    if (icon.classList.contains("ri-arrow-down-s-line")) {
      icon.classList.replace("ri-arrow-down-s-line", "ri-arrow-up-s-line");
    } else {
      icon.classList.replace("ri-arrow-up-s-line", "ri-arrow-down-s-line");
    }
  });
});

// guestCountScript
document.addEventListener("DOMContentLoaded", function () {
  const decreaseBtn = document.getElementById("decreaseGuests");
  const increaseBtn = document.getElementById("increaseGuests");
  const guestCount = document.getElementById("guestCount");

  decreaseBtn.addEventListener("click", function () {
    let count = parseInt(guestCount.value);
    if (count > 1) {
      guestCount.value = count - 1;
    }
  });

  increaseBtn.addEventListener("click", function () {
    let count = parseInt(guestCount.value);
    if (count < 10) {
      guestCount.value = count + 1;
    }
  });
});

// roomTypeDropdownScript
document.addEventListener("DOMContentLoaded", function () {
  const roomTypeBtn = document.getElementById("roomTypeBtn");
  const roomTypeDropdown = document.getElementById("roomTypeDropdown");
  const selectedRoomType = document.getElementById("selectedRoomType");
  const roomTypeOptions = document.querySelectorAll(".room-type-option");

  roomTypeBtn.addEventListener("click", function () {
    roomTypeDropdown.classList.toggle("hidden");
  });

  roomTypeOptions.forEach((option) => {
    option.addEventListener("click", function () {
      selectedRoomType.textContent = this.textContent;
      roomTypeDropdown.classList.add("hidden");
    });
  });

  // Close dropdown when clicking outside
  document.addEventListener("click", function (event) {
    if (
      !roomTypeBtn.contains(event.target) &&
      !roomTypeDropdown.contains(event.target)
    ) {
      roomTypeDropdown.classList.add("hidden");
    }
  });
});

// roomSliderScript
document.addEventListener("DOMContentLoaded", function () {
  const sliders = document.querySelectorAll(".room-slider");

  sliders.forEach((slider) => {
    const images = slider.querySelector(".slider-images");
    const dots = slider.querySelectorAll(".slider-dot");
    let currentSlide = 0;
    const slideCount = dots.length;

    // Set initial state
    updateDots();

    // Auto slide
    setInterval(() => {
      currentSlide = (currentSlide + 1) % slideCount;
      updateSlider();
    }, 5000);

    // Click on dots
    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        currentSlide = index;
        updateSlider();
      });
    });

    function updateSlider() {
      images.style.transform = `translateX(-${currentSlide * 100}%)`;
      updateDots();
    }

    function updateDots() {
      dots.forEach((dot, index) => {
        if (index === currentSlide) {
          dot.classList.add("active");
          dot.style.opacity = "1";
        } else {
          dot.classList.remove("active");
          dot.style.opacity = "0.6";
        }
      });
    }
  });
});

// modalScript
document.addEventListener("DOMContentLoaded", function () {
  const modal = document.getElementById("roomDetailModal");
  const modalContent = document.getElementById("modalContent");
  const closeModal = document.getElementById("closeModal");
  const modalOverlay = document.getElementById("modalOverlay");
  const viewDetailsBtns = document.querySelectorAll(".view-details");

  // Room data
  const roomData = {
    deluxe: {
      name: "Phòng Deluxe",
      price: "2.500.000 đ",
      capacity: "2 người",
      bed: "Giường King",
      size: "45m²",
      images: [
        "https://readdy.ai/api/search-image?query=modern%20luxury%20hotel%20room%20with%20king%20size%20bed%2C%20clean%20white%20bedding%2C%20large%20windows%20with%20city%20view%2C%20minimalist%20design%2C%20elegant%20furniture%2C%20warm%20lighting%2C%20high-end%20amenities&width=1200&height=800&seq=deluxe1&orientation=landscape",
        "https://readdy.ai/api/search-image?query=luxury%20hotel%20bathroom%20with%20marble%20countertops%2C%20glass%20shower%2C%20white%20towels%2C%20modern%20fixtures%2C%20clean%20and%20spacious%20design%2C%20elegant%20amenities&width=1200&height=800&seq=deluxe2&orientation=landscape",
        "https://readdy.ai/api/search-image?query=hotel%20room%20workspace%20with%20desk%2C%20ergonomic%20chair%2C%20laptop%20space%2C%20power%20outlets%2C%20modern%20lamp%2C%20minimalist%20design%2C%20business%20ready&width=1200&height=800&seq=deluxe3&orientation=landscape",
      ],
      description:
        "Phòng Deluxe của chúng tôi mang đến không gian sang trọng và thoải mái với tầm nhìn tuyệt đẹp ra thành phố. Phòng được trang bị giường King size cao cấp, khu vực làm việc tiện nghi và phòng tắm lát đá cẩm thạch sang trọng.",
      amenities: [
        "WiFi miễn phí tốc độ cao",
        "Điều hòa nhiệt độ",
        'TV màn hình phẳng 55"',
        "Minibar đầy đủ",
        "Két an toàn",
        "Máy pha cà phê",
        "Áo choàng tắm",
        "Dép đi trong phòng",
        "Đồ dùng phòng tắm cao cấp",
        "Dịch vụ dọn phòng hàng ngày",
      ],
      policies: [
        "Nhận phòng: 14:00",
        "Trả phòng: 12:00",
        "Hủy miễn phí trước 48 giờ",
        "Không hút thuốc",
        "Không vật nuôi",
        "Đặt cọc khi nhận phòng: 2.000.000 đ",
      ],
      reviews: [
        {
          name: "Nguyễn Văn Tuấn",
          rating: 5,
          comment:
            "Phòng rất sạch sẽ và thoải mái. Nhân viên thân thiện và dịch vụ tuyệt vời.",
        },
        {
          name: "Trần Thị Mai",
          rating: 4,
          comment:
            "Vị trí tuyệt vời, phòng đẹp. Chỉ có điều hơi ồn từ đường phố.",
        },
      ],
    },
    suite: {
      name: "Phòng Suite",
      price: "4.200.000 đ",
      capacity: "2-4 người",
      bed: "Giường King",
      size: "75m²",
      images: [
        "https://readdy.ai/api/search-image?query=premium%20hotel%20suite%20with%20separate%20living%20area%2C%20luxury%20decor%2C%20plush%20sofa%2C%20king%20bed%20visible%20in%20background%2C%20large%20windows%2C%20elegant%20lighting%2C%20high-end%20amenities%2C%20modern%20design&width=1200&height=800&seq=suite1&orientation=landscape",
        "https://readdy.ai/api/search-image?query=luxury%20hotel%20bathroom%20with%20freestanding%20bathtub%2C%20double%20sinks%2C%20marble%20countertops%2C%20glass%20shower%2C%20premium%20toiletries%2C%20elegant%20design&width=1200&height=800&seq=suite2&orientation=landscape",
        "https://readdy.ai/api/search-image?query=hotel%20suite%20balcony%20with%20comfortable%20seating%2C%20city%20skyline%20view%2C%20potted%20plants%2C%20evening%20ambiance%2C%20elegant%20outdoor%20furniture&width=1200&height=800&seq=suite3&orientation=landscape",
      ],
      description:
        "Phòng Suite rộng rãi của chúng tôi mang đến trải nghiệm sang trọng với phòng khách riêng biệt và phòng ngủ. Tận hưởng không gian sống rộng rãi, nội thất cao cấp và tầm nhìn panorama tuyệt đẹp từ ban công riêng.",
      amenities: [
        "WiFi miễn phí tốc độ cao",
        "Phòng khách riêng",
        "Ban công riêng",
        'TV màn hình phẳng 65"',
        "Bồn tắm và vòi sen riêng biệt",
        "Minibar cao cấp",
        "Máy pha cà phê Nespresso",
        "Áo choàng tắm và dép",
        "Đồ dùng phòng tắm cao cấp",
        "Dịch vụ dọn phòng hai lần mỗi ngày",
        "Dịch vụ phục vụ phòng 24/7",
      ],
      policies: [
        "Nhận phòng: 14:00",
        "Trả phòng: 12:00",
        "Hủy miễn phí trước 72 giờ",
        "Không hút thuốc",
        "Vật nuôi nhỏ được phép (có phụ phí)",
        "Đặt cọc khi nhận phòng: 5.000.000 đ",
      ],
      reviews: [
        {
          name: "Lê Minh Đức",
          rating: 5,
          comment:
            "Suite tuyệt vời với không gian rộng rãi và tầm nhìn đẹp. Dịch vụ phòng nhanh chóng và chuyên nghiệp.",
        },
        {
          name: "Phạm Thị Hương",
          rating: 5,
          comment:
            "Chúng tôi rất thích phòng Suite. Phòng khách riêng rất tiện lợi và ban công là nơi hoàn hảo để thư giãn.",
        },
      ],
    },
    family: {
      name: "Phòng Gia Đình",
      price: "3.800.000 đ",
      capacity: "4-5 người",
      bed: "2 Giường Queen",
      size: "65m²",
      images: [
        "https://readdy.ai/api/search-image?query=family%20hotel%20room%20with%20two%20queen%20beds%2C%20bright%20and%20spacious%2C%20modern%20decor%2C%20large%20windows%2C%20kid-friendly%20elements%2C%20comfortable%20seating%20area%2C%20warm%20lighting&width=1200&height=800&seq=family1&orientation=landscape",
        "https://readdy.ai/api/search-image?query=family%20hotel%20bathroom%20with%20double%20sinks%2C%20bathtub%20and%20shower%20combination%2C%20clean%20towels%2C%20bright%20lighting%2C%20child-friendly%20amenities&width=1200&height=800&seq=family2&orientation=landscape",
        "https://readdy.ai/api/search-image?query=hotel%20room%20play%20area%20with%20small%20table%2C%20chairs%2C%20toys%2C%20colorful%20decor%2C%20kid-friendly%20space%20within%20a%20family%20hotel%20room&width=1200&height=800&seq=family3&orientation=landscape",
      ],
      description:
        "Phòng Gia Đình rộng rãi của chúng tôi được thiết kế đặc biệt cho các gia đình, với hai giường Queen size thoải mái và khu vực vui chơi dành cho trẻ em. Phòng cung cấp đầy đủ tiện nghi để đảm bảo kỳ nghỉ thoải mái cho cả gia đình.",
      amenities: [
        "WiFi miễn phí tốc độ cao",
        "Hai giường Queen size",
        "Khu vực vui chơi trẻ em",
        'TV màn hình phẳng 55"',
        "Tủ lạnh lớn",
        "Máy pha cà phê",
        "Bồn tắm và vòi sen",
        "Đồ dùng phòng tắm thân thiện với trẻ em",
        "Dịch vụ giữ trẻ (có phụ phí)",
        "Dịch vụ dọn phòng hàng ngày",
      ],
      policies: [
        "Nhận phòng: 14:00",
        "Trả phòng: 12:00",
        "Hủy miễn phí trước 48 giờ",
        "Không hút thuốc",
        "Không vật nuôi",
        "Đặt cọc khi nhận phòng: 3.000.000 đ",
      ],
      reviews: [
        {
          name: "Hoàng Văn Nam",
          rating: 5,
          comment:
            "Phòng rộng rãi và thoải mái cho cả gia đình. Con tôi rất thích khu vực vui chơi.",
        },
        {
          name: "Nguyễn Thị Lan",
          rating: 4,
          comment:
            "Phòng sạch sẽ và tiện nghi. Nhân viên rất thân thiện với trẻ em. Chỉ tiếc là không có cửa sổ lớn.",
        },
      ],
    },
    standard: {
      name: "Phòng Tiêu Chuẩn",
      price: "1.800.000 đ",
      capacity: "1-2 người",
      bed: "Giường Queen",
      size: "30m²",
      images: [
        "https://readdy.ai/api/search-image?query=standard%20hotel%20room%20with%20queen%20bed%2C%20clean%20and%20simple%20design%2C%20desk%20area%2C%20window%20with%20city%20view%2C%20neutral%20colors%2C%20modern%20furnishings&width=1200&height=800&seq=standard1&orientation=landscape",
        "https://readdy.ai/api/search-image?query=standard%20hotel%20bathroom%20with%20shower%2C%20clean%20white%20tiles%2C%20mirror%2C%20basic%20toiletries%2C%20towels%2C%20modern%20fixtures&width=1200&height=800&seq=standard2&orientation=landscape",
        "https://readdy.ai/api/search-image?query=hotel%20room%20desk%20area%20with%20chair%2C%20power%20outlets%2C%20desk%20lamp%2C%20notepad%2C%20pen%2C%20simple%20and%20functional%20workspace&width=1200&height=800&seq=standard3&orientation=landscape",
      ],
      description:
        "Phòng Tiêu Chuẩn của chúng tôi mang đến không gian thoải mái và tiện nghi cho khách doanh nhân hoặc du lịch. Với thiết kế hiện đại và đầy đủ tiện nghi cơ bản, phòng là lựa chọn lý tưởng cho những ai cần một không gian nghỉ ngơi thoải mái với giá cả phải chăng.",
      amenities: [
        "WiFi miễn phí",
        "Giường Queen size",
        'TV màn hình phẳng 43"',
        "Bàn làm việc",
        "Điều hòa nhiệt độ",
        "Két an toàn",
        "Phòng tắm với vòi sen",
        "Đồ dùng phòng tắm cơ bản",
        "Dịch vụ dọn phòng hàng ngày",
      ],
      policies: [
        "Nhận phòng: 14:00",
        "Trả phòng: 12:00",
        "Hủy miễn phí trước 24 giờ",
        "Không hút thuốc",
        "Không vật nuôi",
        "Đặt cọc khi nhận phòng: 1.000.000 đ",
      ],
      reviews: [
        {
          name: "Trần Văn Hùng",
          rating: 4,
          comment:
            "Phòng sạch sẽ, giá cả hợp lý. Vị trí thuận tiện cho công việc.",
        },
        {
          name: "Lê Thị Hà",
          rating: 4,
          comment:
            "Đơn giản nhưng đầy đủ tiện nghi. Nhân viên nhiệt tình và thân thiện.",
        },
      ],
    },
    presidential: {
      name: "Phòng Tổng Thống",
      price: "12.500.000 đ",
      capacity: "2-6 người",
      bed: "Giường King",
      size: "150m²",
      images: [
        "https://readdy.ai/api/search-image?query=luxury%20presidential%20suite%20with%20panoramic%20city%20views%2C%20elegant%20living%20room%2C%20grand%20piano%2C%20designer%20furniture%2C%20high%20ceilings%2C%20chandelier%2C%20opulent%20decor&width=1200&height=800&seq=presidential1&orientation=landscape",
        "https://readdy.ai/api/search-image?query=presidential%20suite%20bathroom%20with%20jacuzzi%2C%20marble%20throughout%2C%20double%20vanity%2C%20walk-in%20shower%2C%20luxury%20toiletries%2C%20plush%20robes%2C%20elegant%20design&width=1200&height=800&seq=presidential2&orientation=landscape",
        "https://readdy.ai/api/search-image?query=presidential%20suite%20private%20dining%20area%20with%20elegant%20table%20setting%2C%20chandelier%2C%20premium%20tableware%2C%20wine%20glasses%2C%20luxurious%20chairs%2C%20sophisticated%20decor&width=1200&height=800&seq=presidential3&orientation=landscape",
      ],
      description:
        "Phòng Tổng Thống là đỉnh cao của sự sang trọng và đẳng cấp. Với không gian rộng lớn bao gồm phòng khách, phòng ăn, phòng ngủ chính và phòng ngủ phụ, suite này mang đến trải nghiệm lưu trú xa hoa nhất. Tận hưởng tầm nhìn panorama tuyệt đẹp và dịch vụ Butler riêng 24/7.",
      amenities: [
        "WiFi miễn phí tốc độ cao",
        "Phòng khách và phòng ăn riêng",
        "Phòng ngủ chính và phòng ngủ phụ",
        "Ban công panorama",
        "Jacuzzi và phòng tắm hơi",
        'TV màn hình phẳng 85"',
        "Hệ thống âm thanh cao cấp",
        "Minibar và tủ rượu cao cấp",
        "Máy pha cà phê Nespresso",
        "Dịch vụ Butler riêng 24/7",
        "Dịch vụ đưa đón sân bay miễn phí",
        "Dịch vụ dọn phòng hai lần mỗi ngày",
      ],
      policies: [
        "Nhận phòng: 12:00",
        "Trả phòng: 14:00",
        "Hủy miễn phí trước 7 ngày",
        "Không hút thuốc",
        "Vật nuôi nhỏ được phép (có phụ phí)",
        "Đặt cọc khi nhận phòng: 20.000.000 đ",
      ],
      reviews: [
        {
          name: "Nguyễn Đức Minh",
          rating: 5,
          comment:
            "Trải nghiệm tuyệt vời nhất tôi từng có. Dịch vụ Butler chuyên nghiệp và chu đáo. Không gian sang trọng và đẳng cấp.",
        },
        {
          name: "Trần Thị Hồng Nhung",
          rating: 5,
          comment:
            "Phòng Tổng Thống xứng đáng với giá tiền. Tầm nhìn tuyệt đẹp và tiện nghi đầy đủ. Dịch vụ hoàn hảo.",
        },
      ],
    },
    executive: {
      name: "Phòng Executive",
      price: "3.200.000 đ",
      capacity: "1-2 người",
      bed: "Giường King",
      size: "40m²",
      images: [
        "https://readdy.ai/api/search-image?query=executive%20hotel%20room%20with%20king%20bed%2C%20work%20desk%2C%20ergonomic%20chair%2C%20business%20amenities%2C%20city%20view%2C%20sophisticated%20decor%2C%20modern%20technology&width=1200&height=800&seq=executive1&orientation=landscape",
        "https://readdy.ai/api/search-image?query=executive%20hotel%20bathroom%20with%20walk-in%20shower%2C%20premium%20toiletries%2C%20marble%20countertops%2C%20magnifying%20mirror%2C%20plush%20towels%2C%20elegant%20fixtures&width=1200&height=800&seq=executive2&orientation=landscape",
        "https://readdy.ai/api/search-image?query=executive%20lounge%20with%20comfortable%20seating%2C%20business%20center%2C%20refreshments%2C%20newspapers%2C%20quiet%20atmosphere%2C%20professional%20environment&width=1200&height=800&seq=executive3&orientation=landscape",
      ],
      description:
        "Phòng Executive được thiết kế đặc biệt cho khách doanh nhân, cung cấp không gian làm việc hiệu quả và môi trường nghỉ ngơi thoải mái. Khách ở phòng Executive được quyền sử dụng Executive Lounge với các dịch vụ đặc biệt và đồ ăn nhẹ miễn phí.",
      amenities: [
        "WiFi tốc độ cao",
        "Bàn làm việc rộng rãi với ghế ergonomic",
        'TV màn hình phẳng 55"',
        "Minibar",
        "Máy pha cà phê Nespresso",
        "Két an toàn kích thước laptop",
        "Phòng tắm với vòi sen walk-in",
        "Đồ dùng phòng tắm cao cấp",
        "Truy cập Executive Lounge",
        "Dịch vụ giặt ủi ưu tiên",
        "Dịch vụ dọn phòng hai lần mỗi ngày",
      ],
      policies: [
        "Nhận phòng: 14:00",
        "Trả phòng: 12:00",
        "Hủy miễn phí trước 48 giờ",
        "Không hút thuốc",
        "Không vật nuôi",
        "Đặt cọc khi nhận phòng: 3.000.000 đ",
      ],
      reviews: [
        {
          name: "Phạm Văn Thành",
          rating: 5,
          comment:
            "Phòng rất phù hợp cho công việc. Executive Lounge là một lợi ích tuyệt vời với đồ ăn nhẹ và đồ uống miễn phí.",
        },
        {
          name: "Nguyễn Thị Thúy",
          rating: 4,
          comment:
            "Không gian làm việc thoải mái và tiện nghi. Nhân viên chuyên nghiệp và hỗ trợ tốt.",
        },
      ],
    },
  };

  // Open modal with room details
  viewDetailsBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const roomType = this.getAttribute("data-room");
      const room = roomData[roomType];

      // Load content
      modalContent.innerHTML = `
                              <div class="relative h-80 overflow-hidden">
                                  <div class="absolute inset-0 flex transition-transform duration-500" id="modalSlider">
                                      ${room.images
                                        .map(
                                          (img) =>
                                            `<img src="${img}" alt="${room.name}" class="w-full h-full object-cover flex-shrink-0">`
                                        )
                                        .join("")}
                                  </div>
                                  <div class="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
                                      ${room.images
                                        .map(
                                          (_, i) =>
                                            `<span class="w-2 h-2 rounded-full bg-white ${
                                              i === 0
                                                ? "opacity-100"
                                                : "opacity-60"
                                            } modal-dot" data-index="${i}"></span>`
                                        )
                                        .join("")}
                                  </div>
                              </div>

                              <div class="p-6">
                                  <div class="flex justify-between items-start mb-4">
                                      <h2 class="text-2xl font-bold text-gray-900">${
                                        room.name
                                      }</h2>
                                      <div class="text-primary font-semibold text-xl">${
                                        room.price
                                      }<span class="text-sm text-gray-500">/đêm</span></div>
                                  </div>

                                  <div class="flex flex-wrap gap-4 mb-6">
                                      <div class="flex items-center text-gray-700">
                                          <i class="ri-user-line mr-2"></i> ${
                                            room.capacity
                                          }
                                      </div>
                                      <div class="flex items-center text-gray-700">
                                          <i class="ri-hotel-bed-line mr-2"></i> ${
                                            room.bed
                                          }
                                      </div>
                                      <div class="flex items-center text-gray-700">
                                          <i class="ri-layout-line mr-2"></i> ${
                                            room.size
                                          }
                                      </div>
                                  </div>

                                  <div class="border-b border-gray-200 mb-6">
                                      <div class="flex space-x-1 px-1">
                                          <button class="tab-btn py-2 px-4 border-b-2 border-primary text-primary font-medium" data-tab="overview">Tổng quan</button>
                                          <button class="tab-btn py-2 px-4 border-b-2 border-transparent text-gray-500 hover:text-gray-700" data-tab="amenities">Tiện nghi</button>
                                          <button class="tab-btn py-2 px-4 border-b-2 border-transparent text-gray-500 hover:text-gray-700" data-tab="policies">Chính sách</button>
                                          <button class="tab-btn py-2 px-4 border-b-2 border-transparent text-gray-500 hover:text-gray-700" data-tab="reviews">Đánh giá</button>
                                      </div>
                                  </div>

                                  <div class="tab-content" id="overview">
                                      <p class="text-gray-700 mb-6">${
                                        room.description
                                      }</p>
                                      <button class="bg-primary text-white px-6 py-3 !rounded-button whitespace-nowrap hover:bg-blue-600 transition-colors">Đặt phòng ngay</button>
                                  </div>

                                  <div class="tab-content hidden" id="amenities">
                                      <h3 class="text-lg font-semibold mb-4">Tiện nghi phòng</h3>
                                      <ul class="grid grid-cols-1 md:grid-cols-2 gap-2">
                                          ${room.amenities
                                            .map(
                                              (amenity) =>
                                                `<li class="flex items-center text-gray-700"><i class="ri-check-line text-primary mr-2"></i> ${amenity}</li>`
                                            )
                                            .join("")}
                                      </ul>
                                  </div>

                                  <div class="tab-content hidden" id="policies">
                                      <h3 class="text-lg font-semibold mb-4">Chính sách phòng</h3>
                                      <ul class="space-y-2">
                                          ${room.policies
                                            .map(
                                              (policy) =>
                                                `<li class="flex items-start text-gray-700"><i class="ri-information-line text-primary mr-2 mt-1"></i> ${policy}</li>`
                                            )
                                            .join("")}
                                      </ul>
                                  </div>

                                  <div class="tab-content hidden" id="reviews">
                                      <h3 class="text-lg font-semibold mb-4">Đánh giá từ khách hàng</h3>
                                      <div class="space-y-4">
                                          ${room.reviews
                                            .map(
                                              (review) => `
                                              <div class="border-b border-gray-100 pb-4">
                                                  <div class="flex justify-between items-center mb-2">
                                                      <h4 class="font-medium">${
                                                        review.name
                                                      }</h4>
                                                      <div class="flex text-yellow-400">
                                                          ${Array(5)
                                                            .fill()
                                                            .map(
                                                              (_, i) =>
                                                                `<i class="ri-${
                                                                  i <
                                                                  review.rating
                                                                    ? "star-fill"
                                                                    : "star-line"
                                                                }"></i>`
                                                            )
                                                            .join("")}
                                                      </div>
                                                  </div>
                                                  <p class="text-gray-600">${
                                                    review.comment
                                                  }</p>
                                              </div>
                                          `
                                            )
                                            .join("")}
                                      </div>
                                  </div>
                              </div>
                          `;

      // Show modal
      modal.classList.remove("hidden");
      setTimeout(() => {
        modal.classList.add("active");
      }, 10);

      // Setup tabs
      const tabBtns = document.querySelectorAll(".tab-btn");
      const tabContents = document.querySelectorAll(".tab-content");

      tabBtns.forEach((btn) => {
        btn.addEventListener("click", function () {
          const tabId = this.getAttribute("data-tab");

          // Update buttons
          tabBtns.forEach((btn) => {
            btn.classList.remove("border-primary", "text-primary");
            btn.classList.add("border-transparent", "text-gray-500");
          });
          this.classList.remove("border-transparent", "text-gray-500");
          this.classList.add("border-primary", "text-primary");

          // Update content
          tabContents.forEach((content) => {
            content.classList.add("hidden");
          });
          document.getElementById(tabId).classList.remove("hidden");
        });
      });

      // Setup image slider
      const modalSlider = document.getElementById("modalSlider");
      const modalDots = document.querySelectorAll(".modal-dot");
      let currentModalSlide = 0;

      modalDots.forEach((dot, index) => {
        dot.addEventListener("click", function () {
          currentModalSlide = index;
          updateModalSlider();
        });
      });

      function updateModalSlider() {
        modalSlider.style.transform = `translateX(-${
          currentModalSlide * 100
        }%)`;
        modalDots.forEach((dot, index) => {
          if (index === currentModalSlide) {
            dot.classList.remove("opacity-60");
            dot.classList.add("opacity-100");
          } else {
            dot.classList.remove("opacity-100");
            dot.classList.add("opacity-60");
          }
        });
      }
    });
  });

  // Close modal
  closeModal.addEventListener("click", closeModalFunction);
  modalOverlay.addEventListener("click", closeModalFunction);

  function closeModalFunction() {
    modal.classList.remove("active");
    setTimeout(() => {
      modal.classList.add("hidden");
    }, 300);
  }
});

// scrollAnimationScript
document.addEventListener("DOMContentLoaded", function () {
  const fadeElements = document.querySelectorAll(".fade-in");

  function checkFade() {
    fadeElements.forEach((element) => {
      const elementTop = element.getBoundingClientRect().top;
      const elementBottom = element.getBoundingClientRect().bottom;

      // Check if element is in viewport
      if (elementTop < window.innerHeight - 50 && elementBottom > 0) {
        element.classList.add("visible");
      }
    });
  }

  // Initial check
  checkFade();

  // Check on scroll
  window.addEventListener("scroll", checkFade);
});

// user-dropdown
document.addEventListener("DOMContentLoaded", function () {
  const userButton = document.getElementById("userButton");
  const userDropdown = document.getElementById("userDropdown");
  let isUserDropdownOpen = false;

  function toggleUserDropdown() {
    isUserDropdownOpen = !isUserDropdownOpen;
    if (isUserDropdownOpen) {
      userDropdown.classList.remove(
        "scale-95",
        "opacity-0",
        "pointer-events-none"
      );
      userDropdown.classList.add("scale-100", "opacity-100");
    } else {
      userDropdown.classList.remove("scale-100", "opacity-100");
      userDropdown.classList.add(
        "scale-95",
        "opacity-0",
        "pointer-events-none"
      );
    }
  }

  userButton.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleUserDropdown();
  });

  document.addEventListener("click", (e) => {
    if (!userButton.contains(e.target) && !userDropdown.contains(e.target)) {
      isUserDropdownOpen = false;
      userDropdown.classList.remove("scale-100", "opacity-100");
      userDropdown.classList.add(
        "scale-95",
        "opacity-0",
        "pointer-events-none"
      );
    }
  });
});

// Tim kiem
document.addEventListener("DOMContentLoaded", function () {
  const searchForm = document.getElementById("searchForm");
  const loadingSpinner = document.getElementById("loadingSpinner");
  if (searchForm && loadingSpinner) {
    searchForm.addEventListener("submit", function (e) {
      e.preventDefault(); // Chặn submit mặc định
      loadingSpinner.style.display = "flex";
      setTimeout(function () {
        loadingSpinner.style.display = "none";
        searchForm.submit(); // Submit form sau 1 giây
      }, 1000);
    });
  }
});

// Pagination
const buttonPagination = document.querySelectorAll("[button-pagination]");
if (buttonPagination) {
  let url = new URL(window.location.href);
  buttonPagination.forEach((button) => {
    button.addEventListener("click", () => {
      const page = button.getAttribute("button-pagination");
      // Cập nhật URL với trang mới
      url.searchParams.set("page", page);
      window.location.href = url.href;
    });
  });
}
// End Pagination
