import db from "../state.js";

export default {
  render() {
    const students = db.get("students");
    const teachers = db.get("teachers");

    const studentRows = students.map(s => {
      return `
        <tr>
          <td><strong>${s.name}</strong></td>
          <td>${s.dob}</td>
          <td>${s.phone}</td>
          <td>${s.parentName || "N/A"}</td>
          <td>
            <div style="display:flex; gap:8px; font-size:11px;">
              <span class="badge badge-active" style="background:rgba(59,130,246,0.1)">L: ${s.skills.listening}</span>
              <span class="badge badge-active" style="background:rgba(99,102,241,0.1)">S: ${s.skills.speaking}</span>
              <span class="badge badge-active" style="background:rgba(16,185,129,0.1)">R: ${s.skills.reading}</span>
              <span class="badge badge-active" style="background:rgba(245,158,11,0.1)">W: ${s.skills.writing}</span>
            </div>
          </td>
        </tr>
      `;
    }).join("");

    const teacherRows = teachers.map(t => {
      const baseSalaryFormatted = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(t.salaryConfig.base);
      const perSessionFormatted = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(t.salaryConfig.perSession);
      return `
        <tr>
          <td><strong>${t.name}</strong></td>
          <td>${t.phone}</td>
          <td>${t.email}</td>
          <td><span class="badge badge-active">${t.specialization}</span></td>
          <td>${baseSalaryFormatted} + ${perSessionFormatted}/buổi</td>
        </tr>
      `;
    }).join("");

    return `
      <div class="glass-panel" style="padding: 24px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: center;">
        <div>
          <h2 style="font-size: 18px; font-weight: 700; margin-bottom: 4px;">Thành Viên Trung Tâm</h2>
          <p style="font-size: 13px; color: var(--text-secondary);">Quản lý hồ sơ học viên, kết quả học tập và thông tin giảng dạy của giáo viên.</p>
        </div>
        <div style="display:flex; gap:12px;">
          <button class="btn btn-secondary" id="addTeacherBtn"><i data-lucide="user-plus"></i> Thêm Giáo Viên</button>
          <button class="btn btn-primary" id="addStudentBtn"><i data-lucide="user-plus"></i> Thêm Học Viên</button>
        </div>
      </div>

      <div class="quiz-types-tab" style="margin-bottom: 20px;">
        <button class="tab-btn active" id="studentTabBtn">Học Viên (${students.length})</button>
        <button class="tab-btn" id="teacherTabBtn">Giáo Viên (${teachers.length})</button>
      </div>

      <!-- Students Table -->
      <div class="glass-panel custom-table-container" id="studentsSection" style="padding: 16px;">
        <table class="custom-table">
          <thead>
            <tr>
              <th>Họ và Tên</th>
              <th>Ngày Sinh</th>
              <th>Số Điện Thoại</th>
              <th>Phụ Huynh</th>
              <th>Đánh Giá Kỹ Năng</th>
            </tr>
          </thead>
          <tbody>
            ${studentRows}
          </tbody>
        </table>
      </div>

      <!-- Teachers Table -->
      <div class="glass-panel custom-table-container" id="teachersSection" style="padding: 16px; display: none;">
        <table class="custom-table">
          <thead>
            <tr>
              <th>Họ và Tên</th>
              <th>Số Điện Thoại</th>
              <th>Email</th>
              <th>Chuyên Môn</th>
              <th>Cấu Hình Lương</th>
            </tr>
          </thead>
          <tbody>
            ${teacherRows}
          </tbody>
        </table>
      </div>

      <!-- Add Student Modal -->
      <div class="modal-overlay" id="studentModal">
        <div class="modal-box glass-panel">
          <h3 class="modal-title">Thêm Học Viên Mới</h3>
          <form id="studentForm">
            <div class="form-group">
              <label>Họ và tên học viên</label>
              <input type="text" class="form-input" name="studentName" placeholder="Ví dụ: Nguyễn Văn A" required>
            </div>
            <div class="form-group">
              <label>Ngày sinh</label>
              <input type="date" class="form-input" name="dob" required>
            </div>
            <div class="form-group">
              <label>Số điện thoại</label>
              <input type="tel" class="form-input" name="phone" placeholder="Ví dụ: 0901234567" required>
            </div>
            <div class="form-group">
              <label>Tên phụ huynh</label>
              <input type="text" class="form-input" name="parentName" placeholder="Ví dụ: Nguyễn Văn Hùng" required>
            </div>
            <div class="modal-actions">
              <button type="button" class="btn btn-secondary" id="closeStudentModal">Hủy</button>
              <button type="submit" class="btn btn-primary">Lưu thông tin</button>
            </div>
          </form>
        </div>
      </div>

      <!-- Add Teacher Modal -->
      <div class="modal-overlay" id="teacherModal">
        <div class="modal-box glass-panel">
          <h3 class="modal-title">Thêm Giáo Viên Mới</h3>
          <form id="teacherForm">
            <div class="form-group">
              <label>Họ và tên giáo viên</label>
              <input type="text" class="form-input" name="teacherName" placeholder="Ví dụ: Ms. Emily" required>
            </div>
            <div class="form-group">
              <label>Số điện thoại</label>
              <input type="tel" class="form-input" name="phone" placeholder="Ví dụ: 0988776655" required>
            </div>
            <div class="form-group">
              <label>Email</label>
              <input type="email" class="form-input" name="email" placeholder="Ví dụ: emily@center.edu.vn" required>
            </div>
            <div class="form-group">
              <label>Chuyên môn</label>
              <input type="text" class="form-input" name="specialization" placeholder="Ví dụ: Cambridge Flyers / Movers" required>
            </div>
            <div class="form-group" style="display:grid; grid-template-columns: 1fr 1fr; gap:12px;">
              <div>
                <label>Lương cơ bản (VND)</label>
                <input type="number" class="form-input" name="baseSalary" placeholder="5000000" required>
              </div>
              <div>
                <label>Đơn giá/buổi dạy (VND)</label>
                <input type="number" class="form-input" name="perSession" placeholder="300000" required>
              </div>
            </div>
            <div class="modal-actions">
              <button type="button" class="btn btn-secondary" id="closeTeacherModal">Hủy</button>
              <button type="submit" class="btn btn-primary">Lưu thông tin</button>
            </div>
          </form>
        </div>
      </div>
    `;
  },

  init() {
    const studentTabBtn = document.getElementById("studentTabBtn");
    const teacherTabBtn = document.getElementById("teacherTabBtn");
    const studentsSection = document.getElementById("studentsSection");
    const teachersSection = document.getElementById("teachersSection");

    const studentModal = document.getElementById("studentModal");
    const teacherModal = document.getElementById("teacherModal");

    // Tab switcher
    studentTabBtn?.addEventListener("click", () => {
      studentTabBtn.classList.add("active");
      teacherTabBtn.classList.remove("active");
      studentsSection.style.display = "block";
      teachersSection.style.display = "none";
    });

    teacherTabBtn?.addEventListener("click", () => {
      teacherTabBtn.classList.add("active");
      studentTabBtn.classList.remove("active");
      teachersSection.style.display = "block";
      studentsSection.style.display = "none";
    });

    // Student Modal
    document.getElementById("addStudentBtn")?.addEventListener("click", () => {
      studentModal.classList.add("active");
    });
    document.getElementById("closeStudentModal")?.addEventListener("click", () => {
      studentModal.classList.remove("active");
    });

    document.getElementById("studentForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(e.target);
      const students = db.get("students");
      const newStudent = {
        id: students.length ? Math.max(...students.map(s => s.id)) + 1 : 1,
        name: formData.get("studentName"),
        dob: formData.get("dob"),
        phone: formData.get("phone"),
        email: "",
        parentName: formData.get("parentName"),
        skills: { listening: 70, speaking: 70, reading: 70, writing: 70 } // default starting skills
      };
      db.addRecord("students", newStudent);
      studentModal.classList.remove("active");
      window.location.reload();
    });

    // Teacher Modal
    document.getElementById("addTeacherBtn")?.addEventListener("click", () => {
      teacherModal.classList.add("active");
    });
    document.getElementById("closeTeacherModal")?.addEventListener("click", () => {
      teacherModal.classList.remove("active");
    });

    document.getElementById("teacherForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(e.target);
      const teachers = db.get("teachers");
      const newTeacher = {
        id: teachers.length ? Math.max(...teachers.map(t => t.id)) + 1 : 1,
        name: formData.get("teacherName"),
        phone: formData.get("phone"),
        email: formData.get("email"),
        specialization: formData.get("specialization"),
        salaryConfig: {
          base: parseFloat(formData.get("baseSalary")),
          perSession: parseFloat(formData.get("perSession"))
        }
      };
      db.addRecord("teachers", newTeacher);
      teacherModal.classList.remove("active");
      window.location.reload();
    });
  }
};
