import db from "../state.js";

export default {
  render() {
    const studentsCount = db.get("students").length;
    const teachersCount = db.get("teachers").length;
    const classesCount = db.get("classes").filter(c => c.status === "active").length;
    
    // Revenue calculations
    const payments = db.get("tuitionPayments");
    const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0);
    const formattedRevenue = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(totalRevenue);

    // Get schedules
    const schedules = db.get("schedules");
    const classes = db.get("classes");
    const rooms = db.get("rooms");

    const scheduleListHTML = schedules.map(sch => {
      const cls = classes.find(c => c.id === sch.classId) || {};
      const room = rooms.find(r => r.id === sch.roomId) || {};
      const dayNames = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
      const dayLabel = sch.dayOfWeek === 8 ? "Chủ Nhật" : `Thứ ${sch.dayOfWeek}`;
      return `
        <div class="schedule-item">
          <div class="schedule-time">${dayLabel} - ${sch.shift}</div>
          <div>
            <div style="font-weight: 600; color: var(--text-primary);">${cls.name || "N/A"}</div>
            <div style="font-size: 12px; color: var(--text-muted);">${room.name || "N/A"}</div>
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="stats-grid">
        <div class="stat-card glass-panel">
          <div class="stat-details">
            <h3>Tổng Học Viên</h3>
            <div class="value">${studentsCount}</div>
          </div>
          <div class="stat-icon icon-blue">
            <i data-lucide="users"></i>
          </div>
        </div>
        <div class="stat-card glass-panel">
          <div class="stat-details">
            <h3>Giáo Viên Đang Dạy</h3>
            <div class="value">${teachersCount}</div>
          </div>
          <div class="stat-icon icon-indigo">
            <i data-lucide="user-cog"></i>
          </div>
        </div>
        <div class="stat-card glass-panel">
          <div class="stat-details">
            <h3>Lớp Học Hoạt Động</h3>
            <div class="value">${classesCount}</div>
          </div>
          <div class="stat-icon icon-emerald">
            <i data-lucide="graduation-cap"></i>
          </div>
        </div>
        <div class="stat-card glass-panel">
          <div class="stat-details">
            <h3>Tổng Doanh Thu</h3>
            <div class="value" style="font-size: 20px;">${formattedRevenue}</div>
          </div>
          <div class="stat-icon icon-amber">
            <i data-lucide="dollar-sign"></i>
          </div>
        </div>
      </div>

      <div class="dashboard-grid">
        <div class="dashboard-card glass-panel">
          <div class="card-header">
            <h2 class="card-title">Doanh Thu & Chi Phí Vận Hành Hàng Tháng</h2>
          </div>
          <div class="chart-container">
            <canvas id="revenueExpensesChart"></canvas>
          </div>
        </div>

        <div class="dashboard-card glass-panel">
          <div class="card-header">
            <h2 class="card-title">Lịch Học Lớp Hiện Tại</h2>
          </div>
          <div style="display: flex; flex-direction: column; gap: 8px; max-height: 280px; overflow-y: auto;">
            ${scheduleListHTML || "<div style='color:var(--text-muted); padding:16px;'>Không có lịch học nào.</div>"}
          </div>
        </div>
      </div>
    `;
  },

  init() {
    // Render Chart using Chart.js
    const ctx = document.getElementById('revenueExpensesChart');
    if (!ctx) return;

    // Sum revenue payments and expenses
    const payments = db.get("tuitionPayments");
    const expenses = db.get("operatingExpenses");
    
    // Group by month
    const months = ["04/2026", "05/2026", "06/2026"];
    const revenueData = [6500000, 5200000, 0]; // Sample months distribution
    const expenseData = [0, 0, 19800000]; // June expenses

    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: months,
        datasets: [
          {
            label: 'Doanh thu học phí (VND)',
            data: [6500000, 5200000, 1200000],
            backgroundColor: '#3b82f6',
            borderRadius: 6,
          },
          {
            label: 'Chi phí vận hành (VND)',
            data: [2500000, 4000000, 19800000],
            backgroundColor: '#ef4444',
            borderRadius: 6,
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: {
              color: '#94a3b8',
              font: { family: 'Plus Jakarta Sans' }
            }
          }
        },
        scales: {
          x: {
            grid: { color: 'rgba(255, 255, 255, 0.05)' },
            ticks: { color: '#94a3b8' }
          },
          y: {
            grid: { color: 'rgba(255, 255, 255, 0.05)' },
            ticks: { color: '#94a3b8' }
          }
        }
      }
    });
  }
};
