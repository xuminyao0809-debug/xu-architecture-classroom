const cases = [
  {
    title: "赫尔辛基中央图书馆 Oodi",
    category: "公共文化",
    author: "ALA Architects",
    note: "适合讨论公共首层、城市客厅与大跨度木结构。",
    tags: ["公共性", "木结构", "城市界面"],
    height: 235,
    color: "linear-gradient(135deg, #8fb7b0, #345a62)"
  },
  {
    title: "金泽 21 世纪美术馆",
    category: "公共文化",
    author: "SANAA",
    note: "圆形平面将展览、游线和城市穿越关系变得清晰。",
    tags: ["游线", "透明性", "圆形平面"],
    height: 275,
    color: "linear-gradient(135deg, #b7c8d8, #3867a6)"
  },
  {
    title: "富山玻璃美术馆",
    category: "更新",
    author: "隈研吾",
    note: "城市更新中以中庭、木格栅和复合功能重塑公共空间。",
    tags: ["中庭", "更新", "材料"],
    height: 310,
    color: "linear-gradient(135deg, #d7a767, #7b4f2c)"
  },
  {
    title: "岐阜媒体中心",
    category: "公共文化",
    author: "伊东丰雄",
    note: "伞状屋顶和开放平面可用于剖面与结构整合分析。",
    tags: ["结构", "剖面", "开放平面"],
    height: 245,
    color: "linear-gradient(135deg, #d8d1bb, #647a3e)"
  },
  {
    title: "宁波历史博物馆",
    category: "更新",
    author: "王澍",
    note: "旧材料再利用与山形体量回应地方记忆。",
    tags: ["地域性", "材料再用", "体量"],
    height: 295,
    color: "linear-gradient(135deg, #c88f72, #533a32)"
  },
  {
    title: "深圳南头古城社区更新",
    category: "社区",
    author: "都市实践",
    note: "街巷尺度、混合功能和微更新方法适合低年级案例阅读。",
    tags: ["街巷", "微更新", "社区"],
    height: 260,
    color: "linear-gradient(135deg, #98a98a, #2f5b50)"
  },
  {
    title: "藤本壮介 House N",
    category: "小住宅",
    author: "Sou Fujimoto",
    note: "多层边界让学生理解内外、私密与公共的梯度。",
    tags: ["边界", "层次", "小住宅"],
    height: 325,
    color: "linear-gradient(135deg, #d9dde3, #6d7787)"
  },
  {
    title: "越后妻有里山博物馆",
    category: "公共文化",
    author: "MVRDV",
    note: "将场地、景观和展览经验整合为连续空间。",
    tags: ["景观", "场地", "体验"],
    height: 255,
    color: "linear-gradient(135deg, #9fc2a7, #386f4c)"
  },
  {
    title: "麻省理工 Simmons Hall",
    category: "校园",
    author: "Steven Holl",
    note: "宿舍类型中孔洞、共享空间与采光策略的典型案例。",
    tags: ["校园", "采光", "共享空间"],
    height: 285,
    color: "linear-gradient(135deg, #e6c15f, #b95a34)"
  }
];

const submissions = [
  { student: "林思雨", stage: "一草", title: "社区图书馆概念体块", desc: "入口广场与庭院关系初步建立", type: "JPG", preview: "linear-gradient(135deg, #426b69, #b6c7bd)" },
  { student: "陈亦航", stage: "一草", title: "校园展廊体量推敲", desc: "尝试用连续屋面组织展线", type: "PDF", preview: "linear-gradient(135deg, #3b5574, #b9c7d6)" },
  { student: "王若辰", stage: "二草", title: "社区中心平剖面", desc: "完善无障碍流线与活动室关系", type: "PDF", preview: "linear-gradient(135deg, #7b654b, #dbc29b)" },
  { student: "赵安琪", stage: "三草", title: "文化驿站节点详图", desc: "补充遮阳、排水和栏杆构造", type: "DWG", preview: "linear-gradient(135deg, #4f6f44, #c4d0a5)" },
  { student: "许嘉木", stage: "正图", title: "滨水书屋最终图纸", desc: "总平、平立剖、效果图整合", type: "PDF", preview: "linear-gradient(135deg, #255b66, #94b8c0)" },
  { student: "李南希", stage: "模型照片", title: "1:200 场地模型", desc: "补充街巷尺度和建筑入口关系", type: "IMG", preview: "linear-gradient(135deg, #9c563e, #e4b58e)" },
  { student: "周明朗", stage: "案例PPT", title: "Oodi 图书馆案例阅读", desc: "提炼剖面公共性与结构策略", type: "PPT", preview: "linear-gradient(135deg, #2b4f62, #d7ad69)" }
];

