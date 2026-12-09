# Kịch Bản Thuyết Trình & Thao Tác Demo Live (3 – 4 Phút)

- **Đề tài 1:** Quy trình và Quản lý Dự án Phát triển Phần mềm Hiện đại
- **Nhóm thực hiện:** Nhóm 7 — Lớp NMCNPM_CT5 — GVHD: Cô Ngô Minh Anh Thư
- **Phân vai thực hiện:**
  - **Người thuyết minh (MC / Scrum Master):** Trình bày mạch nội dung, giải thích ý nghĩa quy trình Scrum/Kanban gắn với từng thao tác.
  - **Người thao tác máy (Operator):** Điều khiển chuột trên trình duyệt theo đúng nhịp lời dẫn.

---

### Phần 1: Giới thiệu bối cảnh dự án & Bảng công việc Sprint 1 (0:00 – 1:00)

* **Thao tác trên màn hình:**
  * Mở sẵn tệp `index.html` ở chế độ toàn màn hình (`F11`).
  * Di chuột chậm qua thanh tiêu đề phía trên (nhấn mạnh `Sprint 1 (2 tuần)`, `Sprint Goal` và thanh tiến độ đang ở mức **29% - 2/7 task**) rồi lướt qua 5 cột: `Backlog`, `To Do`, `Doing`, `Review`, `Done`.
* **Lời dẫn thuyết minh:**
  > "Thưa cô và các bạn, để hiện thực hóa quy trình Scrum và Kanban vừa trình bày, Nhóm 7 đã xây dựng bảng quản lý công việc mô phỏng Jira cho dự án **Website Quản Lý Học Tập**.
  > Trên màn hình là **Sprint 1 kéo dài 2 tuần** với mục tiêu cốt lõi là hoàn thiện luồng đăng nhập và hiển thị danh sách môn học. Bảng được chia làm 5 cột trạng thái từ **Backlog** đến **Done**. Mỗi thẻ việc đều gắn nhãn màu theo mảng **FE, BE, DB, Test**, phân công rõ cho 4 thành viên A, B, C, D kèm độ ưu tiên và hạn chót để tránh trễ tiến độ."

---

### Phần 2: Tạo công việc mới & Phân công trong Sprint Planning (1:00 – 1:50)

* **Thao tác trên màn hình:**
  * Bấm nút **`+ Tạo công việc mới`** màu xanh góc phải.
  * Nhập tên công việc: `Thiết kế giao diện trang Đăng nhập`.
  * Chọn Nhãn: **`FE (Frontend)`**, Người phụ trách: **`Thành viên A (Frontend)`**, Độ ưu tiên: **`High (Cao)`**, Cột khởi tạo: **`To Do`**, Deadline: **`15/12/2026`**.
  * Bấm **`Lưu công việc`**.
* **Lời dẫn thuyết minh:**
  > "Giả sử trong buổi **Sprint Planning**, nhóm phát sinh thêm một đầu việc giao diện cho luồng đăng nhập. Người quản lý chỉ cần tạo Issue mới, gắn nhãn **FE**, đặt độ ưu tiên **High** và giao trực tiếp cho **Thành viên A** vào cột **To Do**. Ngay lập tức thẻ việc xuất hiện trên bảng chung và tổng số task của Sprint 1 được cập nhật tự động."

---

### Phần 3: Lọc công việc phục vụ họp Daily Scrum 15 phút (1:50 – 2:30)

* **Thao tác trên màn hình:**
  * Tại thanh công cụ lọc, bấm vào ô **Thành viên**, chọn **`Thành viên B (Backend)`**.
  * Dừng lại 3 giây cho cả lớp thấy 2 thẻ API của Thành viên B đang ở cột `Doing`.
  * Sau đó bấm nút **`Đặt lại lọc`** để hiển thị lại toàn bộ bảng.
* **Lời dẫn thuyết minh:**
  > "Trong buổi họp **Daily Scrum 15 phút** mỗi ngày, thay vì hỏi từng người làm tới đâu, cả nhóm chỉ cần lọc theo tên thành viên. Ví dụ khi lọc **Thành viên B**, ta thấy ngay bạn ấy đang xử lý 2 API ở cột **Doing** và sắp tới hạn, từ đó nhóm kịp thời hỗ trợ nếu có vướng mắc."

---

### Phần 4: Cập nhật tiến độ & Nghiệm thu theo Definition of Done (2:30 – 3:30)

* **Thao tác trên màn hình:**
  * Kéo thẻ **`QLHT-04` (Xây dựng API đăng nhập & xác thực JWT)** từ cột **`Doing`** thả sang cột **`Review`**.
  * Tiếp theo, kéo thẻ **`QLHT-03` (Kiểm thử form đăng nhập & xác thực phân quyền)** từ cột **`Review`** thả sang cột **`Done`**.
  * Di chuột lên thanh tiến độ màu xanh trên cùng để chỉ cho cả lớp thấy phần trăm tăng lên.
* **Lời dẫn thuyết minh:**
  > "Khi lập trình viên hoàn thành code, thẻ việc không được đẩy thẳng sang hoàn thành mà phải đưa qua cột **Review** để kiểm tra chéo theo đúng quy tắc **Definition of Done**.
  > Sau khi thẻ kiểm thử form đăng nhập được nghiệm thu đạt chuẩn và kéo sang cột **Done**, cả lớp có thể thấy thanh tiến độ của Sprint 1 lập tức cập nhật tỷ lệ hoàn thành theo thời gian thực. Nhờ vậy, cả nhóm và giảng viên đều nắm được tiến độ thực tế mà không cần báo cáo thủ công."

---

### Phần 5: Chốt phần Demo (3:30 – 3:50)

* **Thao tác trên màn hình:**
  * Giữ nguyên giao diện bảng đã cập nhật và chuyển lời sang phần Kết luận & Câu hỏi trắc nghiệm ôn tập.
* **Lời dẫn thuyết minh:**
  > "Toàn bộ mã nguồn của bảng demo này cũng đã được Nhóm 7 đóng gói kèm tài liệu hướng dẫn trên GitHub để các nhóm khác có thể tham khảo và áp dụng ngay cho đồ án môn học. Sau đây xin mời cô và các bạn đến với phần tổng kết và trò chơi ôn tập của nhóm."
