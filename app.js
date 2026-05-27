const datasets = {
  today: {
    hero: "2,84 tỷ",
    delta: "Tăng 9,6% so với hôm qua",
    revenue: "2,84 tỷ",
    orders: "4.218",
    delivery: "96,4%",
    stock: "38",
    chart: [320, 410, 360, 520, 610, 590, 780],
    labels: ["06h", "09h", "12h", "15h", "18h", "20h", "22h"],
  },
  week: {
    hero: "9,76 tỷ",
    delta: "Tăng 11,2% so với tuần trước",
    revenue: "9,76 tỷ",
    orders: "18.604",
    delivery: "95,8%",
    stock: "51",
    chart: [920, 1180, 1040, 1360, 1510, 1720, 1980],
    labels: ["T2", "T3", "T4", "T5", "T6", "T7", "CN"],
  },
  month: {
    hero: "18,42 tỷ",
    delta: "Tăng 12,8% so với tháng trước",
    revenue: "18,42 tỷ",
    orders: "74.920",
    delivery: "96,1%",
    stock: "72",
    chart: [3200, 4100, 3900, 4700, 5300, 6100, 6800],
    labels: [
      "Tuần 1",
      "Tuần 2",
      "Tuần 3",
      "Tuần 4",
      "Tuần 5",
      "Tuần 6",
      "Tuần 7",
    ],
  },
};

const branchMultiplier = {
  all: 1,
  hcm: 0.48,
  dn: 0.22,
  ct: 0.18,
};

const categories = [
  { name: "Rau củ tươi", value: 82, color: "#20b879" },
  { name: "Thịt cá trứng", value: 74, color: "#1f6feb" },
  { name: "Sữa và đồ uống", value: 68, color: "#ffd447" },
  { name: "Hóa phẩm gia đình", value: 51, color: "#ff826d" },
];

const orders = [
  {
    id: "BHX-24918",
    customer: "Nguyễn Minh Anh",
    branch: "Quận 7",
    value: "684.000đ",
    status: "Đã giao",
    type: "done",
  },
  {
    id: "BHX-24917",
    customer: "Trần Quốc Huy",
    branch: "Thủ Đức",
    value: "1.240.000đ",
    status: "Đang soạn",
    type: "processing",
  },
  {
    id: "BHX-24916",
    customer: "Lê Phương Mai",
    branch: "Hải Châu",
    value: "428.000đ",
    status: "Đang giao",
    type: "processing",
  },
  {
    id: "BHX-24915",
    customer: "Phạm Gia Bảo",
    branch: "Ninh Kiều",
    value: "936.000đ",
    status: "Trễ hẹn",
    type: "delayed",
  },
  {
    id: "BHX-24914",
    customer: "Đỗ Hoàng Nam",
    branch: "Bình Tân",
    value: "352.000đ",
    status: "Đã giao",
    type: "done",
  },
];

const inventory = [
  { name: "Cải thìa VietGAP", sku: "RAU-CT-01", stock: 18, level: "low" },
  {
    name: "Sữa tươi không đường 1L",
    sku: "SUA-TH-12",
    stock: 26,
    level: "medium",
  },
  { name: "Trứng gà hộp 10 quả", sku: "TRG-GA-10", stock: 14, level: "low" },
  {
    name: "Nước giặt hương hoa 3.6kg",
    sku: "HPA-NG-36",
    stock: 31,
    level: "medium",
  },
];

const state = {
  range: "today",
  branch: "all",
  compactChart: false,
  powerBIReport: null,
};

const formatNumber = (value) =>
  new Intl.NumberFormat("vi-VN").format(Math.round(value));

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(
    () => toast.classList.remove("show"),
    2200,
  );
}

