// tailwind
tailwind.config = {
  theme: {
    extend: {
      colors: { primary: "#3b82f6", secondary: "#93c5fd" },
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

// priceRangeScript.
document.addEventListener("DOMContentLoaded", function () {
  const priceRange = document.getElementById("priceRange");
  const priceValue = document.getElementById("priceValue");
  if (priceRange && priceValue) {
    priceRange.addEventListener("input", function () {
      const value = parseInt(this.value);
      let displayValue;
      if (value >= 1000000) {
        displayValue = (value / 1000000).toFixed(0) + "tr";
      } else {
        displayValue = (value / 1000).toFixed(0) + "k";
      }
      priceValue.textContent = displayValue;
    });
  }
});

// scrollRevealScript.
document.addEventListener("DOMContentLoaded", function () {
  const scrollElements = document.querySelectorAll(".scroll-reveal");
  const elementInView = (el, dividend = 1) => {
    const elementTop = el.getBoundingClientRect().top;
    return (
      elementTop <=
      (window.innerHeight || document.documentElement.clientHeight) / dividend
    );
  };
  const displayScrollElement = (element) => {
    element.classList.add("revealed");
  };
  const hideScrollElement = (element) => {
    element.classList.remove("revealed");
  };
  const handleScrollAnimation = () => {
    scrollElements.forEach((el) => {
      if (elementInView(el, 1.25)) {
        displayScrollElement(el);
      } else {
        hideScrollElement(el);
      }
    });
  };
  window.addEventListener("scroll", () => {
    handleScrollAnimation();
  });
  // Initialize on page load
  handleScrollAnimation();
});

// testimonialSliderScript.
document.addEventListener("DOMContentLoaded", function () {
  const sliderWrapper = document.querySelector(".testimonial-wrapper");
  const prevBtn = document.querySelector(".testimonial-prev");
  const nextBtn = document.querySelector(".testimonial-next");
  const dots = document.querySelectorAll(".testimonial-dot");
  if (!sliderWrapper || !prevBtn || !nextBtn || !dots.length) return;
  let currentSlide = 0;
  const slideWidth = 100; // percentage
  const totalSlides = Math.ceil(
    document.querySelectorAll(".testimonial-slide").length /
      (window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1)
  );
  function updateSlider() {
    const translateValue = -currentSlide * slideWidth;
    sliderWrapper.style.transform = `translateX(${translateValue}%)`;
    // Update dots
    dots.forEach((dot, index) => {
      if (index === currentSlide) {
        dot.classList.add("bg-primary");
        dot.classList.remove("bg-gray-300");
        dot.style.opacity = "1";
      } else {
        dot.classList.remove("bg-primary");
        dot.classList.add("bg-gray-300");
        dot.style.opacity = "0.5";
      }
    });
  }
  function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlider();
  }
  function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateSlider();
  }
  // Event listeners
  nextBtn.addEventListener("click", nextSlide);
  prevBtn.addEventListener("click", prevSlide);
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      currentSlide = index;
      updateSlider();
    });
  });
  // Auto slide
  let interval = setInterval(nextSlide, 5000);
  const sliderContainer = document.querySelector(".testimonial-slider");
  sliderContainer.addEventListener("mouseenter", () => {
    clearInterval(interval);
  });
  sliderContainer.addEventListener("mouseleave", () => {
    interval = setInterval(nextSlide, 5000);
  });
  // Handle window resize
  window.addEventListener("resize", () => {
    const newTotalSlides = Math.ceil(
      document.querySelectorAll(".testimonial-slide").length /
        (window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1)
    );
    if (newTotalSlides !== totalSlides) {
      currentSlide = 0;
      updateSlider();
    }
  });
});

