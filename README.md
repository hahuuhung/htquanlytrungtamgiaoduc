# Hệ Thống Quản Lý Trung Tâm Giáo Dục (Center Management System)

Tài liệu phân tích cấu trúc dữ liệu và luồng nghiệp vụ hệ thống quản lý trung tâm giáo dục dựa trên sơ đồ thiết kế hệ thống.

---

## 📊 Sơ Đồ Luồng Nghiệp Vụ Tổng Quát (Workflow Diagram)

```mermaid
graph TD
    A[Học viên / Giáo viên] -->|Xếp lớp & Phân công| B(Lớp học)
    B -->|Điểm danh hàng ngày| C1{Hoạt Động Lớp Học}
    B -->|Làm bài kiểm tra & Đánh giá| C2{Hoạt Động Lớp Học}
    B -->|Gán bài giảng & Tài liệu| C3{Hoạt Động Lớp Học}
    
    C1 -->|Theo dõi chuyên cần| D1[Điểm danh / Đánh giá]
    C2 -->|Chấm điểm| D2[Kết quả học tập]
    
    B -->|Đóng học phí| E1[Học phí & Tài chính]
    B -->|Thống kê giờ dạy| E2[Lương Giáo viên]
    
    D1 & D2 & E1 & E2 --> F[Báo cáo & Vận hành trung tâm]

    style A fill:#f9f,stroke:#333,stroke-width:2px
    style B fill:#bbf,stroke:#333,stroke-width:2px
    style F fill:#bfb,stroke:#333,stroke-width:2px
```

---

## 📂 Chi Tiết Các Phân Hệ & Thực Thể Dữ Liệu (Modules & Database Schema)

Hệ thống được chia thành 6 phân hệ cốt lõi với cấu trúc bảng đề xuất chi tiết dưới đây:

### 1. Hồ Sơ Cơ Bản (Basic Profiles)
Quản lý các đối tượng cơ bản trong hệ thống và phân quyền truy cập.

*   **`user_accounts` (Tài khoản đăng nhập):**
    *   `id` (int, PK)
    *   `username` (varchar)
    *   `password_hash` (varchar)
    *   `role` (enum: 'admin', 'teacher', 'student')
    *   `status` (active, inactive)
*   **`students` (Học viên):**
    *   `id` (int, PK)
    *   `user_id` (int, FK -> `user_accounts.id`)
    *   `full_name` (varchar)
    *   `dob` (date)
    *   `phone` (varchar)
    *   `email` (varchar)
    *   `parent_name` (varchar) - Thông tin phụ huynh
*   **`teachers` (Giáo viên):**
    *   `id` (int, PK)
    *   `user_id` (int, FK -> `user_accounts.id`)
    *   `full_name` (varchar)
    *   `phone` (varchar)
    *   `email` (varchar)
    *   `specialization` (varchar) - Chuyên môn
*   **`rooms` (Phòng học):**
    *   `id` (int, PK)
    *   `room_name` (varchar)
    *   `capacity` (int) - Sức chứa

---

### 2. Quản Lý Lớp Học (Class Management)
Trung tâm kết nối học viên, giáo viên, lịch học và phòng học.

*   **`classes` (Lớp học):**
    *   `id` (int, PK)
    *   `class_name` (varchar)
    *   `tuition_fee` (decimal) - Học phí gốc
    *   `total_sessions` (int) - Tổng số buổi học
    *   `status` (enum: 'pending', 'active', 'completed')
*   **`shifts` (Ca học):**
    *   `id` (int, PK)
    *   `shift_name` (varchar) - Ví dụ: Ca 1, Ca 2
    *   `start_time` (time)
    *   `end_time` (time)
*   **`class_schedules` (Lịch học):**
    *   `id` (int, PK)
    *   `class_id` (int, FK -> `classes.id`)
    *   `day_of_week` (int) - Thứ trong tuần (2 - 8)
    *   `shift_id` (int, FK -> `shifts.id`)
    *   `room_id` (int, FK -> `rooms.id`)
*   **`class_teachers` (Phân công giáo viên):**
    *   `id` (int, PK)
    *   `class_id` (int, FK -> `classes.id`)
    *   `teacher_id` (int, FK -> `teachers.id`)
    *   `role` (enum: 'main_teacher', 'tutor') - Giáo viên chính hoặc trợ giảng
*   **`class_students` (Ghi danh học viên):**
    *   `id` (int, PK)
    *   `class_id` (int, FK -> `classes.id`)
    *   `student_id` (int, FK -> `students.id`)
    *   `enroll_date` (date)
    *   `status` (enum: 'studying', 'reserved', 'dropped')
