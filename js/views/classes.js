import db from "../state.js";

export default {
  render() {
    const classes = db.get("classes");
    const teachers = db.get("teachers");
    const rooms = db.get("rooms");
    const classStudents = db.get("classStudents");
    const students = db.get("students");

    const classRows = classes.map(cls => {
      const teacher = teachers.find(t => t.id === cls.teacherId) || { name: "Chưa phân công" };
      const room = rooms.find(r => r.id === cls.roomId) || { name: "Chưa phân công" };
      const studentCount = classStudents.filter(cs => cs.classId === cls.id).length;
      const feeFormatted = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(cls.fee);

      return `
        <tr>
          <td><strong>${cls.name}</strong></td>
          <td>${teacher.name}</td>
          <td>${room.name}</td>
          <td><span class="badge badge-active">${studentCount} Học viên</span></td>
          <td>${feeFormatted}</td>
          <td><span class="badge ${cls.status === 'active' ? 'badge-active' : 'badge-pending'}">${cls.status}</span></td>
          <td>
            <button class="btn btn-secondary btn-sm enroll-btn" data-id="${cls.id}"><i data-lucide="user-plus"></i> Ghi danh</button>
          </td>
        </tr>
      `;
    }).join("");

    const studentOptions = students.map(s => `<option value="${s.id}">${s.name}</option>`).join("");
    const teacherOptions = teachers.map(t => `<option value="${t.id}">${t.name}</option>`).join("");
    const roomOptions = rooms.map(r => `<option value="${r.id}">${r.name}</option>`).join("");

    return `
      <div class="glass-panel" style="padding: 24px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: center;">
        <div>
          <h2 style="font-size: 18px; font-weight: 700; margin-bottom: 4px;">Danh Sách Lớp Học</h2>
          <p style="font-size: 13px; color: var(--text-secondary);">Quản lý lớp học, phân công giáo viên và ghi danh học sinh mới.</p>
        </div>
        <button class="btn btn-primary" id="addClassBtn"><i data-lucide="plus"></i> Thêm Lớp Mới</button>
      </div>

      <div class="glass-panel custom-table-container" style="padding: 16px;">
        <table class="custom-table">
          <thead>
            <tr>
              <th>Tên Lớp</th>
              <th>Giáo Viên</th>
              <th>Phòng Học</th>
              <th>Sĩ Số</th>
              <th>Học Phí</th>
              <th>Trạng Thái</th>
              <th>Thao Tác</th>
            </tr>
          </thead>
          <tbody>
            ${classRows || "<tr><td colspan='7' style='text-align:center;'>Không có lớp học nào.</td></tr>"}
          </tbody>
        </table>
      </div>

      <!-- Add Class Modal -->
      <div class="modal-overlay" id="classModal">
        <div class="modal-box glass-panel">
          <h3 class="modal-title">Thêm Lớp Học Mới</h3>
          <form id="classForm">
            <div class="form-group">
              <label>Tên lớp học</label>
              <input type="text" class="form-input" name="className" placeholder="Ví dụ: TOEFL Target 80+" required>
            </div>
            <div class="form-group">
              <label>Học phí (VND)</label>
              <input type="number" class="form-input" name="classFee" placeholder="Ví dụ: 3500000" required>
            </div>
            <div class="form-group">
              <label>Số buổi học</label>
              <input type="number" class="form-input" name="totalSessions" placeholder="Ví dụ: 24" required>
            </div>
            <div class="form-group">
              <label>Giáo viên giảng dạy</label>
              <select class="form-input" name="teacherId" required>
                ${teacherOptions}
              </select>
            </div>
            <div class="form-group">
              <label>Phòng học</label>
              <select class="form-input" name="roomId" required>
                ${roomOptions}
              </select>
            </div>
            <div class="modal-actions">
              <button type="button" class="btn btn-secondary" id="closeClassModal">Hủy</button>
              <button type="submit" class="btn btn-primary">Lưu lớp học</button>
            </div>
          </form>
        </div>
      </div>

      <!-- Enroll Modal -->
      <div class="modal-overlay" id="enrollModal">
        <div class="modal-box glass-panel">
          <h3 class="modal-title">Ghi Danh Học Viên Vào Lớp</h3>
          <form id="enrollForm">
            <input type="hidden" name="classId" id="enrollClassId">
            <div class="form-group">
              <label>Chọn học viên</label>
              <select class="form-input" name="studentId" required>
                ${studentOptions}
              </select>
            </div>
            <div class="form-group">
              <label>Ngày nhập học</label>
              <input type="date" class="form-input" name="enrollDate" value="${new Date().toISOString().split('T')[0]}" required>
            </div>
            <div class="modal-actions">
              <button type="button" class="btn btn-secondary" id="closeEnrollModal">Hủy</button>
              <button type="submit" class="btn btn-primary">Xác nhận ghi danh</button>
            </div>
          </form>
        </div>
      </div>
    `;
  },

  init() {
    const classModal = document.getElementById("classModal");
    const enrollModal = document.getElementById("enrollModal");

    // Add Class
    document.getElementById("addClassBtn")?.addEventListener("click", () => {
      classModal.classList.add("active");
    });
    document.getElementById("closeClassModal")?.addEventListener("click", () => {
      classModal.classList.remove("active");
    });

    document.getElementById("classForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(e.target);
      const classes = db.get("classes");
      const newClass = {
        id: classes.length ? Math.max(...classes.map(c => c.id)) + 1 : 1,
        name: formData.get("className"),
        fee: parseFloat(formData.get("classFee")),
        totalSessions: parseInt(formData.get("totalSessions")),
        status: "active",
        teacherId: parseInt(formData.get("teacherId")),
        tutorId: null,
        roomId: parseInt(formData.get("roomId"))
      };
      db.addRecord("classes", newClass);
      classModal.classList.remove("active");
      window.location.reload();
    });

    // Enroll Student
    document.querySelectorAll(".enroll-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const classId = e.currentTarget.getAttribute("data-id");
        document.getElementById("enrollClassId").value = classId;
        enrollModal.classList.add("active");
      });
    });

    document.getElementById("closeEnrollModal")?.addEventListener("click", () => {
      enrollModal.classList.remove("active");
    });

    document.getElementById("enrollForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(e.target);
      const newEnrollment = {
        classId: parseInt(formData.get("classId")),
        studentId: parseInt(formData.get("studentId")),
        enrollDate: formData.get("enrollDate"),
        status: "studying"
      };

      const enrollments = db.get("classStudents");
      // Check duplicate
      const duplicate = enrollments.find(e => e.classId === newEnrollment.classId && e.studentId === newEnrollment.studentId);
      if (duplicate) {
        alert("Học sinh này đã ghi danh vào lớp rồi!");
        return;
      }

      db.addRecord("classStudents", newEnrollment);
      enrollModal.classList.remove("active");
      window.location.reload();
    });
  }
};
