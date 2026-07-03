const STORAGE_KEY = "demeu-requests";
const AUDIT_KEY = "demeu-audit";

const statuses = [
  "Черновик",
  "Отправлена",
  "Новая",
  "На проверке",
  "Требует доработки",
  "На комиссии",
  "Одобрена",
  "Отклонена",
  "Выплачена",
];

const seedRequests = [
  {
    id: 1,
    number: "2026-145",
    date: "2026-03-05",
    employeeId: "18420",
    fullName: "Иванов Иван Иванович",
    position: "Инженер",
    department: "Служба эксплуатации",
    branch: "Алматы",
    experience: "6 лет",
    category: "Лечение",
    description: "Оплата медицинских услуг и лекарств.",
    expenseDescription: "Медицинские услуги",
    claimedAmount: 320000,
    confirmedAmount: 300000,
    regulationAmount: 250000,
    payoutAmount: 250000,
    status: "Одобрена",
    decision: "Одобрить выплату",
    note: "Документы проверены",
    documents: ["Служебная записка.pdf", "Справка клиники.pdf"],
    comments: ["Сумма подтверждена частично."],
  },
  {
    id: 2,
    number: "2026-146",
    date: "2026-03-14",
    employeeId: "20311",
    fullName: "Смагулова Алия Ерлановна",
    position: "Бухгалтер",
    department: "Финансовый отдел",
    branch: "Астана",
    experience: "3 года",
    category: "Рождение ребенка",
    description: "Материальная помощь в связи с рождением ребенка.",
    expenseDescription: "Единовременная помощь",
    claimedAmount: 180000,
    confirmedAmount: 180000,
    regulationAmount: 180000,
    payoutAmount: 180000,
    status: "Выплачена",
    decision: "Выплата произведена",
    note: "Приказ сформирован",
    documents: ["Свидетельство о рождении.jpg"],
    comments: ["Уведомление отправлено сотруднику."],
  },
  {
    id: 3,
    number: "2026-151",
    date: "2026-04-02",
    employeeId: "15102",
    fullName: "Петров Петр Сергеевич",
    position: "Мастер участка",
    department: "Производственный участок",
    branch: "Кызылорда",
    experience: "11 лет",
    category: "Чрезвычайная ситуация",
    description: "Повреждение имущества после аварийной ситуации.",
    expenseDescription: "Восстановительные работы",
    claimedAmount: 540000,
    confirmedAmount: 0,
    regulationAmount: 0,
    payoutAmount: 0,
    status: "На проверке",
    decision: "Ожидает проверки",
    note: "Нужно проверить фото и акт",
    documents: ["Акт обследования.docx", "Фото ущерба.png"],
    comments: ["Запрошено подтверждение расходов."],
  },
  {
    id: 4,
    number: "2026-158",
    date: "2026-05-20",
    employeeId: "11880",
    fullName: "Ким Марина Викторовна",
    position: "Специалист HR",
    department: "Управление персоналом",
    branch: "Шымкент",
    experience: "2 года",
    category: "Иные случаи",
    description: "Заявка требует уточнения основания.",
    expenseDescription: "Расходы на поддержку семьи",
    claimedAmount: 210000,
    confirmedAmount: 0,
    regulationAmount: 0,
    payoutAmount: 0,
    status: "Требует доработки",
    decision: "Вернуть на доработку",
    note: "Не хватает подтверждающих документов",
    documents: ["Заявление.pdf"],
    comments: ["Добавьте документы, подтверждающие расходы."],
  },
  {
    id: 5,
    number: "2026-162",
    date: "2026-06-03",
    employeeId: "22107",
    fullName: "Нурланов Ермек Талгатович",
    position: "Ведущий инженер",
    department: "Служба связи",
    branch: "Актобе",
    experience: "8 лет",
    category: "Смерть близкого родственника",
    description: "Материальная помощь в связи со смертью близкого родственника.",
    expenseDescription: "Ритуальные расходы",
    claimedAmount: 400000,
    confirmedAmount: 400000,
    regulationAmount: 350000,
    payoutAmount: 350000,
    status: "На комиссии",
    decision: "На рассмотрении",
    note: "Повестка комиссии",
    documents: ["Свидетельство.pdf", "Чеки.xlsx"],
    comments: ["Передано членам комиссии."],
  },
  {
    id: 6,
    number: "2026-170",
    date: "2026-07-01",
    employeeId: "19340",
    fullName: "Ахметова Динара Муратовна",
    position: "Экономист",
    department: "Плановый отдел",
    branch: "Алматы",
    experience: "5 лет",
    category: "Лечение",
    description: "Компенсация расходов на лечение.",
    expenseDescription: "Диагностика и препараты",
    claimedAmount: 260000,
    confirmedAmount: 0,
    regulationAmount: 0,
    payoutAmount: 0,
    status: "Новая",
    decision: "Не рассмотрено",
    note: "",
    documents: ["Выписка.pdf"],
    comments: [],
  },
];

