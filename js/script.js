// ==========================
// GLOBAL DATA (Mock Data)
// ==========================
const students = [
  { name: "Ali Khan", dept: "Computer Science", status: "Active", joined: "2026-04-20" },
  { name: "Sara Ahmed", dept: "Business Admin", status: "Active", joined: "2026-04-18" },
  { name: "Usman Tariq", dept: "Engineering", status: "Inactive", joined: "2026-04-15" }
];

const notices = [
  { title: "Midterm Exams Start", date: "April 28" },
  { title: "New Course Available: AI Basics", date: "April 22" }
];

// ==========================
// INIT
// ==========================
document.addEventListener("DOMContentLoaded", () => {
  setDate();
  animateStats();
  renderRecentStudents();
  renderNotices();
  setupNavigation();
  setupModal();
});

// ==========================
// DATE
// ==========================
function setDate() {
  const el = document.getElementById("currentDate");
  const today = new Date();
  el.textContent = today.toDateString();
}

// ==========================
// STATS COUNTER ANIMATION
// ==========================
function animateStats() {
  document.querySelectorAll(".stat-value").forEach(el => {
    let target = +el.dataset.count;
    let count = 0;
    let step = target / 50;

    const interval = setInterval(() => {
      count += step;
      if (count >= target) {
        el.textContent = target;
        clearInterval(interval);
      } else {
        el.textContent = Math.floor(count);
      }
    }, 20);
  });
}

// ==========================
// RECENT STUDENTS
// ==========================
function renderRecentStudents() {
  const tbody = document.getElementById("recentStudentsBody");
  tbody.innerHTML = "";

  students.forEach(s => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${s.name}</td>
      <td>${s.dept}</td>
      <td><span class="badge ${s.status === "Active" ? "green" : "red"}">${s.status}</span></td>
      <td>${s.joined}</td>
    `;
    tbody.appendChild(tr);
  });
}

// ==========================
// NOTICES
// ==========================
function renderNotices() {
  const container = document.getElementById("noticeList");
  container.innerHTML = "";

  notices.forEach(n => {
    const div = document.createElement("div");
    div.className = "notice-item";
    div.innerHTML = `
      <strong>${n.title}</strong>
      <span>${n.date}</span>
    `;
    container.appendChild(div);
  });
}

// ==========================
// PAGE NAVIGATION
// ==========================
function setupNavigation() {
  const buttons = document.querySelectorAll("[data-target]");
  const pages = document.querySelectorAll(".page");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.target;

      pages.forEach(p => p.classList.remove("active"));
      document.getElementById(`page-${target}`)?.classList.add("active");
    });
  });
}

// ==========================
// MODAL SYSTEM
// ==========================
function setupModal() {
  const overlay = document.getElementById("modalOverlay");
  const closeBtn = document.getElementById("modalClose");

  closeBtn.addEventListener("click", () => overlay.classList.remove("active"));

  window.openModal = (title, content) => {
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalBody").innerHTML = content;
    overlay.classList.add("active");
  };
}

// ==========================
// QUICK ACTION BUTTONS
// ==========================
document.querySelectorAll(".qa-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.target;

    if (target === "students") {
      openModal("Add Student", `
        <input placeholder="Name" class="form-input"/>
        <input placeholder="Department" class="form-input"/>
        <button class="primary-btn mt-16" onclick="showToast('Student Added')">Save</button>
      `);
    }

    if (target === "teachers") {
      openModal("Add Teacher", `
        <input placeholder="Name" class="form-input"/>
        <button class="primary-btn mt-16" onclick="showToast('Teacher Added')">Save</button>
      `);
    }

    if (target === "courses") {
      openModal("Add Course", `
        <input placeholder="Course Name" class="form-input"/>
        <button class="primary-btn mt-16" onclick="showToast('Course Added')">Save</button>
      `);
    }

    if (target === "announcements") {
      openModal("Post Notice", `
        <input placeholder="Title" class="form-input"/>
        <button class="primary-btn mt-16" onclick="showToast('Notice Posted')">Post</button>
      `);
    }
  });
});

// ==========================
// TOAST NOTIFICATION
// ==========================
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

// ==========================
// SEARCH FILTER (STUDENTS)
// ==========================
const searchInput = document.getElementById("studentSearchInput");

if (searchInput) {
  searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase();

    document.querySelectorAll("#studentsTableBody tr").forEach(row => {
      const text = row.innerText.toLowerCase();
      row.style.display = text.includes(value) ? "" : "none";
    });
  });
}

// ==========================
// SIMPLE CHARTS (Chart.js REQUIRED)
// ==========================
if (window.Chart) {
  const ctx = document.getElementById("enrollmentChart");

  if (ctx) {
    new Chart(ctx, {
      type: "bar",
      data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        datasets: [{
          label: "Enrollments",
          data: [50, 80, 120, 150, 180, 200],
          backgroundColor: "#6c63ff"
        }]
      }
    });
  }

  const donut = document.getElementById("donutChart");

  if (donut) {
    new Chart(donut, {
      type: "doughnut",
      data: {
        labels: ["CS", "Business", "Engineering"],
        datasets: [{
          data: [40, 30, 30],
          backgroundColor: ["#6c63ff", "#f59e0b", "#10b981"]
        }]
      }
    });
  }
}