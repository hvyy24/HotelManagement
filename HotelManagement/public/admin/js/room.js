tailwind.config = {
  theme: {
    extend: {
      colors: { primary: "#4c5eafff", secondary: "#E8F5E9" },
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

// JavaScript for Room Management
document.addEventListener("DOMContentLoaded", function () {
  // Modal xem/chỉnh sửa phòng
  const viewRoomModal = document.getElementById("viewRoomModal");
  const closeViewRoomModal = document.getElementById("closeViewRoomModal");
  const cancelViewRoomBtn = document.getElementById("cancelViewRoomBtn");
  const editRoomForm = document.getElementById("editRoomForm");
  const editRoomBtn = document.getElementById("editRoomBtn");
  const cancelEditRoom = document.getElementById("cancelEditRoom");
  const saveEditRoomBtn = document.getElementById("saveEditRoom");

  // Đóng modal khi bấm X hoặc Huỷ bỏ
  if (closeViewRoomModal) {
    closeViewRoomModal.addEventListener("click", function () {
      viewRoomModal.classList.add("hidden");
      if (editRoomForm) editRoomForm.classList.add("hidden");
    });
  }
  if (cancelViewRoomBtn) {
    cancelViewRoomBtn.addEventListener("click", function () {
      viewRoomModal.classList.add("hidden");
      if (editRoomForm) editRoomForm.classList.add("hidden");
    });
  }

  // Hiện form chỉnh sửa
  if (editRoomBtn && editRoomForm) {
    editRoomBtn.addEventListener("click", function () {
      editRoomForm.classList.remove("hidden");
    });
  }
  // Ẩn form chỉnh sửa
  if (cancelEditRoom && editRoomForm) {
    cancelEditRoom.addEventListener("click", function () {
      editRoomForm.classList.add("hidden");
    });
  }
  // Lưu chỉnh sửa (ẩn cả form và modal)
  if (saveEditRoomBtn && editRoomForm && viewRoomModal) {
    saveEditRoomBtn.addEventListener("click", function () {
      editRoomForm.classList.add("hidden");
      viewRoomModal.classList.add("hidden");
    });
  }
});
// ----- chinh sua phong
// xem chi tiết phòng
document.querySelectorAll(".view-room-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    const roomId = btn.getAttribute("data-room-id");
    const room = window.roomsData.find(
      (r) => r.roomNumber === roomId || r._id === roomId
    );
    if (!room) return;

    // Ảnh chính
    const mainImg = document.getElementById("roomMainImage");
    mainImg.src = room.images?.[0] || room.thumbnail || "";

    // Thumbnails
    const thumbWrap = document.getElementById("roomThumbnails");
    thumbWrap.innerHTML = "";
    (room.images || []).forEach((imgUrl) => {
      const img = document.createElement("img");
      img.src = imgUrl;
      img.className =
        "w-full h-20 object-cover rounded cursor-pointer room-thumbnail";
      img.alt = "Ảnh phòng";
      img.onclick = () => {
        mainImg.src = imgUrl;
      };
      thumbWrap.appendChild(img);
    });

    // Thông tin chi tiết
    document.getElementById("roomIdDisplay").innerText = room.roomNumber || "";
    document.getElementById("roomCodeDisplay").innerText =
      room.roomNumber || "";
    document.getElementById("roomNameDisplay").innerText = room.roomName || "";
    document.getElementById("roomTypeDisplay").innerText = room.roomType || "";
    document.getElementById("roomPriceDisplay").innerText = room.price
      ? `${room.price.toLocaleString()}$ / đêm`
      : "Không rõ";
    document.getElementById("roomCapacityDisplay").innerText =
      `${room.capacity} người lớn ` || "Không rõ";
    document.getElementById("roomAreaDisplay").innerText = room.area
      ? `${room.area} m²`
      : "Không rõ";
    document.getElementById("roomStatusDisplay").innerText =
      room.status || "Không rõ";
    document.getElementById("roomDescDisplay").innerText =
      room.description || "Không có mô tả";

    // Tiện nghi
    const amenityWrap = document.getElementById("roomAmenityTags");
    amenityWrap.innerHTML = "";
    (room.amenities || []).forEach((a) => {
      const tag = document.createElement("span");
      tag.className =
        "px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full";
      tag.innerText = a;
      amenityWrap.appendChild(tag);
    });

    // Hiện modal
    document.getElementById("viewRoomModal").classList.remove("hidden");
  });
});

