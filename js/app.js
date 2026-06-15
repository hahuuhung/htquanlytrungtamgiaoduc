import router from "./router.js";
import db from "./state.js";

document.addEventListener("DOMContentLoaded", () => {
  // Initialize initial route (default to dashboard)
  router.navigate("dashboard");

  // Navigation click listeners
  document.querySelectorAll(".nav-item").forEach(item => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      const route = item.getAttribute("data-route");
      router.navigate(route);
    });
  });

  // Branch Selector change listener
  const branchSelect = document.getElementById("branchSelect");
  if (branchSelect) {
    // Populate branch select
    const branches = db.get("branches");
    branchSelect.innerHTML = branches.map(b => `
      <option value="${b.id}" ${b.id === db.get("currentBranchId") ? "selected" : ""}>${b.name}</option>
    `).join("");

    branchSelect.addEventListener("change", (e) => {
      const selectedBranchId = parseInt(e.target.value);
      const data = db.data;
      data.currentBranchId = selectedBranchId;
      db.save();
      alert(`Đã chuyển đổi sang cơ sở: ${branches.find(b => b.id === selectedBranchId).name}`);
      window.location.reload();
    });
  }
});
