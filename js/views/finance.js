import db from "../state.js";

export default {
  render() {
    const payments = db.get("tuitionPayments");
    const expenses = db.get("operatingExpenses");
    const students = db.get("students");
    const classes = db.get("classes");
    const teachers = db.get("teachers");

    // Student payments rows
    const paymentRows = payments.map(p => {
      const student = students.find(s => s.id === p.studentId) || { name: "N/A" };
      const cls = classes.find(c => c.id === p.classId) || { name: "N/A" };
      const amountFormatted = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(p.amount);
      return `
        <tr>
          <td><strong>${student.name}</strong></td>
          <td>${cls.name}</td>
          <td>${amountFormatted}</td>
          <td>${p.date}</td>
          <td><span class="badge badge-active" style="background:rgba(59,130,246,0.1)">${p.method.toUpperCase()}</span></td>
        </tr>
      `;
    }).join("");

    // Teacher salaries processing
    const salaryCalculationRows = teachers.map(t => {
      // Hardcode total session taught for demo: 8 sessions
      const sessions = 12;
      const baseSalary = t.salaryConfig.base;
      const perSession = t.salaryConfig.perSession;
      const totalAmount = baseSalary + (perSession * sessions);

      const baseFormatted = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(baseSalary);
      const perSessionFormatted = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(perSession);
      const totalFormatted = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(totalAmount);

      return `
        <tr>
          <td><strong>${t.name}</strong></td>
          <td>${baseFormatted}</td>
          <td>${sessions} buổi</td>
          <td>${perSessionFormatted}/buổi</td>
          <td><strong style="color:var(--success);">${totalFormatted}</strong></td>
          <td>
            <button class="btn btn-primary btn-sm payout-btn" data-name="${t.name}" data-amount="${totalFormatted}">
              <i data-lucide="wallet"></i> Chốt & Chi lương
            </button>
          </td>
        </tr>
      `;
    }).join("");

    // Operating expenses rows
    const expenseRows = expenses.map(e => {
      const amountFormatted = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(e.amount);
      return `
        <tr>
          <td><strong>${e.description}</strong></td>
          <td><span class="badge badge-pending">${e.category}</span></td>
          <td><strong style="color:var(--error);">${amountFormatted}</strong></td>
          <td>${e.date}</td>
        </tr>
      `;
    }).join("");

    const studentOptions = students.map(s => `<option value="${s.id}">${s.name}</option>`).join("");
    const classOptions = classes.map(c => `<option value="${c.id}">${c.name}</option>`).join("");

    return `
      <div class="glass-panel" style="padding: 24px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: center;">
        <div>
          <h2 style="font-size: 18px; font-weight: 700; margin-bottom: 4px;">Quản Lý Tài Chính & Lương</h2>
          <p style="font-size: 13px; color: var(--text-secondary);">Kiểm soát thu chi, đóng học phí của học sinh và quyết toán lương cho giáo viên.</p>
        </div>
        <div style="display:flex; gap:12px;">
          <button class="btn btn-secondary" id="recordExpenseBtn"><i data-lucide="minus-circle"></i> Ghi Nhận Chi Phí</button>
          <button class="btn btn-primary" id="recordPaymentBtn"><i data-lucide="plus-circle"></i> Thu Học Phí</button>
        </div>
      </div>

      <div class="quiz-types-tab" style="margin-bottom: 20px;">
        <button class="tab-btn active" id="tuitionTabBtn">Thu Học Phí</button>
        <button class="tab-btn" id="salaryTabBtn">Quyết Toán Lương GV</button>
        <button class="tab-btn" id="expenseTabBtn">Chi Phí Vận Hành</button>
      </div>

      <!-- Tuition Payments Section -->
      <div class="glass-panel custom-table-container" id="tuitionSection" style="padding: 16px;">
        <table class="custom-table">
          <thead>
            <tr>
              <th>Học Viên</th>
              <th>Lớp Học</th>
              <th>Số Tiền Đã Đóng</th>
              <th>Ngày Đóng</th>
              <th>Hình Thức</th>
            </tr>
          </thead>
          <tbody>
            ${paymentRows}
          </tbody>
        </table>
      </div>

      <!-- Salaries Section -->
      <div class="glass-panel custom-table-container" id="salariesSection" style="padding: 16px; display: none;">
        <table class="custom-table">
          <thead>
            <tr>
              <th>Giáo Viên</th>
              <th>Lương Cơ Bản</th>
              <th>Số Buổi Đã Dạy</th>
              <th>Đơn Giá</th>
              <th>Tổng Thu Nhập</th>
              <th>Thao Tác</th>
            </tr>
          </thead>
          <tbody>
            ${salaryCalculationRows}
          </tbody>
        </table>
      </div>

      <!-- Expenses Section -->
      <div class="glass-panel custom-table-container" id="expensesSection" style="padding: 16px; display: none;">
        <table class="custom-table">
          <thead>
            <tr>
              <th>Nội Dung Chi</th>
              <th>Danh Mục</th>
              <th>Số Tiền Chi</th>
              <th>Ngày Thực Hiện</th>
            </tr>
          </thead>
          <tbody>
            ${expenseRows}
          </tbody>
        </table>
      </div>

      <!-- Record Payment Modal -->
      <div class="modal-overlay" id="paymentModal">
        <div class="modal-box glass-panel">
          <h3 class="modal-title">Ghi Nhận Thu Học Phí</h3>
          <form id="paymentForm">
            <div class="form-group">
              <label>Học viên đóng phí</label>
              <select class="form-input" name="studentId" required>
                ${studentOptions}
              </select>
            </div>
            <div class="form-group">
              <label>Lớp học</label>
              <select class="form-input" name="classId" required>
                ${classOptions}
              </select>
            </div>
            <div class="form-group">
              <label>Số tiền đóng (VND)</label>
              <input type="number" class="form-input" name="amount" placeholder="Ví dụ: 3000000" required>
            </div>
            <div class="form-group">
              <label>Hình thức thanh toán</label>
              <select class="form-input" name="method" required>
                <option value="transfer">Chuyển khoản ngân hàng</option>
                <option value="cash">Tiền mặt</option>
                <option value="card">Quẹt thẻ</option>
              </select>
            </div>
            <div class="modal-actions">
              <button type="button" class="btn btn-secondary" id="closePaymentModal">Hủy</button>
              <button type="submit" class="btn btn-primary">Xác nhận thu</button>
            </div>
          </form>
        </div>
      </div>

      <!-- Record Expense Modal -->
      <div class="modal-overlay" id="expenseModal">
        <div class="modal-box glass-panel">
          <h3 class="modal-title">Ghi Nhận Chi Phí Vận Hành</h3>
          <form id="expenseForm">
            <div class="form-group">
              <label>Mô tả khoản chi</label>
              <input type="text" class="form-input" name="description" placeholder="Ví dụ: Mua giáo trình mới" required>
            </div>
            <div class="form-group">
              <label>Danh mục</label>
              <select class="form-input" name="category" required>
                <option value="Mặt bằng">Chi phí mặt bằng</option>
                <option value="Điện nước">Điện & Nước</option>
                <option value="Marketing">Marketing / Tuyển sinh</option>
                <option value="Giáo trình">Giáo trình & Thiết bị</option>
                <option value="Khác">Khác</option>
              </select>
            </div>
            <div class="form-group">
              <label>Số tiền chi (VND)</label>
              <input type="number" class="form-input" name="amount" placeholder="Ví dụ: 1500000" required>
            </div>
            <div class="modal-actions">
              <button type="button" class="btn btn-secondary" id="closeExpenseModal">Hủy</button>
              <button type="submit" class="btn btn-primary">Xác nhận chi</button>
            </div>
          </form>
        </div>
      </div>
    `;
  },

  init() {
    const tuitionTabBtn = document.getElementById("tuitionTabBtn");
    const salaryTabBtn = document.getElementById("salaryTabBtn");
    const expenseTabBtn = document.getElementById("expenseTabBtn");

    const tuitionSection = document.getElementById("tuitionSection");
    const salariesSection = document.getElementById("salariesSection");
    const expensesSection = document.getElementById("expensesSection");

    const paymentModal = document.getElementById("paymentModal");
    const expenseModal = document.getElementById("expenseModal");

    // Tab Switcher
    tuitionTabBtn?.addEventListener("click", () => {
      tuitionTabBtn.classList.add("active");
      salaryTabBtn.classList.remove("active");
      expenseTabBtn.classList.remove("active");
      tuitionSection.style.display = "block";
      salariesSection.style.display = "none";
      expensesSection.style.display = "none";
    });

    salaryTabBtn?.addEventListener("click", () => {
      salaryTabBtn.classList.add("active");
      tuitionTabBtn.classList.remove("active");
      expenseTabBtn.classList.remove("active");
      salariesSection.style.display = "block";
      tuitionSection.style.display = "none";
      expensesSection.style.display = "none";
    });

    expenseTabBtn?.addEventListener("click", () => {
      expenseTabBtn.classList.add("active");
      tuitionTabBtn.classList.remove("active");
      salaryTabBtn.classList.remove("active");
      expensesSection.style.display = "block";
      tuitionSection.style.display = "none";
      salariesSection.style.display = "none";
    });

    // Payout handler
    document.querySelectorAll(".payout-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const name = e.currentTarget.getAttribute("data-name");
        const amount = e.currentTarget.getAttribute("data-amount");
        alert(`Đã chốt bảng công và chi trả thành công ${amount} cho giáo viên ${name}!`);
      });
    });

    // Modals
    document.getElementById("recordPaymentBtn")?.addEventListener("click", () => {
      paymentModal.classList.add("active");
    });
    document.getElementById("closePaymentModal")?.addEventListener("click", () => {
      paymentModal.classList.remove("active");
    });

    document.getElementById("paymentForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(e.target);
      const payments = db.get("tuitionPayments");
      const newPayment = {
        id: payments.length ? Math.max(...payments.map(p => p.id)) + 1 : 1,
        studentId: parseInt(formData.get("studentId")),
        classId: parseInt(formData.get("classId")),
        amount: parseFloat(formData.get("amount")),
        date: new Date().toISOString().split("T")[0],
        method: formData.get("method")
      };
      db.addRecord("tuitionPayments", newPayment);
      paymentModal.classList.remove("active");
      window.location.reload();
    });

    // Expense Modals
    document.getElementById("recordExpenseBtn")?.addEventListener("click", () => {
      expenseModal.classList.add("active");
    });
    document.getElementById("closeExpenseModal")?.addEventListener("click", () => {
      expenseModal.classList.remove("active");
    });

    document.getElementById("expenseForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(e.target);
      const expensesList = db.get("operatingExpenses");
      const newExpense = {
        id: expensesList.length ? Math.max(...expensesList.map(ex => ex.id)) + 1 : 1,
        description: formData.get("description"),
        category: formData.get("category"),
        amount: parseFloat(formData.get("amount")),
        date: new Date().toISOString().split("T")[0]
      };
      db.addRecord("operatingExpenses", newExpense);
      expenseModal.classList.remove("active");
      window.location.reload();
    });
  }
};