function renderMetrics() {
  const data = datasets[state.range];
  const factor = branchMultiplier[state.branch];
  document.getElementById("heroRevenue").textContent =
    state.branch === "all"
      ? data.hero
      : `${(parseFloat(data.hero.replace(",", ".")) * factor).toFixed(2).replace(".", ",")} tỷ`;
  document.getElementById("heroDelta").textContent = data.delta;
  document.getElementById("revenueMetric").textContent =
    document.getElementById("heroRevenue").textContent;
  document.getElementById("orderMetric").textContent =
    state.branch === "all"
      ? data.orders
      : formatNumber(Number(data.orders.replace(".", "")) * factor);
  document.getElementById("deliveryMetric").textContent = data.delivery;
  document.getElementById("stockMetric").textContent =
    state.branch === "all"
      ? data.stock
      : formatNumber(Number(data.stock) * factor);
}

function renderChart() {
  const chart = document.getElementById("barChart");
  const data = datasets[state.range];
  const factor = branchMultiplier[state.branch];
  const values = data.chart.map((value) => value * factor);
  const max = Math.max(...values);
  chart.innerHTML = values
    .map((value, index) => {
      const height = state.compactChart
        ? 34 + (value / max) * 54
        : 24 + (value / max) * 176;
      return `
      <div class="bar-item">
        <div class="bar" style="height:${height}px" data-value="${formatNumber(value)}tr"></div>
        <div class="bar-label">${data.labels[index]}</div>
      </div>
    `;
    })
    .join("");
}

function renderCategories() {
  const list = document.getElementById("categoryList");
  list.innerHTML = categories
    .map(
      (item) => `
    <div class="category-row">
      <div class="category-meta">
        <strong>${item.name}</strong>
        <span>${item.value}%</span>
      </div>
      <div class="progress-track">
        <div class="progress-bar" style="width:${item.value}%; background:${item.color}"></div>
      </div>
    </div>
  `,
    )
    .join("");
}

function renderOrders(items = orders) {
  const tbody = document.getElementById("ordersBody");
  tbody.innerHTML = items
    .map(
      (order) => `
    <tr>
      <td><strong>${order.id}</strong></td>
      <td>${order.customer}</td>
      <td>${order.branch}</td>
      <td>${order.value}</td>
      <td><span class="status ${order.type}">${order.status}</span></td>
    </tr>
  `,
    )
    .join("");
}

function renderInventory() {
  const list = document.getElementById("inventoryList");
  list.innerHTML = inventory
    .map(
      (item) => `
    <div class="inventory-row">
      <div>
        <strong>${item.name}</strong>
        <span>${item.sku}</span>
      </div>
      <span class="stock-pill ${item.level}">${item.stock} còn</span>
    </div>
  `,
    )
    .join("");
}

function renderAll() {
  renderMetrics();
  renderChart();
  renderCategories();
  renderOrders();
  renderInventory();
}

function hasPowerBIConfig(config) {
  return Boolean(
    config?.iframeSrc ||
    (config?.accessToken && config?.embedUrl && config?.reportId),
  );
}