// Gán room khi click "Xem phòng"
document.querySelectorAll("[button-view-room]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const room = JSON.parse(btn.dataset.room);
    window.selectedRoom = room;
    window.currentRoom = room;
  });
});

// Hiển thị form chỉnh sửa
document.getElementById("editRoomBtn").addEventListener("click", function () {
  const room = window.selectedRoom;

  document.querySelector("input[name='roomNumber']").value =
    room.roomNumber || "";
  document.querySelector("input[name='roomName']").value = room.roomName || "";
  document.querySelector("select[name='roomType']").value =
    room.roomType || "Standard";
  document.querySelector("input[name='price']").value = room.price || "";
  document.querySelector("select[name='status']").value =
    room.status || "available";
  document.querySelector("input[name='area']").value = room.area || "";
  document.querySelector("input[name='capacity']").value = room.capacity || "";
  document.querySelector("textarea[name='description']").value =
    room.description || "";

  document
    .querySelectorAll(".custom-checkbox")
    .forEach((el) => el.classList.remove("checked"));
  if (room.amenities && room.amenities.length > 0) {
    room.amenities.forEach((amenity) => {
      const checkbox = document.getElementById("edit-" + amenity.toLowerCase());
      if (checkbox) checkbox.classList.add("checked");
    });
  }

  document.getElementById("editRoomForm").classList.remove("hidden");
});

