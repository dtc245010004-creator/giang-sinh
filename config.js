/**
 * ============================================================================
 * FILE CẤU HÌNH NỘI DUNG WEBSITE GIÁNG SINH
 * ----------------------------------------------------------------------------
 * Bạn chỉ cần chỉnh sửa file này để thay tên, lời thư, ảnh kỷ niệm,
 * nhạc nền và lời nhắn mà không cần động vào code giao diện.
 *
 * Lưu ý khi sửa ảnh:
 * - Chép ảnh thật của hai bạn vào thư mục: assets/photos/
 * - Ví dụ: "assets/photos/hen-ho-dau-tien.jpg"
 * ============================================================================
 */

window.CHRISTMAS_CONFIG = {
  // 1. THÔNG TIN HAI NGƯỜI & TIÊU ĐỀ TRANG
  couple: {
    senderName: "Đức Hậu",          // Tên hoặc cách xưng hô của bạn (VD: "Minh", "Anh")
    recipientName: "Khánh Linh",        // Tên hoặc cách xưng hô của người nhận (VD: "Linh", "Em")
    pageTitle: "Giáng Sinh Dành Riêng Cho Em ✨",
    coupleTag: "Hậu ♥ Linh • Mùa Đông 2026"
  },

  // 2. NHẠC NỀN
  // Chép file .mp3 vào thư mục assets/music/ rồi điền đường dẫn vào đây.
  // Nếu để trống "" hoặc chưa có file, web sẽ tự phát giai điệu hộp nhạc Giáng sinh dịu nhẹ.
  music: {
    src: "",                    // Ví dụ: "assets/music/last-christmas.mp3"
    title: "Giai điệu Giáng sinh",
    volume: 0.45,               // Âm lượng từ 0.0 đến 1.0
    autoPlayOnFirstInteraction: true
  },

  // 3. MÀN MỞ ĐẦU (PHONG BÌ & BỨC THƯ GÕ CHỮ)
  intro: {
    badge: "Mùa Giáng Sinh An Lành",
    envelopeHint: "Chạm để mở bức thư Giáng sinh ✨",
    envelopeStamp: "Gửi Em",
    greeting: "Linh thương mến,",
    letterLines: [
      "Ngoài kia gió đông đã về, từng ánh đèn Giáng sinh lại sáng lên trên khắp phố phường.",
      "Giữa những ngày bận rộn nhất của năm, điều khiến anh thấy ấm áp nhất vẫn luôn là khoảnh khắc có em ở bên.",
      "Cảm ơn em vì đã đến, vì nụ cười dịu dàng, và vì đã biến những ngày bình thường thành kỷ niệm đáng nhớ.",
      "Hãy cùng anh đi lại một vòng những dấu mốc ngọt ngào của chúng mình nhé..."
    ],
    signature: "Thương em rất nhiều, Hậu ♥",
    continueButtonText: "Bước vào dòng thời gian của chúng mình ↓"
  },

  // 4. DÒNG THỜI GIAN TÌNH YÊU (PHẦN 2)
  timeline: {
    heading: "Dòng Thời Gian Tình Yêu",
    subheading: "Mỗi cột mốc là một ánh đèn nhỏ thắp sáng hành trình của hai đứa.",
    milestones: [
      {
        date: "02 / 10 / 2026",
        title: "Buổi hẹn đầu tiên ở rạp chiếu phim Pixel",
        description: "Bộ phim Trại buôn người,sự dũng cảm của diễn viên Steven Nguyễn đã truyền lại cho anh , anh đã lấy hết sự can đảm đó để ôm và nằm lấy tay em, ban đầu ngượng ngùng nhưng anh rất vui và hạnh phúc.",
        photo: "assets/photos/memory-1.svg",
        tilt: -2.5
      },
      {
        date: "02 / 10 / 2026",
        title: "Cái nắm tay đầu tiên cũng ở rạp chiếu phim Pixel",
        description: "Giữa phòng chiếu tối đèn ở Pixel, khoảnh khắc bàn tay anh khẽ tìm lấy tay em — hơi ấm nhỏ xíu mà tim đập rộn ràng suốt cả bộ phim.",
        photo: "assets/photos/memory-2.svg",
        tilt: 2.2
      },
      {
        date: "11-12 / 10 / 2026",
        title: "Chuyến đi xa đầu tiên cùng nhau ở Tam Đảo",
        description: "Chuyến đi lên Tam Đảo se lạnh trong làn sương mờ, tiếng hát suốt dọc đường đèo và những bức ảnh chụp vội nhưng nhớ mãi không quên.",
        photo: "assets/photos/memory-5.svg",
        tilt: -2.1
      },
      {
        date: "24 / 12 / 2026",
        title: "Mùa Giáng sinh năm nay bên em",
        description: "Không cần tuyết rơi thật ngoài trời, chỉ cần có em ở đây là Giáng sinh đã trọn vẹn rồi.",
        photo: "assets/photos/memory-6.svg",
        tilt: 1.8
      }
    ]
  },

  // 5. CÂY THÔNG KỶ NIỆM (PHẦN 3)
  // Tọa độ x, y tính theo phần trăm (%) trên khung cây thông (từ 0 đến 100).
  // Kiểu món đồ (type): "bauble" (quả châu), "heart" (trái tim), "candy" (kẹo gậy)
  // Màu sắc (color): "burgundy" (đỏ rượu), "gold" (vàng kim), "cream" (kem ngà)
  tree: {
    heading: "Cây Thông Kỷ Niệm",
    subheading: "Chạm vào từng món đồ trang trí trên cây để mở những lời nhắn bí mật nhé. Đừng quên ngôi sao trên đỉnh cây!",
    star: {
      title: "Ngôi Sao Trên Đỉnh Cây ✨",
      subtitle: "Điều ước Giáng sinh lớn nhất",
      photo: "assets/photos/star-special.svg",
      message: "Nếu được ước một điều dưới ngôi sao đêm Giáng sinh, anh chỉ ước những mùa đông sau này — dù bận rộn hay bình yên — người ngồi cạnh anh vẫn luôn là em."
    },
    ornaments: [
      {
        id: "orn-1",
        type: "heart",
        color: "burgundy",
        x: 49,
        y: 30,
        label: "Trái tim đỏ rượu",
        date: "Điều nhỏ bé #1",
        photo: "assets/photos/memory-1.svg",
        message: "Anh vẫn nhớ rõ ánh mắt của em hôm đầu tiên mình gặp nhau — dịu dàng đến mức làm anh quên mất mình định nói gì."
      },
      {
        id: "orn-2",
        type: "bauble",
        color: "gold",
        x: 38,
        y: 44,
        label: "Quả châu ánh kim",
        date: "Điều nhỏ bé #2",
        photo: "assets/photos/memory-2.svg",
        message: "Cảm ơn em lúc nào cũng kiên nhẫn lắng nghe những câu chuyện vụn vặt cuối ngày của anh."
      },
      {
        id: "orn-3",
        type: "candy",
        color: "burgundy",
        x: 61,
        y: 46,
        label: "Kẹo gậy ngọt ngào",
        date: "Điều nhỏ bé #3",
        photo: "assets/photos/memory-3.svg",
        message: "Mỗi khi em cười, cả ngày dài mệt mỏi của anh tự nhiên tan biến hết."
      },
      {
        id: "orn-4",
        type: "bauble",
        color: "cream",
        x: 31,
        y: 61,
        label: "Quả châu kem ngà",
        date: "Điều nhỏ bé #4",
        photo: "assets/photos/memory-4.svg",
        message: "Trời lạnh rồi, nhớ mặc ấm, uống nước ấm và đừng thức khuya quá nhé đồ ngốc đáng yêu."
      },
      {
        id: "orn-5",
        type: "heart",
        color: "gold",
        x: 52,
        y: 59,
        label: "Trái tim vàng kim",
        date: "Điều nhỏ bé #5",
        photo: "assets/photos/memory-5.svg",
        message: "Đi đâu cũng được, ăn gì cũng được, miễn là đi cùng em thì nơi nào cũng thành nơi đẹp nhất."
      },
      {
        id: "orn-6",
        type: "bauble",
        color: "burgundy",
        x: 69,
        y: 66,
        label: "Quả châu nhung đỏ",
        date: "Điều nhỏ bé #6",
        photo: "assets/photos/memory-6.svg",
        message: "Chúc em một mùa Giáng sinh thật an lành, ấm áp và lúc nào cũng được yêu thương thật nhiều."
      }
    ]
  },

  // 6. MÀN KẾT & LỜI HỨA CUỐI TRANG (PHẦN 4)
  finale: {
    eyebrow: "Trước khi đêm Giáng sinh khép lại...",
    question: "Em có muốn đón Giáng sinh năm sau cùng anh không?",
    yesText: "Đồng ý 💖",
    noText: "Không 🙈",
    // Các câu trêu đùa khi nút "Không" chạy trốn
    noDodgeTexts: [
      "Bấm nhầm rồi nè!",
      "Đừng chạy mà 😜",
      "Thử lại xem sao?",
      "Nút bên kia kìa em!",
      "Hông cho bấm đâu 🥰"
    ],
    acceptedTitle: "Yay! Hẹn em Giáng sinh năm sau nhé! 🎄✨",
    acceptedMessage: "Cảm ơn em đã đồng ý. Dù năm tới có thế nào, anh hứa sẽ luôn nắm tay em thật chặt, cùng em ăn thật nhiều món ngon và lưu thêm thật nhiều ảnh đẹp trên cây thông của tụi mình.",
    promise: "Lời hứa nhỏ: Luôn ở bên em trong những ngày lạnh nhất và cả những ngày rực rỡ nhất. ♥",
    footerText: "Gửi tặng em với tất cả yêu thương • Giáng Sinh An Lành"
  }
};