async function embedPowerBIReport() {
  let emptyState = document.getElementById("powerBIEmpty");
  const embedContainer = document.getElementById("embedContainer");
  const configValues = window.POWER_BI_CONFIG || {};

  if (!embedContainer) {
    return;
  }

  if (!emptyState) {
    emptyState = document.createElement("div");
    emptyState.id = "powerBIEmpty";
    emptyState.className = "powerbi-empty";
    emptyState.innerHTML = `
      <strong>Chưa có cấu hình Power BI</strong>
      <span>Mở file powerbi-config.js và điền iframeSrc hoặc embed token.</span>
    `;
    embedContainer.appendChild(emptyState);
  }

  if (configValues.iframeSrc) {
    embedContainer.replaceChildren();
    const iframe = document.createElement("iframe");
    iframe.title = configValues.iframeTitle || "Power BI Report";
    iframe.src = configValues.iframeSrc;
    iframe.width = "100%";
    iframe.height = "100%";
    iframe.frameBorder = "0";
    iframe.allowFullscreen = true;
    embedContainer.appendChild(iframe);
    return;
  }

  if (!window.powerbi || !window["powerbi-client"]) {
    emptyState.innerHTML = `
      <strong>Không tải được Power BI SDK</strong>
      <span>Hãy kiểm tra kết nối mạng hoặc đường dẫn CDN powerbi-client.</span>
    `;
    emptyState.style.display = "grid";
    return;
  }

  if (!hasPowerBIConfig(configValues)) {
    emptyState.style.display = "grid";
    return;
  }

  emptyState.style.display = "none";

  const models = window["powerbi-client"].models;
  const reportLoaded = new Promise((resolve) => {
    state.loadedResolve = resolve;
  });
  const reportRendered = new Promise((resolve) => {
    state.renderedResolve = resolve;
  });

  const embedConfig = {
    type: "report",
    tokenType:
      configValues.tokenType === "0"
        ? models.TokenType.Aad
        : models.TokenType.Embed,
    accessToken: configValues.accessToken,
    embedUrl: configValues.embedUrl,
    id: configValues.reportId,
    permissions: models.Permissions.All,
    settings: {
      panes: {
        filters: {
          visible: true,
        },
        pageNavigation: {
          visible: true,
        },
      },
      bars: {
        statusBar: {
          visible: true,
        },
      },
    },
  };

  window.powerbi.reset(embedContainer);
  state.powerBIReport = window.powerbi.embed(embedContainer, embedConfig);

  state.powerBIReport.off("loaded");
  state.powerBIReport.on("loaded", () => {
    state.loadedResolve();
    state.powerBIReport.off("loaded");
    showToast("Power BI report đã tải xong");
  });

  state.powerBIReport.off("error");
  state.powerBIReport.on("error", (event) => {
    console.error(event.detail);
    showToast("Power BI report đang gặp lỗi cấu hình");
  });

  state.powerBIReport.off("rendered");
  state.powerBIReport.on("rendered", () => {
    state.renderedResolve();
    state.powerBIReport.off("rendered");
  });

  await reportLoaded;
  await reportRendered;
}

document.querySelectorAll(".segment").forEach((button) => {
  button.addEventListener("click", () => {
    document
      .querySelectorAll(".segment")
      .forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    state.range = button.dataset.range;
    renderAll();
  });
});

document.querySelectorAll(".nav-item").forEach((button) => {
  button.addEventListener("click", () => {
    document
      .querySelectorAll(".nav-item")
      .forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    showToast(`Đang xem mục ${button.textContent.trim()}`);
  });
});

document.getElementById("branchSelect").addEventListener("change", (event) => {
  state.branch = event.target.value;
  renderAll();
});

document.getElementById("toggleChartBtn").addEventListener("click", () => {
  state.compactChart = !state.compactChart;
  renderChart();
});

document.getElementById("refreshBtn").addEventListener("click", () => {
  renderAll();
  showToast("Dữ liệu dashboard đã được làm mới");
});

document.getElementById("reloadPowerBIBtn").addEventListener("click", () => {
  embedPowerBIReport();
});

document.getElementById("exportBtn").addEventListener("click", () => {
  const rows = orders.map(
    (order) =>
      `${order.id},${order.customer},${order.branch},${order.value},${order.status}`,
  );
  const csv = ["Ma don,Khach hang,Chi nhanh,Gia tri,Trang thai", ...rows].join(
    "\n",
  );
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "don-hang-bhx.csv";
  link.click();
  URL.revokeObjectURL(url);
  showToast("Đã tạo file CSV đơn hàng");
});

document.getElementById("searchInput").addEventListener("input", (event) => {
  const keyword = event.target.value.trim().toLowerCase();
  const filtered = orders.filter((order) => {
    return [order.id, order.customer, order.branch, order.status].some(
      (value) => value.toLowerCase().includes(keyword),
    );
  });
  renderOrders(filtered);
});

renderAll();
embedPowerBIReport();
