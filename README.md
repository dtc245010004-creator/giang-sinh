# Website Giáng Sinh Lãng Mạn 🎄✨

Website một trang (single page) viết bằng HTML, CSS, JavaScript thuần — mở file `index.html` là chạy được ngay, không cần cài đặt hay backend.

## Cấu trúc thư mục

```text
├── index.html          # Trang chính
├── style.css           # Giao diện & hiệu ứng Giáng sinh
├── script.js           # Xử lý tuyết rơi, gõ chữ, đèn dây, cây thông, nút chạy trốn
├── config.js           # NƠI DUY NHẤT BẠN CẦN SỬA NỘI DUNG
├── README.md           # Hướng dẫn sử dụng & đưa lên mạng
└── assets/
    ├── photos/         # Thư mục chứa ảnh kỷ niệm của hai bạn
    └── music/          # Thư mục chứa file nhạc nền (.mp3)
```

---

## 1. Chỉnh nội dung & thay tên trong `config.js`

Mở file `config.js` bằng Notepad, VS Code hoặc bất kỳ trình soạn thảo nào và sửa các mục có chú thích tiếng Việt:

- **`couple`**: sửa `senderName`, `recipientName`, `pageTitle`, `coupleTag`.
- **`intro`**: sửa lời chào (`greeting`), từng dòng thư (`letterLines`) và chữ ký (`signature`).
- **`timeline.milestones`**: thêm, bớt hoặc sửa ngày (`date`), tiêu đề (`title`), mô tả (`description`), và đường dẫn ảnh (`photo`).
- **`tree.star` & `tree.ornaments`**: sửa lời nhắn đặc biệt trên ngôi sao đỉnh cây và từng quả châu / trái tim / kẹo gậy trên cây thông.
- **`finale`**: sửa câu hỏi cuối trang (`question`), lời chúc sau khi bấm Đồng ý (`acceptedTitle`, `acceptedMessage`) và `promise`.

---

## 2. Thay ảnh kỷ niệm (`assets/photos/`)

1. Chép ảnh của hai bạn (`.jpg`, `.png`, `.webp`) vào thư mục `assets/photos/`.
   - Gợi ý: nên nén ảnh kích thước vừa phải (rộng khoảng 800–1200px) để tải nhanh trên điện thoại.
2. Mở `config.js` và đổi đường dẫn `photo` tương ứng, ví dụ:
   ```js
   photo: "assets/photos/ky-niem-1.jpg"
   ```

---

## 3. Thay nhạc nền (`assets/music/`)

1. Chép 1 file nhạc `.mp3` (ví dụ: `last-christmas.mp3`) vào thư mục `assets/music/`.
2. Mở `config.js`, tìm mục `music` và điền đường dẫn:
   ```js
   music: {
     src: "assets/music/last-christmas.mp3",
     volume: 0.45,
     autoPlayOnFirstInteraction: true
   }
   ```
   *(Lưu ý: Nếu để `src: ""` hoặc chưa có file nhạc, trang vẫn phát sẵn giai điệu hộp nhạc Giáng sinh dịu nhẹ. Nhạc chỉ bắt đầu phát sau khi người nhận chạm/bấm lần đầu để không bị trình duyệt chặn.)*

---

## 4. Đưa lên mạng để gửi link cho người ấy

### Cách 1: Netlify Drop (nhanh nhất, mất 30 giây, không cần biết Git)
1. Truy cập [https://app.netlify.com/drop](https://app.netlify.com/drop) và đăng nhập miễn phí.
2. Kéo **cả thư mục dự án** (chứa `index.html`, `config.js`, `assets/`,...) thả vào khung tải lên trên trình duyệt.
3. Chờ vài giây là Netlify cấp cho bạn một đường link `https://....netlify.app`. Gửi link đó cho người ấy (hoặc đổi tên link đẹp hơn trong *Site settings -> Change site name*).

### Cách 2: GitHub Pages (miễn phí, lâu dài)
1. Tạo một repository mới trên [GitHub](https://github.com) (để chế độ **Public**).
2. Tải toàn bộ file và thư mục (`index.html`, `style.css`, `script.js`, `config.js`, `assets/`) lên repository đó.
3. Vào **Settings -> Pages** của repository:
   - Mục **Source**: chọn **Deploy from a branch**.
   - Mục **Branch**: chọn `main` và thư mục `/ (root)`, rồi bấm **Save**.
4. Chờ 1–2 phút và tải lại trang **Pages**, GitHub sẽ hiện đường link dạng `https://ten-tai-khoan.github.io/ten-repo/` để bạn gửi tặng người thương.