const seedAudit = [
  auditRecord("Администратор", "Изменил сумму выплаты по заявке №2026-145", "2026-03-05T10:15:00"),
  auditRecord("Комиссия", "Передала заявку №2026-162 на рассмотрение", "2026-06-05T15:30:00"),
  auditRecord("Система", "Отправила уведомление по заявке №2026-158", "2026-05-21T09:20:00"),
];

let requests = load(STORAGE_KEY, seedRequests);
let auditLog = load(AUDIT_KEY, seedAudit);
let activeRole = "admin";
let filtersReady = false;

const views = {
  dashboard: "Обзор программы",
  create: "Новая заявка",
  registry: "Реестр заявок",
  reports: "Отчеты",
  audit: "Журнал действий",
};

document.addEventListener("DOMContentLoaded", () => {
  bindNavigation();
  bindForm();
  bindFilters();
  bindDialog();
  bindRole();
  renderAll();
});

function load(key, fallback) {
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : fallback;
}

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
  localStorage.setItem(AUDIT_KEY, JSON.stringify(auditLog));
}

function auditRecord(user, action, date = new Date().toISOString()) {
  return { user, action, date };
}

function addAudit(action) {
  const user = activeRole === "employee" ? "Работник" : activeRole === "commission" ? "Комиссия" : "Администратор";
  auditLog.unshift(auditRecord(user, action));
  save();
}

function bindNavigation() {
  document.querySelectorAll("[data-view], [data-view-link]").forEach((button) => {
    button.addEventListener("click", () => showView(button.dataset.view || button.dataset.viewLink));
  });
}

function showView(view) {
  document.querySelectorAll(".view").forEach((section) => section.classList.remove("active"));
  document.querySelectorAll(".nav-item").forEach((item) => item.classList.toggle("active", item.dataset.view === view));
  document.getElementById(view).classList.add("active");
  document.getElementById("pageTitle").textContent = views[view];
}

function bindRole() {
  document.getElementById("roleSelect").addEventListener("change", (event) => {
    activeRole = event.target.value;
    const names = {
      employee: ["Работник", "Подача и просмотр своих заявок"],
      admin: ["Администратор", "Полный доступ"],
      commission: ["Член комиссии", "Решения и комментарии"],
    };
    document.getElementById("userName").textContent = names[activeRole][0];
    document.getElementById("userRole").textContent = names[activeRole][1];
    renderRegistry();
    showToast(`Включена роль: ${names[activeRole][0]}`);
  });

  document.getElementById("notifyButton").addEventListener("click", () => {
    showToast('Ваша заявка №2026-145 переведена в статус "Одобрена".');
  });
}

function bindForm() {
  const form = document.getElementById("requestForm");
  const fileInput = document.getElementById("scanDocuments");
  fileInput.addEventListener("change", () => renderFilePreview(fileInput.files));

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!fileInput.files.length) {
      showToast("Прикрепите скан-копии документов перед отправкой заявки");
      return;
    }
    createRequest(new FormData(form), "Новая");
    form.reset();
    renderFilePreview([]);
    showView("registry");
  });

  document.getElementById("saveDraft").addEventListener("click", () => {
    createRequest(new FormData(form), "Черновик");
    form.reset();
    renderFilePreview([]);
    showToast("Черновик сохранен");
  });
}

function renderFilePreview(files) {
  const preview = document.getElementById("filePreview");
  const list = [...files];
  if (!list.length) {
    preview.innerHTML = "<span>Файлы пока не выбраны</span>";
    return;
  }

  preview.innerHTML = list
    .map(
      (file) => `
      <div class="file-item">
        <strong>${file.name}</strong>
        <small>${formatFileSize(file.size)}</small>
      </div>`
    )
    .join("");
}