const prompts = [
  "这个案例如何通过剖面组织公共性？请用一张分析图回应。",
  "如果把这个案例放到你的场地，最值得借鉴的空间策略是什么？",
  "请找出一个平面与立面互相支持的设计决定。",
  "这个案例的入口、灰空间和核心功能如何形成递进？"
];

const demoUsers = [
  { account: "teacher", password: "123456", name: "教师演示账号", role: "teacher" },
  { account: "student", password: "123456", name: "学生演示账号", role: "student" }
];

const authScreen = document.querySelector("#authScreen");
const authMessage = document.querySelector("#authMessage");
const loginForm = document.querySelector("#loginForm");
const registerForm = document.querySelector("#registerForm");
const currentRole = document.querySelector("#currentRole");
const currentUser = document.querySelector("#currentUser");
let authMode = "login";
let authRole = "teacher";

const caseGrid = document.querySelector("#caseGrid");
const searchInput = document.querySelector("#searchInput");
const chips = document.querySelectorAll(".chip");
const caseCount = document.querySelector("#caseCount");
const uploadCount = document.querySelector("#uploadCount");
const stageTitle = document.querySelector("#stageTitle");
const submissionList = document.querySelector("#submissionList");
const studentSearch = document.querySelector("#studentSearch");
let activeFilter = "all";
let activeStage = "一草";

function getStoredUsers() {
  return JSON.parse(localStorage.getItem("archUsers") || "[]");
}

function setStoredUsers(users) {
  localStorage.setItem("archUsers", JSON.stringify(users));
}

function setCurrentUser(user) {
  localStorage.setItem("archCurrentUser", JSON.stringify(user));
  applyUser(user);
  window.location.hash = "dashboard";
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem("archCurrentUser") || "null");
}

function applyUser(user) {
  if (!user) {
    document.body.classList.add("auth-locked");
    document.body.classList.remove("role-teacher", "role-student");
    authScreen.classList.remove("hidden");
    return;
  }

  document.body.classList.remove("auth-locked", "role-teacher", "role-student");
  document.body.classList.add(`role-${user.role}`);
  authScreen.classList.add("hidden");
  currentRole.textContent = user.role === "teacher" ? "教师端" : "学生端";
  currentUser.textContent = user.name || user.account;
}

function findUser(account, role) {
  const users = [...demoUsers, ...getStoredUsers()];
  return users.find((user) => user.account === account && user.role === role);
}

function switchAuthMode(mode) {
  authMode = mode;
  document.querySelectorAll("[data-auth-mode]").forEach((button) => {
    button.classList.toggle("active", button.dataset.authMode === mode);
  });
  loginForm.classList.toggle("hidden", mode !== "login");
  registerForm.classList.toggle("hidden", mode !== "register");
  authMessage.textContent = "";
  if (mode === "login") {
    fillDemoLogin();
  }
}

function switchAuthRole(role) {
  authRole = role;
  document.querySelectorAll("[data-auth-role]").forEach((button) => {
    button.classList.toggle("active", button.dataset.authRole === role);
  });
  authMessage.textContent = role === "teacher" ? "当前选择：教师端" : "当前选择：学生端";
  if (authMode === "login") {
    fillDemoLogin();
  }
}

function fillDemoLogin() {
  const accountInput = loginForm.elements.account;
  const passwordInput = loginForm.elements.password;
  accountInput.value = authRole === "teacher" ? "teacher" : "student";
  passwordInput.value = "123456";
}