*   **`class_holidays` (Ngày nghỉ lớp):**
    *   `id` (int, PK)
    *   `class_id` (int, FK -> `classes.id`)
    *   `holiday_date` (date)
    *   `reason` (varchar) - Lý do nghỉ

---

### 3. Theo Dõi Học Tập (Academic Tracking)
Giám sát chuyên cần, kiểm tra năng lực và đánh giá định kỳ.

*   **`student_attendance` (Điểm danh):**
    *   `id` (int, PK)
    *   `class_student_id` (int, FK -> `class_students.id`)
    *   `session_date` (date)
    *   `status` (enum: 'present', 'absent', 'excused')
    *   `note` (varchar) - Ghi chú đi muộn/lý do vắng
*   **`student_evaluations` (Đánh giá định kỳ):**
    *   `id` (int, PK)
    *   `class_student_id` (int, FK -> `class_students.id`)
    *   `evaluation_date` (date)
    *   `skills` (json/text) - Bộ kỹ năng (nghe, nói, đọc, viết...)
    *   `comment` (text) - Nhận xét chi tiết
    *   `rating` (int/enum) - Xếp hạng
*   **`class_tests` (Bài kiểm tra):**
    *   `id` (int, PK)
    *   `class_id` (int, FK -> `classes.id`)
    *   `test_name` (varchar)
    *   `file_url` (varchar) - Đường dẫn PDF đề thi
    *   `google_form_url` (varchar) - Link Google Form (nếu có)
*   **`student_test_grades` (Kết quả bài kiểm tra):**
    *   `id` (int, PK)
    *   `test_id` (int, FK -> `class_tests.id`)
    *   `class_student_id` (int, FK -> `class_students.id`)
    *   `score` (decimal) - Điểm số
    *   `comment` (text) - Nhận xét từ giáo viên

---

### 4. Học Phí & Tài Chính (Tuition & Finance)
Quản lý các nguồn thu học phí từ học viên và giao dịch nội bộ của trung tâm.

*   **`tuition_payments` (Thu học phí):**
    *   `id` (int, PK)
    *   `student_id` (int, FK -> `students.id`)
    *   `class_id` (int, FK -> `classes.id`)
    *   `amount` (decimal) - Số tiền đóng
    *   `payment_date` (datetime)
    *   `payment_method` (enum: 'cash', 'transfer', 'card')
*   **`tuition_adjustments` (Điều chỉnh học phí):**
    *   `id` (int, PK)
    *   `student_id` (int, FK -> `students.id`)
    *   `class_id` (int, FK -> `classes.id`)
    *   `adjustment_type` (enum: 'discount', 'increase', 'refund') - Giảm giá, tăng học phí, hoàn trả
    *   `amount` (decimal) - Số tiền điều chỉnh
    *   `reason` (varchar) - Lý do điều chỉnh
*   **`finance_categories` (Danh mục tài chính):**
    *   `id` (int, PK)
    *   `category_name` (varchar)
    *   `type` (enum: 'revenue', 'expense') - Khoản thu hoặc chi
*   **`finance_transactions` (Giao dịch tài chính):**
    *   `id` (int, PK)
    *   `category_id` (int, FK -> `finance_categories.id`)
    *   `amount` (decimal)
    *   `transaction_date` (datetime)
    *   `description` (text) - Chi tiết giao dịch

---

### 5. Giáo Viên & Lương (Teachers & Salaries)
Cơ chế tính toán thu nhập cho đội ngũ giảng dạy dựa trên giờ/buổi đứng lớp thực tế.

*   **`teacher_salaries` (Cấu hình lương giáo viên):**
    *   `id` (int, PK)
    *   `teacher_id` (int, FK -> `teachers.id`)
    *   `base_salary` (decimal) - Lương cơ bản cố định (nếu có)
    *   `price_per_session` (decimal) - Đơn giá/buổi dạy
*   **`teacher_salary_sessions` (Chốt buổi tính lương):**
    *   `id` (int, PK)
    *   `teacher_id` (int, FK -> `teachers.id`)
    *   `billing_month` (varchar) - Tháng chốt lương (YYYY-MM)
    *   `total_sessions_taught` (int) - Tổng số buổi đã dạy trong tháng
    *   `total_amount` (decimal) - Tổng lương thực tế tính toán
    *   `status` (enum: 'pending', 'paid')

---

### 6. Tài Liệu & Bài Giảng (Documents & Lectures)
Kho lưu trữ bài học số hóa và liên kết chương trình học tới từng lớp cụ thể.

*   **`library_items` (Thư viện tài liệu):**
    *   `id` (int, PK)
    *   `title` (varchar)
    *   `type` (enum: 'book', 'file', 'video')
    *   `file_url` (varchar) - Link download hoặc stream