function createRequest(formData, status) {
  const nextId = Math.max(...requests.map((item) => item.id), 0) + 1;
  const nextNumber = `2026-${String(170 + nextId).padStart(3, "0")}`;
  const docs = [...formData.getAll("documents")]
    .filter((file) => file && file.name)
    .map((file) => file.name);

  const request = {
    id: nextId,
    number: nextNumber,
    date: new Date().toISOString().slice(0, 10),
    employeeId: formData.get("employeeId"),
    fullName: formData.get("fullName"),
    position: formData.get("position"),
    department: formData.get("department"),
    branch: formData.get("branch"),
    experience: formData.get("experience"),
    category: formData.get("category"),
    description: formData.get("description"),
    expenseDescription: formData.get("expenseDescription"),
    claimedAmount: Number(formData.get("claimedAmount")) || 0,
    confirmedAmount: 0,
    regulationAmount: 0,
    payoutAmount: 0,
    status,
    decision: status === "Черновик" ? "Не отправлено" : "Не рассмотрено",
    note: "",
    documents: docs.length ? docs : ["Документы не приложены"],
    comments: [],
  };

  requests.unshift(request);
  addAudit(`${status === "Черновик" ? "Сохранен черновик" : "Создана заявка"} №${request.number}`);
  save();
  filtersReady = false;
  renderAll();
  showToast(status === "Черновик" ? "Черновик сохранен" : `Заявка №${request.number} отправлена`);
}

function bindFilters() {
  ["branchFilter", "departmentFilter", "categoryFilter", "statusFilter", "yearFilter", "monthFilter"].forEach((id) => {
    document.getElementById(id).addEventListener("change", renderRegistry);
  });
  document.getElementById("globalSearch").addEventListener("input", renderRegistry);
  document.getElementById("resetFilters").addEventListener("click", () => {
    document.querySelectorAll(".filters select").forEach((select) => (select.value = ""));
    document.getElementById("globalSearch").value = "";
    renderRegistry();
  });
  document.getElementById("exportButton").addEventListener("click", exportRegistry);
}

function renderAll() {
  renderDashboard();
  renderReports();
  renderAudit();
  renderRegistry();
}

function filteredRequests() {
  const query = document.getElementById("globalSearch").value.trim().toLowerCase();
  const branch = document.getElementById("branchFilter").value;
  const department = document.getElementById("departmentFilter").value;
  const category = document.getElementById("categoryFilter").value;
  const status = document.getElementById("statusFilter").value;
  const year = document.getElementById("yearFilter").value;
  const month = document.getElementById("monthFilter").value;

  return requests.filter((item) => {
    const searchable = `${item.fullName} ${item.employeeId} ${item.department} ${item.category} ${item.number} ${item.status}`.toLowerCase();
    const date = new Date(`${item.date}T00:00:00`);
    return (
      (!query || searchable.includes(query)) &&
      (!branch || item.branch === branch) &&
      (!department || item.department === department) &&
      (!category || item.category === category) &&
      (!status || item.status === status) &&
      (!year || String(date.getFullYear()) === year) &&
      (!month || String(date.getMonth() + 1).padStart(2, "0") === month)
    );
  });
}

function renderDashboard() {
  document.getElementById("newCount").textContent = requests.filter((item) => item.status === "Новая").length;
  document.getElementById("reviewedCount").textContent = requests.filter((item) => ["Одобрена", "Отклонена", "Выплачена"].includes(item.status)).length;
  document.getElementById("revisionCount").textContent = requests.filter((item) => item.status === "Требует доработки").length;
  document.getElementById("totalPay").textContent = money(sum(requests, "payoutAmount"));
  renderBars("branchBars", groupCount(requests, "branch"));
  renderBars("categoryBars", groupCount(requests, "category"));
  renderAudit("recentAudit", 4);
}

function renderBars(targetId, data) {
  const target = document.getElementById(targetId);
  const max = Math.max(...data.map((item) => item.count), 1);
  target.innerHTML = data
    .map(
      (item) => `
      <div class="bar-row">
        <header><span>${item.label}</span><strong>${item.count}</strong></header>
        <div class="bar-track"><div class="bar-fill" style="width:${(item.count / max) * 100}%"></div></div>
      </div>`
    )
    .join("");
}