function renderCases() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = cases.filter((item) => {
    const hitFilter = activeFilter === "all" || item.category === activeFilter || item.tags.includes(activeFilter);
    const text = `${item.title}${item.category}${item.author}${item.note}${item.tags.join("")}`.toLowerCase();
    return hitFilter && text.includes(query);
  });

  caseGrid.innerHTML = filtered.map((item, index) => `
    <article class="case-card" style="--art-h:${item.height}px;--art-bg:${item.color};--skew:${index % 2 ? "-5deg" : "5deg"}">
      <div class="case-art ${item.image ? "has-image" : ""}" aria-hidden="true">
        ${item.image ? `<img src="${item.image}" alt="${item.title}">` : ""}
      </div>
      <div class="case-body">
        <div class="case-meta">
          <span>${item.category}</span>
          <span>${item.author}</span>
        </div>
        <h3>${item.title}</h3>
        <p>${item.note}</p>
        <div class="tags">${item.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
        <div class="case-actions">
          <button type="button" data-save="${item.title}">收藏</button>
          <small>${12 + index * 3} 条笔记</small>
        </div>
      </div>
    </article>
  `).join("");

  caseCount.textContent = filtered.length;
}

function renderSubmissions() {
  const query = studentSearch.value.trim().toLowerCase();
  const filtered = submissions.filter((item) => {
    return item.stage === activeStage && item.student.toLowerCase().includes(query);
  });

  stageTitle.textContent = `${activeStage}提交`;
  submissionList.innerHTML = filtered.length ? filtered.map((item) => `
    <article class="submission">
      <div class="submission-preview" style="--preview:${item.preview}">
        ${item.image ? `<img src="${item.image}" alt="${item.title}">` : item.type}
      </div>
      <div class="submission-info">
        <strong>${item.student}</strong>
        <span>${item.title}</span>
        <span>${item.desc}</span>
      </div>
    </article>
  `).join("") : `
    <article class="submission empty">
      <div class="submission-preview" style="--preview:linear-gradient(135deg, #9b9b8e, #ded8cc)">＋</div>
      <div class="submission-info">
        <strong>暂无提交</strong>
        <span>切换阶段或上传新的作业档案。</span>
      </div>
    </article>
  `;
}

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((item) => item.classList.remove("active"));
    chip.classList.add("active");
    activeFilter = chip.dataset.filter;
    renderCases();
  });
});

document.querySelectorAll("[data-auth-mode]").forEach((button) => {
  button.addEventListener("click", () => switchAuthMode(button.dataset.authMode));
});

document.querySelectorAll("[data-auth-role]").forEach((button) => {
  button.addEventListener("click", () => switchAuthRole(button.dataset.authRole));
});

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(loginForm);
  const account = String(data.get("account")).trim() || (authRole === "teacher" ? "teacher" : "student");
  const password = String(data.get("password")) || "123456";
  const user = findUser(account, authRole);

  if (!user || user.password !== password) {
    authMessage.textContent = "账号、密码或端口不匹配，请检查后再试。";
    return;
  }

  setCurrentUser({ account: user.account, name: user.name, role: user.role });
  loginForm.reset();
});

registerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(registerForm);
  const user = {
    name: String(data.get("name")).trim(),
    account: String(data.get("account")).trim(),
    password: String(data.get("password")),
    role: authRole
  };

  if (findUser(user.account, user.role)) {
    authMessage.textContent = "这个账号在当前端口已存在，请换一个账号。";
    return;
  }

  const users = getStoredUsers();
  users.push(user);
  setStoredUsers(users);
  setCurrentUser({ account: user.account, name: user.name, role: user.role });
  switchAuthMode("login");
  registerForm.reset();
});

document.querySelector("#logoutButton").addEventListener("click", () => {
  localStorage.removeItem("archCurrentUser");
  applyUser(null);
});

document.querySelectorAll(".stage").forEach((stage) => {
  stage.addEventListener("click", () => {
    document.querySelectorAll(".stage").forEach((item) => item.classList.remove("active"));
    stage.classList.add("active");
    activeStage = stage.dataset.stage;
    renderSubmissions();
  });
});

searchInput.addEventListener("input", renderCases);
studentSearch.addEventListener("input", renderSubmissions);

document.querySelector("#shufflePrompt").addEventListener("click", () => {
  const current = document.querySelector("#discussionPrompt").textContent;
  const next = prompts.find((item) => item !== current) || prompts[0];
  document.querySelector("#discussionPrompt").textContent = next;
});

document.querySelectorAll(".tag-cloud button").forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.toggle("active");
  });
});

