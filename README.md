# 🏆 ENGPRO — AI English Coach & VSTEP B1-B2-C1 Mastery Platform

> **Nền tảng EdTech luyện thi VSTEP & đàm thoại tiếng Anh 1:1 thời gian thực cùng Giám khảo AI.**
> Tích hợp Spaced Repetition (SRS), Nhận diện giọng nói liên tục không ngắt quãng (Continuous Speech Controller), Vòng quay may mắn, và Cổng thanh toán tự động VietQR.

---

## 🌟 Tính Năng Nổi Bật

### 1. 🎯 Lộ Trình Cốt Lõi (Core Learning Loop)
* **Phiên Học 15 Phút Khép Kín (Daily Coach):** Ôn SRS 5 từ sắp quên (có nút gợi ý mở từng ký tự) → Nạp 5 từ mới trong 1 chủ đề thực tế → Luyện nghe đoạn thoại → Nói 1:1 với AI Examiner → Sửa chi tiết từng lỗi → Nói lại (User Redo) kiểm chứng bước nhảy điểm.
* **Thử Thách Từ Vựng Chủ Động (Active Vocab Trainer):** Loại bỏ trắc nghiệm thụ động; điền chữ thiếu, ghép chữ xáo trộn, điền câu thực tế & AI chấm câu; có nút **"✓ Tôi đã biết từ này (Bỏ qua)"** loại bỏ khỏi hàng đợi Spaced Repetition.
* **Placement Test 10 Phút:** Đánh giá 5 trụ cột (Vocabulary, Grammar, Listening, Reading, Speaking), vẽ biểu đồ mạng nhện SVG Radar Chart và định vị chuẩn CEFR (A2, B1, B2, C1).

### 2. 🏆 Luyện Thi VSTEP & Giám Khảo AI Bản Xứ
* **Hội Thoại Trực Tiếp 1:1 Giám Khảo AI (AI Live Speaking 1:1):** 4 Giảng viên chuyên biệt (Dr. Sarah Jenkins - Cambridge C1, Alex Rivera - Silicon Valley, Coach Emma Watson - Ngữ điệu & Fluency, Michael Vance - Giám đốc Nhân sự STAR method). Nhận diện giọng nói liên tục, hỗ trợ Auto-Turn, đo volume microphone thời gian thực và báo cáo chẩn đoán sau cuộc gọi.
* **Đề Thi Thử VSTEP CBT Chuẩn Format:** Đầy đủ 4 kỹ năng Nghe, Nói, Đọc, Viết mô phỏng phòng thi máy tính của Bộ GD&ĐT.
* **Xưởng Luyện Viết VSTEP AI (Writing Studio):** Chấm điểm Task 1 & Task 2 theo 4 tiêu chí Rubric chi tiết từng câu.
* **Chép Chính Tả (Dictation Lab):** Luyện nghe bắt âm và đối soát sai biệt (diff check) tự động.

### 3. 🧠 Não Bộ & Đọc Hiểu Tương Tác
* **Đấu Trường Phản Xạ 60s & Pomodoro Lo-Fi (Neuro Hub):** Speed Blitz 60s, Grammar Duel 90s, Pomodoro âm thanh sóng não Alpha 10Hz.
* **Thư Viện Truyện Song Ngữ & Audio Karaoke:** Sherlock Holmes, Hoàng Tử Bé, Gatsby; chạm từ tra IPA tức thì và lưu vào SRS.
* **Sổ Tay Điểm Yếu Thông Minh (Weakness Engine):** Tự động phát hiện lỗi phát âm /s/, /ed/, ngữ pháp và từ vựng; luyện tập phục hồi bằng Adaptive Drill.

### 4. 🎁 Thương Mại Hóa & Trò Chơi Hóa (Gamification)
* **Cửa Hàng Nâng Cấp VIP VietQR:** Tự động sinh mã VietQR quét thanh toán tức thì qua MBBank / VietinBank / Techcombank, kích hoạt VIP tự động trong <3s.
* **Vòng Quay May Mắn Mỗi Ngày (Lucky Spin Wheel):** 8 ô giải thưởng rực rỡ, mỗi ngày 1 lượt quay miễn phí trúng VIP 24h, khiên Streak Freeze, +500 XP.
* **Rương Quà Chào Mừng & Flash Sale 24h:** Ưu đãi giảm 50% có đồng hồ đếm ngược.

---

## 🚀 Hướng Dẫn Cài Đặt & Chạy Cục Bộ (Run Locally)

**Yêu cầu môi trường:** Node.js 18+ và npm

1. Cài đặt các thư viện phụ thuộc:
   ```bash
   npm install
   ```

2. Cấu hình biến môi trường (tạo file `.env` nếu cần):
   ```bash
   PORT=3002
   GROQ_API_KEY=your_groq_api_key_here
   ```

3. Khởi chạy môi trường phát triển:
   ```bash
   npm run dev
   ```
   Ứng dụng sẽ chạy tại địa chỉ `http://localhost:3002`.

4. Đóng gói bản Production:
   ```bash
   npm run build
   ```

---

## ☁️ Hướng Dẫn Triển Khai Lên Render (Deploy to Render)

### Cách 1: Sử dụng cấu hình `render.yaml` (Khuyến nghị)
1. Đẩy mã nguồn lên kho lưu trữ GitHub: `https://github.com/dangkimky/ENGPRO.git`
2. Đăng nhập vào [Render Dashboard](https://dashboard.render.com).
3. Chọn **Blueprints** → **New Blueprint Instance**.
4. Kết nối với repo `ENGPRO`. Render sẽ tự động đọc file `render.yaml` và triển khai dịch vụ Web Service.

### Cách 2: Triển khai thủ công (Manual Web Service)
1. Trên Render Dashboard, bấm **New +** → **Web Service**.
2. Chọn kho GitHub: `https://github.com/dangkimky/ENGPRO.git`.
3. Điền thông tin cấu hình:
   * **Name:** `engpro`
   * **Runtime:** `Node`
   * **Build Command:** `npm install && npm run build`
   * **Start Command:** `npm start`
4. Cấu hình Environment Variables (nếu có):
   * `NODE_ENV`: `production`
   * `GROQ_API_KEY`: *(Key của bạn)*
5. Bấm **Create Web Service**! Hệ thống sẽ tự động build và cấp phát URL HTTPS miễn phí (ví dụ: `https://engpro.onrender.com`).

---

## 🛠️ Công Nghệ Sử Dụng

* **Frontend:** React 19, TypeScript, Tailwind CSS, Motion (Framer Motion v12), Lucide React.
* **Audio & Speech Engine:** Web Audio API (`AudioContext`, `AnalyserNode`), Web Speech API, `ContinuousSpeechController`.
* **Backend:** Node.js, Express, tsx.
* **AI Providers:** Groq High-Speed Llama-3.3-70B, Google GenAI SDK.
* **Database & Auth:** Firebase Auth, Firestore.
* **Payment Integration:** VietQR / Napas247 Dynamic API.

---

*Phát triển bởi đội ngũ ENGPRO.*