function renderRegistry() {
  if (!filtersReady) {
    fillFilter("branchFilter", unique("branch"));
    fillFilter("departmentFilter", unique("department"));
    fillFilter("categoryFilter", unique("category"));
    fillFilter("statusFilter", statuses);
    fillFilter("yearFilter", [...new Set(requests.map((item) => item.date.slice(0, 4)))]);
    fillFilter("monthFilter", ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"]);
    filtersReady = true;
  }

  const rows = filteredRequests();
  document.getElementById("requestRows").innerHTML = rows
    .map(
      (item, index) => `
      <tr data-id="${item.id}">
        <td>${index + 1}</td>
        <td><strong>${item.number}</strong></td>
        <td>${formatDate(item.date)}</td>
        <td>${item.employeeId}</td>
        <td>${item.fullName}</td>
        <td>${item.department}</td>
        <td>${item.branch}</td>
        <td>${item.category}</td>
        <td>${money(item.claimedAmount)}</td>
        <td>${money(item.payoutAmount)}</td>
        <td>${statusBadge(item.status)}</td>
        <td>${item.decision}</td>
      </tr>`
    )
    .join("");

  document.querySelectorAll("#requestRows tr").forEach((row) => {
    row.addEventListener("click", () => openRequest(Number(row.dataset.id)));
  });
}

function fillFilter(id, values) {
  const select = document.getElementById(id);
  const first = select.firstElementChild.outerHTML;
  select.innerHTML = first + values.map((value) => `<option value="${value}">${value}</option>`).join("");
}

function unique(key) {
  return [...new Set(requests.map((item) => item[key]))].sort();
}

function renderReports() {
  const byMonth = requests.reduce((acc, item) => {
    const month = item.date.slice(0, 7);
    acc[month] = (acc[month] || 0) + item.payoutAmount;
    return acc;
  }, {});
  document.getElementById("monthlyReport").innerHTML = Object.entries(byMonth)
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([month, value]) => `<div class="report-item"><span>${month}</span><strong>${money(value)}</strong></div>`)
    .join("");
}

function renderAudit(targetId = "auditRows", limit = auditLog.length) {
  const target = document.getElementById(targetId);
  if (!target) return;
  target.innerHTML = auditLog
    .slice(0, limit)
    .map(
      (item) => `
      <div class="activity-item">
        <time>${formatDateTime(item.date)}</time>
        <div><strong>${item.user}</strong><br>${item.action}</div>
      </div>`
    )
    .join("");
}

function bindDialog() {
  document.getElementById("closeDialog").addEventListener("click", () => document.getElementById("requestDialog").close());
}

function openRequest(id) {
  const request = requests.find((item) => item.id === id);
  if (!request) return;

  document.getElementById("dialogTitle").textContent = `№${request.number}`;
  document.getElementById("dialogBody").innerHTML = `
    <div class="detail-grid">
      <section class="panel">
        <div class="panel-head"><h2>Личные данные</h2>${statusBadge(request.status)}</div>
        <div class="info-list">
          ${info("ФИО", request.fullName)}
          ${info("Табельный номер", request.employeeId)}
          ${info("Должность", request.position)}
          ${info("Подразделение", request.department)}
          ${info("Дислокация", request.branch)}
          ${info("Стаж", request.experience)}
        </div>
      </section>
      <section class="panel">
        <div class="panel-head"><h2>Финансы</h2></div>
        <div class="info-list">
          ${info("Представленные расходы", money(request.claimedAmount))}
          ${info("Подтвержденные расходы", money(request.confirmedAmount))}
          ${info("Согласно положению", money(request.regulationAmount))}
          ${info("Сумма к выплате", money(request.payoutAmount))}
        </div>
      </section>
      <section class="panel">
        <div class="panel-head"><h2>Описание и документы</h2></div>
        <p>${request.description}</p>
        <p><strong>Расходы:</strong> ${request.expenseDescription}</p>
        <div class="documents">${request.documents.map((doc) => `<span class="document">${doc}</span>`).join("")}</div>
      </section>
      <section class="panel">
        <div class="panel-head"><h2>Проверка заявки</h2></div>
        ${reviewControls(request)}
      </section>
      <section class="panel wide">
        <div class="panel-head"><h2>История, комментарии, решение комиссии</h2></div>
        <div class="activity-list">
          <div class="activity-item"><time>${formatDate(request.date)}</time><div><strong>Система</strong><br>Заявка зарегистрирована.</div></div>
          ${request.comments.map((comment) => `<div class="activity-item"><time>Комментарий</time><div>${comment}</div></div>`).join("")}
          <div class="activity-item"><time>Решение</time><div>${request.decision || "Не рассмотрено"}</div></div>
        </div>
      </section>
    </div>
  `;

  document.querySelectorAll("[data-status-action]").forEach((button) => {
    button.addEventListener("click", () => updateRequestStatus(id, button.dataset.statusAction));
  });
  document.getElementById("saveReview")?.addEventListener("click", () => saveReview(id));
  document.getElementById("requestDialog").showModal();
}