*   **`lecture_courses` (Khóa bài giảng):**
    *   `id` (int, PK)
    *   `course_name` (varchar)
    *   `description` (text)
*   **`lecture_lessons` (Bài học trong khóa):**
    *   `id` (int, PK)
    *   `course_id` (int, FK -> `lecture_courses.id`)
    *   `lesson_title` (varchar)
    *   `order_index` (int) - Thứ tự bài học
*   **`class_lecture_courses` (Gán khóa học cho lớp):**
    *   `id` (int, PK)
    *   `class_id` (int, FK -> `classes.id`)
    *   `course_id` (int, FK -> `lecture_courses.id`)
*   **`class_lecture_lessons` (Bài học theo từng lớp):**
    *   `id` (int, PK)
    *   `class_id` (int, FK -> `classes.id`)
    *   `lesson_title` (varchar)
    *   `custom_file_url` (varchar) - Bài giảng được tinh chỉnh/bổ sung riêng cho lớp

---

## 🎨 Phân Tích Đề Xuất Giao Diện & Trải Nghiệm (UI/UX Reference - Async Edu)

Dựa trên tham khảo từ nền tảng **Async - English Learning Platform** (https://edu.asyncs.tech/welcome), chúng tôi đề xuất tích hợp các đặc trưng UI/UX hiện đại và định hướng tính năng cho hệ thống như sau:

### 1. Bản Đồ Giao Diện Tính Năng (Feature Layout)
*   **Hệ thống Đa Chi Nhánh (Branches):** Cho phép chuyển đổi linh hoạt giữa các cơ sở trung tâm từ thanh điều hướng chính.
*   **Bảng Điều Khiển Trực Quan (Dashboard):**
    *   *Dashboard chung:* Biểu đồ tăng trưởng học viên, phân bố lớp học, tỷ lệ chuyên cần.
    *   *Dashboard Tài chính (Finance Dashboard):* Biểu đồ doanh thu học phí theo tháng, công nợ học viên, lương giáo viên và chi phí vận hành (Operating Expenses).
*   **Quản Lý Lịch Học Trực Quan (Calendar View):** Hiển thị lịch dạy của giáo viên và lịch học của học viên dưới dạng lịch tuần/lịch tháng tương tác.

### 2. Tương Tác Học Tập & Game Hóa (Gamification & Interactive Quizzes)
Tích hợp trực tiếp vào phân hệ **Tài Liệu & Bài Giảng** và **Theo Dõi Học Tập** để nâng cao trải nghiệm của học viên:
*   **9 Loại Quiz Tương Tác Học Tập:**
    1.  *Trắc nghiệm (Multiple Choice):* Chọn một hoặc nhiều đáp án đúng.
    2.  *Sắp xếp câu (Sentence Builder):* Kéo thả các từ ghép thành câu hoàn chỉnh.
    3.  *Xếp chữ cái (Word Builder):* Sắp xếp các ký tự thành từ vựng đúng.
    4.  *Điền từ (Fill-in-the-blank):* Nhập từ còn thiếu vào ô trống.
    5.  *Phân nhóm (Categorization):* Phân loại các thẻ nội dung vào nhóm tương ứng.
    6.  *Hoàn thành câu (Cloze test):* Kéo thẻ từ vào chỗ trống trong đoạn văn.
    7.  *Nối cặp (Matching):* Kết nối định nghĩa/hình ảnh với từ vựng.
    8.  *Gắn nhãn sơ đồ (Diagram Labeling):* Chọn nhãn và gắn vào đúng vị trí trên ảnh sơ đồ.
    9.  *Thẻ ghi nhớ (Flashcards):* Lật thẻ hai mặt để học từ vựng/khái niệm.
*   **Bảng Xếp Hạng Tự Động (Student Leaderboard):**
    *   Xếp hạng học viên theo: *Số lượng Quiz hoàn thành, Độ chính xác (%), Thời gian hoàn thành trung bình.*
    *   Theo dõi và hiển thị trực quan các kỹ năng cốt lõi (ví dụ: Writing, Speaking, Listening, Reading).

### 3. Tương Thích Mô Hình Cơ Sở Dữ Liệu
Để hỗ trợ các tính năng giao diện từ tham khảo Async Edu, cơ sở dữ liệu sẽ cần mở rộng thêm các bảng sau:
*   `branches` (Chi nhánh): Quản lý cơ sở để lọc dữ liệu theo từng chi nhánh.
*   `student_quiz_attempts` (Lịch sử làm quiz): Ghi lại điểm số, thời gian làm bài để tính toán bảng xếp hạng học viên (`leaderboard`).
*   `operating_expenses` (Chi phí vận hành): Các khoản chi ngoài lương giáo viên (thuê nhà, điện nước, quảng cáo...).