// tourDetailModalScript.
document.addEventListener("DOMContentLoaded", function () {
  const tourData = {
    1: {
      name: "Khám Phá Đảo Ngọc Phú Quốc",
      location: "Phú Quốc, Kiên Giang",
      oldPrice: "8.500.000đ",
      price: "6.800.000đ",
      adultOldPrice: "8.500.000đ",
      adultPrice: "6.800.000đ",
      childOldPrice: "6.500.000đ",
      childPrice: "5.100.000đ",
      infantOldPrice: "3.500.000đ",
      infantPrice: "2.700.000đ",
      duration: "5 ngày 4 đêm",
      image:
        "https://readdy.ai/api/search-image?query=beautiful%20beach%20in%20Phu%20Quoc%20island%2C%20Vietnam%20with%20white%20sand%2C%20turquoise%20water%2C%20palm%20trees%2C%20luxury%20resort%20in%20background%2C%20sunny%20day%2C%20professional%20travel%20photography%2C%20no%20people&width=1200&height=600&seq=tour1modal&orientation=landscape",
      description:
        "Khám phá vẻ đẹp hoang sơ của đảo ngọc Phú Quốc với bãi biển cát trắng mịn, làn nước trong xanh và những khu resort sang trọng. Tour 5 ngày 4 đêm sẽ đưa bạn đến với thiên đường biển đảo, khám phá Vinpearl Safari, Vinwonders, câu cá, lặn ngắm san hô và thưởng thức hải sản tươi ngon.",
      itinerary: [
        {
          day: "Ngày 1: TP.HCM - Phú Quốc",
          activities: [
            "Đón khách tại sân bay Phú Quốc",
            "Nhận phòng tại resort 5 sao",
            "Tự do tắm biển và nghỉ ngơi",
            "Ăn tối tại nhà hàng địa phương",
          ],
        },
        {
          day: "Ngày 2: Khám phá Nam Đảo",
          activities: [
            "Tham quan nhà tù Phú Quốc",
            "Khám phá Bãi Sao - bãi biển đẹp nhất đảo",
            "Trải nghiệm câu cá, lặn ngắm san hô",
            "Thưởng thức hải sản tươi ngon",
          ],
        },
        {
          day: "Ngày 3: Vinpearl Safari & Vinwonders",
          activities: [
            "Tham quan Vinpearl Safari - vườn thú bán hoang dã",
            "Vui chơi tại công viên Vinwonders",
            "Xem show diễn Telematch và các trò chơi cảm giác mạnh",
            "Ăn tối tại resort",
          ],
        },
        {
          day: "Ngày 4: Khám phá Bắc Đảo",
          activities: [
            "Tham quan Làng chài Hàm Ninh",
            "Khám phá Suối Tranh",
            "Tham quan cơ sở sản xuất nước mắm",
            "Mua sắm đặc sản tại chợ đêm Phú Quốc",
          ],
        },
        {
          day: "Ngày 5: Phú Quốc - TP.HCM",
          activities: [
            "Ăn sáng tại resort",
            "Tự do tham quan, mua sắm",
            "Trả phòng và di chuyển ra sân bay",
            "Kết thúc chương trình",
          ],
        },
      ],
      reviews: [
        {
          name: "Nguyễn Thị Minh Tâm",
          avatar:
            "https://readdy.ai/api/search-image?query=professional%20headshot%20of%20Vietnamese%20woman%20in%20her%2030s%2C%20smiling%2C%20business%20casual%20attire%2C%20neutral%20background%2C%20high%20quality%20portrait&width=100&height=100&seq=test1&orientation=squarish",
          rating: 5,
          date: "20/06/2025",
          comment:
            "Chuyến du lịch Phú Quốc vừa qua thật sự tuyệt vời. Dịch vụ chuyên nghiệp, hướng dẫn viên nhiệt tình và am hiểu. Khách sạn 5 sao với view biển tuyệt đẹp. Chắc chắn sẽ quay lại!",
        },
        {
          name: "Lê Văn Hoàng",
          avatar:
            "https://readdy.ai/api/search-image?query=professional%20headshot%20of%20Vietnamese%20man%20in%20his%2040s%20with%20glasses%2C%20smiling%2C%20business%20casual%20attire%2C%20neutral%20background%2C%20high%20quality%20portrait&width=100&height=100&seq=test7&orientation=squarish",
          rating: 4,
          date: "15/06/2025",
          comment:
            "Tour được tổ chức rất tốt, lịch trình hợp lý không quá gấp rút. Resort đẹp, view biển tuyệt vời. Tuy nhiên, thời gian tắm biển hơi ít, nên bố trí thêm thời gian tự do cho khách.",
        },
        {
          name: "Trần Thị Hồng Nhung",
          avatar:
            "https://readdy.ai/api/search-image?query=professional%20headshot%20of%20Vietnamese%20woman%20in%20her%2020s%2C%20long%20hair%2C%20smiling%2C%20casual%20attire%2C%20neutral%20background%2C%20high%20quality%20portrait&width=100&height=100&seq=test8&orientation=squarish",
          rating: 5,
          date: "10/06/2025",
          comment:
            "Đây là lần đầu tiên tôi đến Phú Quốc và thật sự ấn tượng. Bãi Sao quá đẹp, cát trắng mịn, nước biển trong xanh. Hướng dẫn viên rất vui tính và tận tình. Đồ ăn ngon, đặc biệt là hải sản tươi sống.",
        },
      ],
    },
    2: {
      name: "Du Thuyền Vịnh Hạ Long",
      location: "Hạ Long, Quảng Ninh",
      oldPrice: "12.000.000đ",
      price: "9.000.000đ",
      adultOldPrice: "12.000.000đ",
      adultPrice: "9.000.000đ",
      childOldPrice: "9.000.000đ",
      childPrice: "6.750.000đ",
      infantOldPrice: "4.800.000đ",
      infantPrice: "3.600.000đ",
      duration: "3 ngày 2 đêm",
      image:
        "https://readdy.ai/api/search-image?query=Ha%20Long%20Bay%20Vietnam%20with%20emerald%20waters%20and%20limestone%20karsts%2C%20luxury%20cruise%20ship%2C%20sunset%20golden%20hour%2C%20professional%20travel%20photography%2C%20dramatic%20sky%2C%20no%20people&width=1200&height=600&seq=tour2modal&orientation=landscape",
      description:
        "Trải nghiệm 3 ngày 2 đêm trên du thuyền 5 sao khám phá vẻ đẹp hùng vĩ của vịnh Hạ Long - kỳ quan thiên nhiên thế giới. Ngắm bình minh và hoàng hôn trên vịnh, khám phá các hang động kỳ thú, chèo thuyền kayak và thưởng thức ẩm thực hải sản tươi ngon trên du thuyền.",
      itinerary: [
        {
          day: "Ngày 1: Hà Nội - Hạ Long",
          activities: [
            "Đón khách tại Hà Nội, di chuyển đến Hạ Long",
            "Làm thủ tục lên du thuyền 5 sao",
            "Ăn trưa trên du thuyền",
            "Khám phá hang Sửng Sốt",
            "Chèo thuyền kayak tại vịnh Tùng Sau",
            "Lớp học nấu ăn trên du thuyền",
            "Ăn tối và nghỉ đêm trên du thuyền",
          ],
        },
        {
          day: "Ngày 2: Vịnh Hạ Long - Vịnh Lan Hạ",
          activities: [
            "Ngắm bình minh và tập Tai Chi trên boong tàu",
            "Ăn sáng trên du thuyền",
            "Thăm làng chài Cửa Vạn",
            "Tham quan đảo Ti Tốp, tắm biển hoặc leo núi ngắm cảnh",
            "Ăn trưa trên du thuyền",
            "Khám phá hang Luồn bằng thuyền tre",
            "Ăn tối và tham gia câu mực đêm",
            "Nghỉ đêm trên du thuyền",
          ],
        },
        {
          day: "Ngày 3: Hạ Long - Hà Nội",
          activities: [
            "Ngắm bình minh trên vịnh",
            "Ăn sáng trên du thuyền",
            "Tham quan hang Sói",
            "Trả phòng và ăn trưa trên du thuyền",
            "Về đến Hà Nội, kết thúc chương trình",
          ],
        },
      ],
      reviews: [
        {
          name: "Trần Văn Hùng",
          avatar:
            "https://readdy.ai/api/search-image?query=professional%20headshot%20of%20Vietnamese%20man%20in%20his%2040s%2C%20smiling%2C%20business%20casual%20attire%2C%20neutral%20background%2C%20high%20quality%20portrait&width=100&height=100&seq=test2&orientation=squarish",
          rating: 5,
          date: "25/05/2025",
          comment:
            "Du thuyền Hạ Long là trải nghiệm không thể quên. Phòng trên du thuyền sang trọng, ẩm thực đỉnh cao và các hoạt động thú vị. Ngắm bình minh trên vịnh Hạ Long là khoảnh khắc tuyệt vời nhất!",
        },
        {
          name: "Phạm Thị Thanh Hà",
          avatar:
            "https://readdy.ai/api/search-image?query=professional%20headshot%20of%20Vietnamese%20woman%20in%20her%2030s%20with%20short%20hair%2C%20smiling%2C%20elegant%20attire%2C%20neutral%20background%2C%20high%20quality%20portrait&width=100&height=100&seq=test9&orientation=squarish",
          rating: 4,
          date: "20/05/2025",
          comment:
            "Cảnh đẹp tuyệt vời, du thuyền 5 sao rất sang trọng và sạch sẽ. Nhân viên phục vụ chuyên nghiệp. Tuy nhiên, thời gian tham quan các hang động hơi ngắn, mong rằng có thể kéo dài thêm.",
        },
        {
          name: "Nguyễn Đức Minh",
          avatar:
            "https://readdy.ai/api/search-image?query=professional%20headshot%20of%20Vietnamese%20man%20in%20his%2030s%2C%20short%20hair%2C%20smiling%2C%20casual%20smart%20attire%2C%20neutral%20background%2C%20high%20quality%20portrait&width=100&height=100&seq=test10&orientation=squarish",
          rating: 5,
          date: "15/05/2025",
          comment:
            "Chuyến đi tuyệt vời! Du thuyền 5 sao với dịch vụ hoàn hảo. Đồ ăn ngon, đặc biệt là hải sản. Các hoạt động như chèo thuyền kayak, tham quan hang động rất thú vị. Sẽ giới thiệu cho bạn bè và người thân.",
        },
      ],
    },
    3: {
      name: "Khám Phá Phố Cổ Hội An",
      location: "Hội An, Quảng Nam",
      oldPrice: "7.200.000đ",
      price: "5.900.000đ",
      adultOldPrice: "7.200.000đ",
      adultPrice: "5.900.000đ",
      childOldPrice: "5.400.000đ",
      childPrice: "4.400.000đ",
      infantOldPrice: "2.900.000đ",
      infantPrice: "2.350.000đ",
      duration: "4 ngày 3 đêm",
      image:
        "https://readdy.ai/api/search-image?query=ancient%20town%20of%20Hoi%20An%20Vietnam%20at%20night%20with%20colorful%20lanterns%2C%20traditional%20yellow%20buildings%2C%20river%20view%2C%20professional%20travel%20photography%2C%20romantic%20atmosphere%2C%20no%20people&width=1200&height=600&seq=tour3modal&orientation=landscape",
      description:
        "Khám phá vẻ đẹp cổ kính của phố cổ Hội An - di sản văn hóa thế giới với kiến trúc độc đáo và những con phố đèn lồng rực rỡ. Tour 4 ngày 3 đêm đưa bạn đến với phố cổ Hội An, làng gốm Thanh Hà, làng rau Trà Quế và bãi biển An Bàng xinh đẹp.",
      itinerary: [
        {
          day: "Ngày 1: Đà Nẵng - Hội An",
          activities: [
            "Đón khách tại sân bay Đà Nẵng",
            "Di chuyển về Hội An, nhận phòng khách sạn",
            "Ăn trưa tại nhà hàng địa phương",
            "Tham quan bảo tàng Văn hóa Sa Huỳnh",
            "Tự do khám phá phố cổ Hội An",
            "Ăn tối và nghỉ đêm tại Hội An",
          ],
        },
        {
          day: "Ngày 2: Làng nghề truyền thống",
          activities: [
            "Ăn sáng tại khách sạn",
            "Tham quan làng gốm Thanh Hà",
            "Trải nghiệm làm gốm truyền thống",
            "Ăn trưa tại làng rau Trà Quế",
            "Học nấu ăn món ăn Hội An",
            "Tham quan làng mộc Kim Bồng",
            "Ăn tối và xem show diễn Ký ức Hội An",
            "Nghỉ đêm tại Hội An",
          ],
        },
        {
          day: "Ngày 3: Biển An Bàng - Phố cổ Hội An",
          activities: [
            "Ăn sáng tại khách sạn",
            "Tham quan và tắm biển tại bãi biển An Bàng",
            "Ăn trưa hải sản tại nhà hàng ven biển",
            "Tham quan chùa Cầu, nhà cổ Phùng Hưng",
            "Trải nghiệm thả đèn hoa đăng trên sông Hoài",
            "Ăn tối và tự do khám phá phố cổ về đêm",
            "Nghỉ đêm tại Hội An",
          ],
        },
        {
          day: "Ngày 4: Hội An - Đà Nẵng",
          activities: [
            "Ăn sáng tại khách sạn",
            "Tự do mua sắm tại phố cổ Hội An",
            "Trả phòng và di chuyển về Đà Nẵng",
            "Ăn trưa tại Đà Nẵng",
            "Tiễn khách ra sân bay, kết thúc chương trình",
          ],
        },
      ],
      reviews: [
        {
          name: "Lê Thị Hương",
          avatar:
            "https://readdy.ai/api/search-image?query=professional%20headshot%20of%20Vietnamese%20woman%20in%20her%2020s%2C%20smiling%2C%20casual%20attire%2C%20neutral%20background%2C%20high%20quality%20portrait&width=100&height=100&seq=test3&orientation=squarish",
          rating: 5,
          date: "15/04/2025",
          comment:
            "Hội An thật sự là một điểm đến tuyệt vời! Tour được sắp xếp hợp lý, có thời gian tự do khám phá phố cổ. Hướng dẫn viên rất am hiểu lịch sử và văn hóa địa phương. Đáng đồng tiền bát gạo!",
        },
        {
          name: "Vũ Hoàng Nam",
          avatar:
            "https://readdy.ai/api/search-image?query=professional%20headshot%20of%20Vietnamese%20man%20in%20his%2020s%2C%20stylish%20haircut%2C%20smiling%2C%20casual%20attire%2C%20neutral%20background%2C%20high%20quality%20portrait&width=100&height=100&seq=test11&orientation=squarish",
          rating: 5,
          date: "10/04/2025",
          comment:
            "Phố cổ Hội An về đêm thật lung linh với những chiếc đèn lồng đầy màu sắc. Trải nghiệm thả đèn hoa đăng trên sông Hoài rất ý nghĩa. Khách sạn tốt, ẩm thực ngon và đa dạng.",
        },
        {
          name: "Đặng Thị Minh Châu",
          avatar:
            "https://readdy.ai/api/search-image?query=professional%20headshot%20of%20Vietnamese%20woman%20in%20her%2030s%2C%20elegant%2C%20smiling%2C%20business%20attire%2C%20neutral%20background%2C%20high%20quality%20portrait&width=100&height=100&seq=test12&orientation=squarish",
          rating: 4,
          date: "05/04/2025",
          comment:
            "Tour rất tuyệt, được trải nghiệm làm gốm tại làng Thanh Hà và học nấu ăn món Hội An. Tuy nhiên, thời gian tại biển An Bàng hơi ngắn. Nhìn chung là rất hài lòng với chuyến đi này.",
        },
      ],
    },
    4: {
      name: "Sapa - Thung Lũng Mây",
      location: "Sapa, Lào Cai",
      oldPrice: "",
      price: "7.500.000đ",
      adultOldPrice: "7.500.000đ",
      adultPrice: "7.500.000đ",
      childOldPrice: "5.600.000đ",
      childPrice: "5.600.000đ",
      infantOldPrice: "3.000.000đ",
      infantPrice: "3.000.000đ",
      duration: "4 ngày 3 đêm",
      image:
        "https://readdy.ai/api/search-image?query=terraced%20rice%20fields%20in%20Sapa%20Vietnam%2C%20mountains%20in%20background%2C%20morning%20mist%2C%20green%20lush%20landscape%2C%20ethnic%20minority%20villages%2C%20professional%20travel%20photography%2C%20no%20people&width=1200&height=600&seq=tour4modal&orientation=landscape",
      description:
        "Khám phá vẻ đẹp hùng vĩ của Sapa với những thung lũng mây mù, ruộng bậc thang tuyệt đẹp và văn hóa đặc sắc của các dân tộc thiểu số. Tour 4 ngày 3 đêm đưa bạn chinh phục đỉnh Fansipan, tham quan bản Cát Cát, Tả Van và trải nghiệm homestay cùng người dân tộc.",
      itinerary: [
        {
          day: "Ngày 1: Hà Nội - Sapa",
          activities: [
            "Đón khách tại Hà Nội, di chuyển đến Sapa",
            "Ăn trưa tại nhà hàng địa phương",
            "Tham quan bản Cát Cát của người H'Mông",
            "Tìm hiểu văn hóa, phong tục của người dân tộc",
            "Ăn tối và nghỉ đêm tại khách sạn ở Sapa",
          ],
        },
        {
          day: "Ngày 2: Chinh phục đỉnh Fansipan",
          activities: [
            "Ăn sáng tại khách sạn",
            "Di chuyển đến ga cáp treo Fansipan",
            "Chinh phục đỉnh Fansipan - Nóc nhà Đông Dương",
            "Tham quan quần thể chùa trên đỉnh",
            "Ăn trưa tại nhà hàng",
            "Tự do khám phá thị trấn Sapa",
            "Ăn tối và nghỉ đêm tại khách sạn",
          ],
        },
        {
          day: "Ngày 3: Trekking Tả Van - Lao Chải",
          activities: [
            "Ăn sáng tại khách sạn",
            "Trekking qua những thung lũng, ruộng bậc thang",
            "Thăm bản Lao Chải của người H'Mông",
            "Ăn trưa picnic giữa thiên nhiên",
            "Tiếp tục trekking đến bản Tả Van của người Dao",
            "Trải nghiệm homestay với người dân tộc",
            "Tham gia nấu ăn và ăn tối cùng gia đình người dân tộc",
            "Nghỉ đêm tại homestay",
          ],
        },
        {
          day: "Ngày 4: Sapa - Hà Nội",
          activities: [
            "Dậy sớm ngắm bình minh tại Tả Van",
            "Ăn sáng tại homestay",
            "Tham quan chợ Sapa (nếu trùng ngày chợ phiên)",
            "Ăn trưa tại nhà hàng",
            "Di chuyển về Hà Nội",
            "Kết thúc chương trình",
          ],
        },
      ],
      reviews: [
        {
          name: "Phạm Minh Đức",
          avatar:
            "https://readdy.ai/api/search-image?query=professional%20headshot%20of%20Vietnamese%20man%20in%20his%2030s%2C%20smiling%2C%20casual%20attire%2C%20neutral%20background%2C%20high%20quality%20portrait&width=100&height=100&seq=test4&orientation=squarish",
          rating: 4,
          date: "20/03/2025",
          comment:
            "Sapa quá đẹp, đặc biệt là vào mùa lúa chín. Homestay ở bản người dân tộc là trải nghiệm khó quên. Tuy nhiên, đường đi hơi xa và mệt, nhưng đáng để trải nghiệm một lần trong đời.",
        },
        {
          name: "Ngô Thị Lan",
          avatar:
            "https://readdy.ai/api/search-image?query=professional%20headshot%20of%20Vietnamese%20woman%20in%20her%2040s%2C%20elegant%2C%20smiling%2C%20business%20casual%20attire%2C%20neutral%20background%2C%20high%20quality%20portrait&width=100&height=100&seq=test13&orientation=squarish",
          rating: 5,
          date: "15/03/2025",
          comment:
            "Chinh phục đỉnh Fansipan là trải nghiệm tuyệt vời! Cảnh ruộng bậc thang và sương mù buổi sáng tạo nên khung cảnh như tiên cảnh. Homestay ấm cúng và thân thiện. Rất hài lòng với chuyến đi này.",
        },
        {
          name: "Trần Quốc Bảo",
          avatar:
            "https://readdy.ai/api/search-image?query=professional%20headshot%20of%20Vietnamese%20man%20in%20his%2050s%2C%20distinguished%2C%20smiling%2C%20formal%20attire%2C%20neutral%20background%2C%20high%20quality%20portrait&width=100&height=100&seq=test14&orientation=squarish",
          rating: 4,
          date: "10/03/2025",
          comment:
            "Sapa có cảnh đẹp ngoạn mục, đặc biệt là ruộng bậc thang. Trekking hơi mệt nhưng rất đáng. Thời tiết hơi lạnh nên cần chuẩn bị quần áo ấm. Hướng dẫn viên rất nhiệt tình và am hiểu văn hóa địa phương.",
        },
      ],
    },
    5: {
      name: "Thiên Đường Biển Nha Trang",
      location: "Nha Trang, Khánh Hòa",
      oldPrice: "8.900.000đ",
      price: "7.200.000đ",
      adultOldPrice: "8.900.000đ",
      adultPrice: "7.200.000đ",
      childOldPrice: "6.700.000đ",
      childPrice: "5.400.000đ",
      infantOldPrice: "3.600.000đ",
      infantPrice: "2.900.000đ",
      duration: "4 ngày 3 đêm",
      image:
        "https://readdy.ai/api/search-image?query=Nha%20Trang%20beach%20Vietnam%20with%20white%20sand%2C%20blue%20ocean%2C%20luxury%20resort%2C%20palm%20trees%2C%20beach%20umbrellas%2C%20professional%20travel%20photography%2C%20sunny%20day%2C%20no%20people&width=1200&height=600&seq=tour5modal&orientation=landscape",
      description:
        "Trải nghiệm kỳ nghỉ tuyệt vời tại thiên đường biển Nha Trang với bãi biển cát trắng mịn, làn nước trong xanh và những hoạt động thể thao biển hấp dẫn. Tour 4 ngày 3 đêm đưa bạn tham quan Vinpearl Land, 4 đảo, tắm bùn khoáng và thưởng thức ẩm thực hải sản tươi ngon.",
      itinerary: [
        {
          day: "Ngày 1: TP.HCM - Nha Trang",
          activities: [
            "Đón khách tại sân bay Cam Ranh",
            "Di chuyển về khách sạn ở Nha Trang",
            "Ăn trưa tại nhà hàng địa phương",
            "Tự do tắm biển Nha Trang",
            "Ăn tối hải sản",
            "Tự do khám phá phố biển về đêm",
            "Nghỉ đêm tại khách sạn ở Nha Trang",
          ],
        },
        {
          day: "Ngày 2: Tour 4 đảo",
          activities: [
            "Ăn sáng tại khách sạn",
            "Tham gia tour 4 đảo:",
            "Hòn Mun: Lặn ngắm san hô",
            "Hòn Một: Tham gia các trò chơi trên biển",
            "Hòn Tằm: Ăn trưa và nghỉ ngơi",
            "Làng Chài: Tham quan cuộc sống ngư dân",
            "Trở về đất liền",
            "Ăn tối và nghỉ đêm tại khách sạn",
          ],
        },
        {
          day: "Ngày 3: Vinpearl Land - Tắm bùn",
          activities: [
            "Ăn sáng tại khách sạn",
            "Tham quan và vui chơi tại Vinpearl Land",
            "Trải nghiệm cáp treo vượt biển dài nhất Việt Nam",
            "Ăn trưa tại Vinpearl",
            "Chiều: Tắm bùn khoáng tại I-resort",
            "Ăn tối tại nhà hàng địa phương",
            "Nghỉ đêm tại khách sạn",
          ],
        },
        {
          day: "Ngày 4: Nha Trang - TP.HCM",
          activities: [
            "Ăn sáng tại khách sạn",
            "Tham quan chùa Long Sơn, Tháp Bà Ponagar",
            "Mua sắm đặc sản tại chợ Đầm",
            "Ăn trưa tại nhà hàng",
            "Trả phòng và di chuyển ra sân bay",
            "Kết thúc chương trình",
          ],
        },
      ],
      reviews: [
        {
          name: "Vũ Thị Lan Anh",
          avatar:
            "https://readdy.ai/api/search-image?query=professional%20headshot%20of%20Vietnamese%20woman%20in%20her%2050s%2C%20smiling%2C%20elegant%20attire%2C%20neutral%20background%2C%20high%20quality%20portrait&width=100&height=100&seq=test5&orientation=squarish",
          rating: 5,
          date: "25/02/2025",
          comment:
            "Chuyến đi Nha Trang rất tuyệt vời. Resort 5 sao với bãi biển riêng, dịch vụ spa thư giãn và các hoạt động lặn biển hấp dẫn. Nhân viên phục vụ chu đáo, nhiệt tình.",
        },
        {
          name: "Hoàng Minh Tuấn",
          avatar:
            "https://readdy.ai/api/search-image?query=professional%20headshot%20of%20Vietnamese%20man%20in%20his%2030s%2C%20athletic%20build%2C%20smiling%2C%20casual%20attire%2C%20neutral%20background%2C%20high%20quality%20portrait&width=100&height=100&seq=test15&orientation=squarish",
          rating: 4,
          date: "20/02/2025",
          comment:
            "Biển Nha Trang rất đẹp, nước trong xanh. Tour 4 đảo thú vị, đặc biệt là lặn ngắm san hô tại Hòn Mun. Vinpearl Land có nhiều trò chơi hấp dẫn. Tuy nhiên, thời gian ở mỗi đảo hơi ngắn.",
        },
        {
          name: "Nguyễn Thị Hồng Nhung",
          avatar:
            "https://readdy.ai/api/search-image?query=professional%20headshot%20of%20Vietnamese%20woman%20in%20her%2020s%2C%20fashionable%2C%20smiling%2C%20stylish%20attire%2C%20neutral%20background%2C%20high%20quality%20portrait&width=100&height=100&seq=test16&orientation=squarish",
          rating: 5,
          date: "15/02/2025",
          comment:
            "Tắm bùn khoáng là trải nghiệm thú vị và thư giãn. Hải sản tươi ngon, đặc biệt là tôm hùm và cua ghẹ. Khách sạn view biển tuyệt đẹp. Hướng dẫn viên vui tính và nhiệt tình. Sẽ quay lại vào dịp khác!",
        },
      ],
    },
    6: {
      name: "Khám Phá Miền Tây Sông Nước",
      location: "Cần Thơ, Tiền Giang",
      oldPrice: "5.500.000đ",
      price: "4.400.000đ",
      adultOldPrice: "5.500.000đ",
      adultPrice: "4.400.000đ",
      childOldPrice: "4.100.000đ",
      childPrice: "3.300.000đ",
      infantOldPrice: "2.200.000đ",
      infantPrice: "1.750.000đ",
      duration: "3 ngày 2 đêm",
      image:
        "https://readdy.ai/api/search-image?query=Mekong%20Delta%20Vietnam%20with%20traditional%20boats%2C%20floating%20market%2C%20lush%20green%20vegetation%2C%20river%20life%2C%20fruit%20gardens%2C%20professional%20travel%20photography%2C%20no%20people&width=1200&height=600&seq=tour6modal&orientation=landscape",
      description:
        "Khám phá vẻ đẹp miền Tây sông nước với chợ nổi Cái Răng, vườn trái cây, làng nghề truyền thống và văn hóa đặc sắc của người dân Nam Bộ. Tour 3 ngày 2 đêm đưa bạn đến với Cần Thơ, Tiền Giang, trải nghiệm đi xuồng trong rừng dừa nước và thưởng thức ẩm thực đặc sản miền Tây.",
      itinerary: [
        {
          day: "Ngày 1: TP.HCM - Mỹ Tho - Cần Thơ",
          activities: [
            "Khởi hành từ TP.HCM đi Mỹ Tho",
            "Đi thuyền trên sông Tiền tham quan cù lao",
            "Thưởng thức trái cây theo mùa",
            "Đi xuồng trong rạch dừa nước",
            "Ăn trưa tại nhà hàng địa phương",
            "Di chuyển đến Cần Thơ",
            "Tham quan chợ đêm Ninh Kiều",
            "Ăn tối và nghỉ đêm tại Cần Thơ",
          ],
        },
        {
          day: "Ngày 2: Chợ nổi Cái Răng - Làng nghề",
          activities: [
            "Dậy sớm đi thuyền tham quan chợ nổi Cái Răng",
            "Ăn sáng trên thuyền",
            "Tham quan làng nghề bánh tráng",
            "Tham quan vườn trái cây",
            "Ăn trưa tại nhà hàng",
            "Tham quan nhà cổ Bình Thủy",
            "Trải nghiệm homestay miền Tây",
            "Ăn tối và nghỉ đêm tại homestay",
          ],
        },
        {
          day: "Ngày 3: Cần Thơ - TP.HCM",
          activities: [
            "Ăn sáng tại homestay",
            "Tham quan khu du lịch Trà Sư",
            "Đi xuồng ba lá trong rừng tràm",
            "Ăn trưa tại nhà hàng địa phương",
            "Di chuyển về TP.HCM",
            "Kết thúc chương trình",
          ],
        },
      ],
      reviews: [
        {
          name: "Nguyễn Văn Thành",
          avatar:
            "https://readdy.ai/api/search-image?query=professional%20headshot%20of%20Vietnamese%20man%20in%20his%2060s%2C%20smiling%2C%20casual%20attire%2C%20neutral%20background%2C%20high%20quality%20portrait&width=100&height=100&seq=test6&orientation=squarish",
          rating: 5,
          date: "15/01/2025",
          comment:
            "Tour miền Tây thật tuyệt vời, được trải nghiệm cuộc sống sông nước, chợ nổi Cái Răng và thưởng thức ẩm thực đặc sắc. Homestay ven sông rất thú vị và gần gũi với thiên nhiên.",
        },
        {
          name: "Lê Thị Ngọc Mai",
          avatar:
            "https://readdy.ai/api/search-image?query=professional%20headshot%20of%20Vietnamese%20woman%20in%20her%2040s%2C%20warm%20smile%2C%20casual%20elegant%20attire%2C%20neutral%20background%2C%20high%20quality%20portrait&width=100&height=100&seq=test17&orientation=squarish",
          rating: 4,
          date: "10/01/2025",
          comment:
            "Chợ nổi Cái Răng rất nhộn nhịp vào buổi sáng sớm, đi xuồng ba lá trong rừng dừa nước là trải nghiệm thú vị. Ẩm thực miền Tây đa dạng và ngon. Tuy nhiên, thời tiết hơi nóng.",
        },
        {
          name: "Trần Đình Quang",
          avatar:
            "https://readdy.ai/api/search-image?query=professional%20headshot%20of%20Vietnamese%20man%20in%20his%2050s%2C%20friendly%20smile%2C%20casual%20smart%20attire%2C%20neutral%20background%2C%20high%20quality%20portrait&width=100&height=100&seq=test18&orientation=squarish",
          rating: 5,
          date: "05/01/2025",
          comment:
            "Người dân miền Tây rất thân thiện và mến khách. Được trải nghiệm cuộc sống sông nước, đi thuyền tham quan vườn trái cây, thưởng thức đặc sản. Hướng dẫn viên am hiểu văn hóa địa phương. Rất hài lòng!",
        },
      ],
    },
  };
  const tourDetailModal = document.getElementById("tourDetailModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const viewTourBtns = document.querySelectorAll(".view-tour-btn");
  // Open modal when clicking on "View Details" button
  viewTourBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const tourId = this.getAttribute("data-tour-id");
      const tour = tourData[tourId];
      if (tour) {
        // Fill modal with tour data
        document.getElementById("modalTourName").textContent = tour.name;
        document.getElementById("modalTourLocation").textContent =
          tour.location;
        document.getElementById("modalOldPrice").textContent = tour.oldPrice;
        document.getElementById("modalPrice").textContent = tour.price;
        // Set gallery images
        document.getElementById("modalMainImage").src = tour.image;
        document.getElementById("modalImage2").src = tour.image.replace(
          "modal&orientation",
          "modal2&orientation"
        );
        document.getElementById("modalImage3").src = tour.image.replace(
          "modal&orientation",
          "modal3&orientation"
        );
        document.getElementById("modalImage4").src = tour.image.replace(
          "modal&orientation",
          "modal4&orientation"
        );
        // Gallery functionality
        const galleryWrapper = document.querySelector(".tour-gallery-wrapper");
        const galleryDots = document.querySelectorAll(".gallery-dot");
        let currentGallerySlide = 0;
        function updateGallery(index) {
          currentGallerySlide = index;
          galleryWrapper.style.transform = `translateX(-${index * 100}%)`;
          galleryDots.forEach((dot, i) => {
            dot.style.opacity = i === index ? "1" : "0.5";
          });
        }
        galleryDots.forEach((dot, index) => {
          dot.addEventListener("click", () => updateGallery(index));
        });
        document.getElementById("modalDescription").textContent =
          tour.description;
        document.getElementById("modalDuration").textContent = tour.duration;
        document.getElementById("modalAdultOldPrice").textContent =
          tour.adultOldPrice;
        document.getElementById("modalAdultPrice").textContent =
          tour.adultPrice;
        document.getElementById("modalChildOldPrice").textContent =
          tour.childOldPrice;
        document.getElementById("modalChildPrice").textContent =
          tour.childPrice;
        document.getElementById("modalInfantOldPrice").textContent =
          tour.infantOldPrice;
        document.getElementById("modalInfantPrice").textContent =
          tour.infantPrice;
        document.getElementById("modalBottomPrice").textContent = tour.price;
        // Fill itinerary
        const itineraryContainer = document.getElementById("modalItinerary");
        itineraryContainer.innerHTML = "";
        tour.itinerary.forEach((day, index) => {
          const dayElement = document.createElement("div");
          dayElement.classList.add("mb-6", "last:mb-0");
          const dayHeader = document.createElement("div");
          dayHeader.classList.add("flex", "items-center", "mb-3");
          const dayNumber = document.createElement("div");
          dayNumber.classList.add(
            "w-10",
            "h-10",
            "rounded-full",
            "bg-primary",
            "text-white",
            "flex",
            "items-center",
            "justify-center",
            "font-bold",
            "mr-3",
            "flex-shrink-0"
          );
          dayNumber.textContent = index + 1;
          const dayTitle = document.createElement("h4");
          dayTitle.classList.add("text-lg", "font-bold", "text-gray-900");
          dayTitle.textContent = day.day;
          dayHeader.appendChild(dayNumber);
          dayHeader.appendChild(dayTitle);
          const activitiesList = document.createElement("ul");
          activitiesList.classList.add("space-y-2", "pl-14");
          day.activities.forEach((activity) => {
            const activityItem = document.createElement("li");
            activityItem.classList.add("flex", "items-start");
            const bullet = document.createElement("span");
            bullet.classList.add(
              "w-1.5",
              "h-1.5",
              "rounded-full",
              "bg-primary",
              "mt-2",
              "mr-2",
              "flex-shrink-0"
            );
            const activityText = document.createElement("span");
            activityText.classList.add("text-gray-600");
            activityText.textContent = activity;
            activityItem.appendChild(bullet);
            activityItem.appendChild(activityText);
            activitiesList.appendChild(activityItem);
          });
          dayElement.appendChild(dayHeader);
          dayElement.appendChild(activitiesList);
          itineraryContainer.appendChild(dayElement);
        });
        // Fill reviews
        const reviewsContainer = document.getElementById("modalReviews");
        reviewsContainer.innerHTML = "";
        tour.reviews.forEach((review) => {
          const reviewElement = document.createElement("div");
          reviewElement.classList.add("bg-gray-50", "p-4", "rounded-lg");
          const reviewHeader = document.createElement("div");
          reviewHeader.classList.add("flex", "items-center", "mb-3");
          const avatarContainer = document.createElement("div");
          avatarContainer.classList.add(
            "w-10",
            "h-10",
            "rounded-full",
            "overflow-hidden",
            "mr-3"
          );
          const avatar = document.createElement("img");
          avatar.src = review.avatar;
          avatar.alt = review.name;
          avatar.classList.add("w-full", "h-full", "object-cover");
          avatarContainer.appendChild(avatar);
          const reviewInfo = document.createElement("div");
          const reviewerName = document.createElement("h5");
          reviewerName.classList.add("font-medium", "text-gray-900");
          reviewerName.textContent = review.name;
          const reviewMeta = document.createElement("div");
          reviewMeta.classList.add(
            "flex",
            "items-center",
            "text-sm",
            "text-gray-500"
          );
          const starsContainer = document.createElement("div");
          starsContainer.classList.add("flex", "text-yellow-400", "mr-2");
          for (let i = 0; i < 5; i++) {
            const star = document.createElement("i");
            if (i < review.rating) {
              star.classList.add("ri-star-fill");
            } else if (
              i === Math.floor(review.rating) &&
              review.rating % 1 !== 0
            ) {
              star.classList.add("ri-star-half-fill");
            } else {
              star.classList.add("ri-star-line");
            }
            starsContainer.appendChild(star);
          }
          const reviewDate = document.createElement("span");
          reviewDate.textContent = review.date;
          reviewMeta.appendChild(starsContainer);
          reviewMeta.appendChild(reviewDate);
          reviewInfo.appendChild(reviewerName);
          reviewInfo.appendChild(reviewMeta);
          reviewHeader.appendChild(avatarContainer);
          reviewHeader.appendChild(reviewInfo);
          const reviewContent = document.createElement("p");
          reviewContent.classList.add("text-gray-600");
          reviewContent.textContent = review.comment;
          reviewElement.appendChild(reviewHeader);
          reviewElement.appendChild(reviewContent);
          reviewsContainer.appendChild(reviewElement);
        });
        // Show modal
        tourDetailModal.classList.remove("hidden");
        // Reset modal animation
        const modalContent = tourDetailModal.querySelector(".modal");
        modalContent.classList.remove("modal-enter-active");
        modalContent.classList.add("modal-enter");
        // Trigger animation
        setTimeout(() => {
          modalContent.classList.remove("modal-enter");
          modalContent.classList.add("modal-enter-active");
        }, 10);
      }
    });
  });
  // Close modal when clicking on close button
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", function () {
      const modalContent = tourDetailModal.querySelector(".modal");
      // Add exit animation
      modalContent.classList.remove("modal-enter-active");
      modalContent.classList.add("modal-exit-active");
      // Hide modal after animation completes
      setTimeout(() => {
        tourDetailModal.classList.add("hidden");
        modalContent.classList.remove("modal-exit-active");
      }, 300);
    });
  }
  // Close modal when clicking outside
  tourDetailModal.addEventListener("click", function (e) {
    if (e.target === tourDetailModal) {
      modalCloseBtn.click();
    }
  });
  // Tab switching in modal
  const tabBtns = document.querySelectorAll(".tour-tab-btn");
  const tabContents = document.querySelectorAll(".tab-content");
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const tabId = this.getAttribute("data-tab");
      // Update active tab button
      tabBtns.forEach((btn) => {
        btn.classList.remove("text-primary", "border-b-2", "border-primary");
        btn.classList.add("text-gray-500", "hover:text-gray-700");
      });
      this.classList.remove("text-gray-500", "hover:text-gray-700");
      this.classList.add("text-primary", "border-b-2", "border-primary");
      // Show active tab content
      tabContents.forEach((content) => {
        content.classList.remove("active");
      });
      document.getElementById(tabId).classList.add("active");
    });
  });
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