function reviewControls(request) {
  const canReview = activeRole !== "employee";
  if (!canReview) {
    return `<p>Работник может просматривать статус, документы и комментарии по своей заявке.</p>`;
  }

  return `
    <div class="review-box">
      <label>Подтвержденные расходы<input id="confirmedInput" type="number" value="${request.confirmedAmount}" /></label>
      <label>Сумма к выплате<input id="payoutInput" type="number" value="${request.payoutAmount}" /></label>
      <label>Комментарий<textarea id="commentInput" rows="3" placeholder="Комментарий для истории заявки"></textarea></label>
      <button id="saveReview" class="secondary">Сохранить проверку</button>
      <div class="actions">
        <button class="secondary" data-status-action="Требует доработки">Вернуть</button>
        <button class="secondary" data-status-action="Отклонена">Отклонить</button>
        <button data-status-action="Одобрена">Одобрить</button>
      </div>
    </div>`;
}

function saveReview(id) {
  const request = requests.find((item) => item.id === id);
  request.confirmedAmount = Number(document.getElementById("confirmedInput").value) || 0;
  request.payoutAmount = Number(document.getElementById("payoutInput").value) || 0;
  request.regulationAmount = request.payoutAmount;
  const comment = document.getElementById("commentInput").value.trim();
  if (comment) request.comments.push(comment);
  addAudit(`Обновлена проверка заявки №${request.number}`);
  save();
  renderAll();
  openRequest(id);
  showToast("Проверка сохранена");
}

function updateRequestStatus(id, status) {
  const request = requests.find((item) => item.id === id);
  request.status = status;
  request.decision = status === "Одобрена" ? "Одобрить выплату" : status === "Отклонена" ? "Отклонить заявку" : "Вернуть на доработку";
  addAudit(`Заявка №${request.number} переведена в статус "${status}"`);
  save();
  renderAll();
  openRequest(id);
  showToast(`Уведомление: заявка №${request.number} переведена в статус "${status}"`);
}

function exportRegistry() {
  const headers = [
    "№",
    "Номер заявки",
    "Дата подачи",
    "Табельный номер",
    "ФИО",
    "Должность",
    "Подразделение",
    "Дислокация",
    "Категория",
    "Описание",
    "Представленные расходы",
    "Подтвержденные расходы",
    "Согласно положению",
    "Сумма к выплате",
    "Статус",
    "Решение комиссии",
    "Примечание",
  ];

  const csvRows = [
    headers,
    ...filteredRequests().map((item, index) => [
      index + 1,
      item.number,
      item.date,
      item.employeeId,
      item.fullName,
      item.position,
      item.department,
      item.branch,
      item.category,
      item.description,
      item.claimedAmount,
      item.confirmedAmount,
      item.regulationAmount,
      item.payoutAmount,
      item.status,
      item.decision,
      item.note,
    ]),
  ];

  const csv = csvRows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(";")).join("\n");
  const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "demeu-register.csv";
  link.click();
  URL.revokeObjectURL(link.href);
  addAudit("Выполнен экспорт реестра в Excel");
  renderAudit();
  showToast("Реестр экспортирован");
}

function info(label, value) {
  return `<div><span>${label}</span><strong>${value || "—"}</strong></div>`;
}

function statusBadge(status) {
  const className = {
    "Одобрена": "approved",
    "Выплачена": "paid",
    "Отклонена": "rejected",
    "На проверке": "review",
    "На комиссии": "commission",
    "Требует доработки": "revision",
  }[status] || "";
  return `<span class="status ${className}">${status}</span>`;
}

function groupCount(items, key) {
  const result = items.reduce((acc, item) => {
    acc[item[key]] = (acc[item[key]] || 0) + 1;
    return acc;
  }, {});
  return Object.entries(result)
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count);
}

function sum(items, key) {
  return items.reduce((total, item) => total + (Number(item[key]) || 0), 0);
}

function money(value) {
  return `${Number(value || 0).toLocaleString("ru-RU")} ₸`;
}

function formatFileSize(bytes) {
  if (!bytes) return "0 КБ";
  const units = ["Б", "КБ", "МБ", "ГБ"];
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const value = bytes / 1024 ** index;
  return `${value.toFixed(index ? 1 : 0)} ${units[index]}`;
}

function formatDate(value) {
  return new Date(`${value}T00:00:00`).toLocaleDateString("ru-RU");
}

function formatDateTime(value) {
  return new Date(value).toLocaleString("ru-RU", { dateStyle: "short", timeStyle: "short" });
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}