const caseDialog = document.querySelector("#caseDialog");
const uploadDialog = document.querySelector("#uploadDialog");
document.querySelector("#openCaseForm").addEventListener("click", () => caseDialog.showModal());
document.querySelector("#openUpload").addEventListener("click", () => {
  const user = getCurrentUser();
  const studentInput = document.querySelector("#uploadForm [name='student']");
  if (user && user.role === "student" && studentInput && !studentInput.value) {
    studentInput.value = user.name || user.account;
  }
  uploadDialog.showModal();
});
document.querySelectorAll(".close").forEach((button) => {
  button.addEventListener("click", () => {
    button.closest("dialog").close("cancel");
  });
});

document.querySelector("#caseForm").addEventListener("submit", (event) => {
  const data = new FormData(event.target);
  const image = data.get("image");
  cases.unshift({
    title: data.get("title"),
    category: data.get("category"),
    author: "课程共建",
    note: data.get("note") || "由师生共同补充的课程案例。",
    tags: String(data.get("tags") || "新案例").split(/[,，]/).map((tag) => tag.trim()).filter(Boolean),
    height: 250,
    color: "linear-gradient(135deg, #507a7a, #c7a167)",
    image: image && image.type && image.type.startsWith("image/") ? URL.createObjectURL(image) : ""
  });
  event.target.reset();
  renderCases();
});

document.querySelector("#uploadForm").addEventListener("submit", (event) => {
  const data = new FormData(event.target);
  const file = data.get("file");
  const item = {
    student: data.get("student"),
    stage: data.get("stage"),
    title: file && file.name ? file.name : `${data.get("stage")}作业`,
    desc: data.get("desc") || "学生上传的过程档案。",
    type: file && file.name ? file.name.split(".").pop().slice(0, 4).toUpperCase() : "FILE",
    preview: "linear-gradient(135deg, #3f6f62, #d9b778)"
  };

  if (file && file.type && file.type.startsWith("image/")) {
    item.image = URL.createObjectURL(file);
  }

  submissions.unshift(item);
  activeStage = item.stage;
  document.querySelectorAll(".stage").forEach((stage) => {
    stage.classList.toggle("active", stage.dataset.stage === activeStage);
  });
  uploadCount.textContent = Number(uploadCount.textContent) + 1;
  event.target.reset();
  renderSubmissions();
});

function buildAiAdvice(stage, text) {
  const focus = {
    "一草": "先判断概念是否能被场地、功能和体块同时支撑。",
    "二草": "重点核对平面效率、剖面关系和核心流线是否互相矛盾。",
    "三草": "进入构造、材料、立面开口和节点尺度的整合。",
    "正图": "检查图纸叙事顺序、表达一致性和关键空间是否被清楚呈现。",
    "模型照片": "观察体量比例、入口可读性和场地边界是否成立。",
    "案例PPT": "从案例中提炼可迁移策略，而不是只记录项目信息。"
  };

  const hasCourtyard = /庭院|院/.test(text);
  const hasEntry = /入口|门厅/.test(text);
  const hasSection = /剖面|高差|竖向/.test(text);
  const suggestions = [
    focus[stage],
    hasEntry ? "入口已经被提出，下一步请画出从城市界面到核心空间的三段式路径。" : "建议补一张入口分析图，明确谁从哪里进入、在哪里停留。",
    hasCourtyard ? "庭院可以作为组织空间的核心，请比较围合、半围合和穿越三种关系。" : "可寻找一个共享空间作为组织核心，避免房间只是并列排布。",
    hasSection ? "剖面问题已出现，请把采光、结构和公共性放在同一张剖面图里检查。" : "建议增加一张关键剖面，验证空间层次是否只停留在平面。"
  ];

  return suggestions;
}

document.querySelector("#runAi").addEventListener("click", () => {
  const stage = document.querySelector("#aiStage").value;
  const text = document.querySelector("#aiInput").value.trim();
  const result = document.querySelector("#aiResult");
  const suggestions = buildAiAdvice(stage, text);

  result.innerHTML = `
    <strong>${stage}分析</strong>
    <p>${suggestions.map((item, index) => `${index + 1}. ${item}`).join("<br>")}</p>
  `;
});

renderCases();
renderSubmissions();
applyUser(getCurrentUser());
