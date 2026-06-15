import dashboardView from "./views/dashboard.js";
import classesView from "./views/classes.js";
import usersView from "./views/users.js";
import financeView from "./views/finance.js";
import quizzesView from "./views/quizzes.js";

const routes = {
  dashboard: dashboardView,
  classes: classesView,
  users: usersView,
  finance: financeView,
  quizzes: quizzesView
};

export class Router {
  constructor() {
    this.container = document.getElementById("dynamicPageContent");
    this.pageTitle = document.getElementById("activePageTitle");
  }

  navigate(routeKey) {
    const view = routes[routeKey] || dashboardView;
    
    // Update active nav state
    document.querySelectorAll(".nav-item").forEach(item => {
      item.classList.remove("active");
      if (item.getAttribute("data-route") === routeKey) {
        item.classList.add("active");
      }
    });

    // Update Page Header Title
    if (this.pageTitle) {
      const titles = {
        dashboard: "Bảng Điều Khiển Tổng Quan",
        classes: "Quản Lý Lớp Học & Ghi Danh",
        users: "Quản Lý Học Viên & Giáo Viên",
        finance: "Học Phí, Lương & Chi Phí Vận Hành",
        quizzes: "Kho Học Tập & Bài Tập Tương Tác"
      };
      this.pageTitle.textContent = titles[routeKey] || "Hệ thống quản lý trung tâm";
    }

    // Render View & Init interactions
    if (this.container) {
      this.container.innerHTML = view.render();
      view.init();
      if (typeof lucide !== 'undefined') {
        lucide.createIcons();
      }
    }
  }
}

export const router = new Router();
export default router;