// gửi dữ liệu về server
document.getElementById("saveEditRoom").addEventListener("click", async () => {
  const form = document.getElementById("editRoomForm");
  const roomId = window.currentRoom._id;

  const data = {
    roomNumber: form.querySelector("input[name='roomNumber']").value,
    roomName: form.querySelector("input[name='roomName']").value,
    roomType: form.querySelector("select[name='roomType']").value,
    price: parseFloat(form.querySelector("input[name='price']").value),
    area: parseFloat(form.querySelector("input[name='area']").value),
    capacity: form.querySelector("input[name='capacity']").value,
    status: form.querySelector("select[name='status']").value,
    description: form.querySelector("textarea[name='description']").value,
    amenities: Array.from(
      form.querySelectorAll(".custom-checkbox.checked")
    ).map((el) => el.id.replace("edit-", "")),
  };

  const res = await fetch(`/admin/room/${roomId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await res.json();
  if (res.ok) {
    alert("Cập nhật thành công!");
    location.reload();
  } else {
    alert("Cập nhật thất bại: " + result.message);
  }
});
// -------
// javaScript for filter and search
const buttonStatus = document.querySelectorAll("[button-status]");
if (buttonStatus.length > 0) {
  let url = new URL(window.location.href);
  buttonStatus.forEach((button) => {
    button.addEventListener("click", () => {
      const status = button.getAttribute("button-status");
      console.log(status);
      if (status) {
        url.searchParams.set("status", status);
      } else {
        url.searchParams.delete("status");
      }
      console.log(url.href);
      window.location.href = url.href;
    });
  });
}
// search
const formSearch = document.querySelector("#form-search");
if (formSearch) {
  let url = new URL(window.location.href);
  formSearch.addEventListener("submit", (e) => {
    e.preventDefault();
    const keyword = e.target.elements.keyword.value;
    if (keyword) {
      url.searchParams.set("keyword", keyword);
    } else {
      url.searchParams.delete("keyword");
    }
    window.location.href = url.href;
  });
}
// change-status
const buttonChangeStatus = document.querySelectorAll("[button-change-status]");
if (buttonChangeStatus.length > 0) {
  const formChangeStatus = document.querySelector("#form-change-status");
  const path = formChangeStatus.getAttribute("data-path");

  buttonChangeStatus.forEach((button) => {
    button.addEventListener("click", () => {
      const statusCurrent = button.getAttribute("data-status");
      console.log(statusCurrent);
      const id = button.getAttribute("data-id");
      let statusChange = "";
      if (statusCurrent == "Available") {
        statusChange = "Booked";
      } else if (statusCurrent == "Booked") {
        statusChange = "Cleaning";
      } else if (statusCurrent == "Cleaning") {
        statusChange = "Under Maintenance";
      } else {
        statusChange = "Available";
      }
      const action = path + `${statusChange}/${id}?_method=PATCH`;
      console.log(action);
      formChangeStatus.action = action;
      formChangeStatus.submit();
    });
  });
}

// Checkbox multi
const checkboxMulti = document.querySelector("[checkbox-multi]");
if (checkboxMulti) {
  const inputCheckall = checkboxMulti.querySelector('input[name="checkall"]');
  const inputsId = checkboxMulti.querySelectorAll('input[name="id"]');

  // Check all
  inputCheckall.addEventListener("click", () => {
    inputsId.forEach((input) => {
      input.checked = inputCheckall.checked;
    });
    // Cập nhật input ids khi check all
    updateIdsInput();
  });

  // Check từng cái
  inputsId.forEach((input) => {
    input.addEventListener("click", () => {
      const countChecked = checkboxMulti.querySelectorAll(
        'input[name="id"]:checked'
      ).length;
      inputCheckall.checked = countChecked === inputsId.length;
      // Cập nhật input ids khi check từng cái
      updateIdsInput();
    });
  });

  // Hàm cập nhật input ids
  function updateIdsInput() {
    const inputIds = document.getElementById("ids");
    const checkedIds = Array.from(inputsId)
      .filter((i) => i.checked)
      .map((i) => i.value);
    inputIds.value = checkedIds.join(", ");
  }
}

// Form change multi
const formChangeMulti = document.querySelector("form[form-change-multi]");
if (formChangeMulti) {
  formChangeMulti.addEventListener("submit", function (e) {
    e.preventDefault();
    const type = document.getElementById("type").value;
    const idsRaw = document.getElementById("ids").value.trim();

    if (!idsRaw) return alert("Vui lòng nhập hoặc chọn phòng!");
    if (!type) return alert("Vui lòng chọn hành động!");

    const ids = idsRaw.split(/[\s,]+/).filter(Boolean);

    // Xác nhận khi xóa
    if (type === "deleteAll") {
      const isConfirm = confirm("Bạn có chắc muốn xóa các phòng đã chọn?");
      if (!isConfirm) return;
    }

    fetch("/admin/room/change-multi?_method=PATCH", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ids, type }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) location.reload();
        else alert(data.message || "Thao tác thất bại");
      });
  });
}

// Delete Room Modal
const deleteRoomBtns = document.querySelectorAll("[button-delete]");
const deleteRoomConfirmBtn = document.getElementById("deleteRoomConfirmBtn");
const deleteConfirmModal = document.getElementById("deleteConfirmModal");
const cancelDelete = document.getElementById("cancelDelete");
const confirmDelete = document.getElementById("confirmDelete");
const deleteRoomId = document.getElementById("deleteRoomId");
let currentDeleteId = null;

if (deleteRoomBtns.length > 0) {
  const formDeleteRoom = document.querySelector("#form-delete-room");
  const path = formDeleteRoom.getAttribute("data-path");
  deleteRoomBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const id = this.getAttribute("data-id");
      currentDeleteId = id;
      deleteRoomId.textContent = id;
      deleteConfirmModal.classList.remove("hidden");
    });
  });
}

deleteRoomConfirmBtn?.addEventListener("click", function () {
  currentDeleteId = this.getAttribute("data-id");
  deleteRoomId.textContent = currentDeleteId;
  viewRoomModal.classList.add("hidden");
  deleteConfirmModal.classList.remove("hidden");
});

cancelDelete.addEventListener("click", function () {
  deleteConfirmModal.classList.add("hidden");
  currentDeleteId = null;
});

document.querySelectorAll(".view-room-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    const roomId = this.getAttribute("data-id"); // _id của phòng
    // ... fill thông tin phòng vào modal ...
    document
      .getElementById("deleteRoomConfirmBtn")
      .setAttribute("data-id", roomId);
  });
});

// confirm delete modal
confirmDelete.addEventListener("click", function () {
  if (currentDeleteId) {
    const path = document
      .querySelector("#form-delete-room")
      .getAttribute("data-path");
    fetch(`${path}/${currentDeleteId}?_method=DELETE`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    })
      .then((res) => {
        if (res.ok) {
          document.getElementById("deleteConfirmModal").classList.add("hidden");
          document.getElementById("successModal").classList.remove("hidden");
          // Reload sau 3s hoặc khi đóng modal
          document.getElementById("closeSuccessModal").onclick = () =>
            location.reload();
          setTimeout(() => location.reload(), 5000); // 3 giây
        } else {
          throw new Error();
        }
      })
      .catch(() => {
        document.getElementById("deleteConfirmModal").classList.add("hidden");
        document.getElementById("errorModal").classList.remove("hidden");
        document.getElementById("closeErrorModal").onclick = () =>
          location.reload();
        setTimeout(() => location.reload(), 5000); // 3 giây
      });
  }
});
