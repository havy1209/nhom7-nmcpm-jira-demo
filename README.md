# Demo Quản Lý Dự Án Phần Mềm Hiện Đại (Mô Phỏng Bảng Jira Scrum/Kanban)

Sản phẩm minh họa thực hành cho **Đề tài 1: Quy trình và Quản lý Dự án Phát triển Phần mềm Hiện đại** — Môn học **Nhập môn Công nghệ phần mềm**.

## 1. Thông Tin Nhóm Thực Hiện
- **Nhóm thực hiện:** Nhóm 7
- **Lớp học phần:** NMCNPM_CT5
- **Giảng viên hướng dẫn:** Cô Ngô Minh Anh Thư
- **Dự án minh họa:** Website Quản Lý Học Tập (Sprint 1 — Thời lượng 2 tuần)
- **Mục tiêu Sprint 1 (Sprint Goal):** *"Hoàn thiện luồng đăng nhập và hiển thị danh sách môn học có dữ liệu mẫu."*

## 2. Cấu Trúc Thư Mục
```text
Nhom7_NMCNPM_Jira_Demo/
├── index.html          # Giao diện chính của bảng quản lý công việc Jira (5 cột trạng thái)
├── style.css           # Định dạng giao diện hiện đại, chữ lớn tối ưu cho trình chiếu máy chiếu
├── script.js           # Xử lý dữ liệu mẫu, kéo-thả thẻ, lọc thành viên/nhãn và tính % tiến độ Sprint
├── KICH_BAN_DEMO.md    # Kịch bản phân vai thuyết trình và thao tác live (3 - 4 phút)
└── README.md           # Tài liệu hướng dẫn cài đặt và vận hành sản phẩm
```

## 3. Tính Năng Nổi Bật Của Sản Phẩm Demo
- **Mô hình luồng việc 5 cột chuẩn Jira:** `Backlog` → `To Do` → `Doing` → `Review` → `Done`.
- **Phân vai 4 thành viên:**
  - **Thành viên A:** Frontend (`FE`)
  - **Thành viên B:** Backend (`BE`)
  - **Thành viên C:** Database & Testing (`DB`, `Test`)
  - **Thành viên D:** PM / Product Owner (`PO`)
- **Quản lý trực quan trên từng thẻ (Jira Issue):** Hiển thị mã công việc (`QLHT-01`...), nhãn phân mảng màu (`FE`, `BE`, `DB`, `Test`), Milestone (`Sprint 1`, `Sprint 2`), độ ưu tiên (`High`, `Medium`, `Low`) và cảnh báo tự động khi trễ hạn (`Deadline`).
- **Tương tác trực tiếp (Live):**
  - Tạo thẻ công việc mới và gắn người phụ trách ngay trên lớp.
  - Kéo-thả thẻ qua lại giữa các cột hoặc bấm nút mũi tên `←` / `→` để chuyển trạng thái nhanh.
  - Lọc thẻ theo từng thành viên hoặc theo mảng kỹ thuật.
  - Thanh tiến độ tự động tính `% hoàn thành` của `Sprint 1` mỗi khi có công việc được nghiệm thu sang cột `Done`.

## 4. Hướng Dẫn Cài Đặt & Chạy Demo
Ứng dụng được xây dựng bằng **HTML5, CSS3 và JavaScript thuần**, không yêu cầu cài đặt môi trường hay thư viện bên ngoài:

1. **Cách 1 (Chạy trực tiếp):** Tải mã nguồn về máy (hoặc `git clone`), mở thư mục dự án và nhấp đúp chuột vào tệp `index.html` để mở bằng trình duyệt Chrome, Edge hoặc Cốc Cốc.
2. **Cách 2 (Dùng Live Server trên VS Code):** Mở thư mục bằng Visual Studio Code, chuột phải vào `index.html` chọn **Open with Live Server**.
3. **Cách 3 (GitHub Pages):** Đẩy repository lên GitHub, vào **Settings → Pages → Deploy from a branch (`main`)** để lấy đường dẫn chạy trực tuyến.

## 5. Các Bước Thao Tác Minh Họa Khi Trình Bày
1. **Quan sát tổng quan bảng Sprint 1:** Giới thiệu mục tiêu Sprint 1, 5 cột trạng thái và thanh tiến độ ban đầu (`2/7 task Sprint 1` đạt `29%`).
2. **Tạo công việc mới (`+ Tạo công việc mới`):** Thêm một tác vụ mới vào cột `To Do` và gán cho thành viên phụ trách.
3. **Lọc công việc:** Chọn lọc theo **Thành viên B (Backend)** hoặc nhãn **FE** để minh họa khả năng theo dõi khối lượng việc của từng người trong buổi họp *Daily Scrum*.
4. **Cập nhật luồng công việc & Nghiệm thu (Definition of Done):** Kéo thả thẻ từ `Doing` sang `Review` để kiểm tra chéo, sau đó chuyển thẻ từ `Review` sang `Done` để cả lớp quan sát thanh tiến độ Sprint tự động nhảy phần trăm.
5. **Khôi phục dữ liệu mẫu:** Nhấn nút **Khôi phục dữ liệu mẫu** nếu cần chạy lại kịch bản từ đầu.
