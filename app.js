(() => {
  "use strict";

  const STORAGE_KEY = "estor_alat_tulis_state_v1";

  /* =========================================================
     ROLE CONFIG & INITIAL SEED DATA
     ========================================================= */
  const ROLE_INFO = {
    peminjam: {
      chip: "TAHAP 1: PEMINJAM",
      title: "Portal Peminjaman Alat Tulis & Peralatan",
      desc: "Semak baki stok masa nyata, pilih barang ke dalam borang permohonan, dan pantau status kelulusan serta pemulangan anda.",
      actions: [
        { label: "Lihat Pinjaman Saya", action: "goto-my-loans", variant: "btn-outline" },
      ],
    },
    pelulus: {
      chip: "TAHAP 2: PELULUS PEMINJAMAN",
      title: "Panel Semakan & Kelulusan Peminjaman",
      desc: "Semak justifikasi permohonan dan baki stok semasa. Kelulusan akan menempah dan menolak stok tersedia secara automatik.",
      actions: [
        { label: "Peti Masuk Kelulusan", action: "goto-approver-queue", variant: "btn-primary" },
      ],
    },
    penjaga: {
      chip: "TAHAP 3: PENJAGA STOR",
      title: "Pusat Kawalan Inventori, Serahan & Kerosakan Stor",
      desc: "Tambah barang baharu, tambah stok, urus kaunter serahan dan pemulangan, serta rekod barang rosak dengan penolakan stok automatik.",
      actions: [
        { label: "+ Tambah Barang Baharu", action: "open-add-item", variant: "btn-primary" },
        { label: "Lapor Barang Rosak", action: "open-damage-modal", variant: "btn-danger-outline" },
      ],
    },
  };

  const STATUS_META = {
    MENUNGGU_KELULUSAN: { label: "Menunggu Kelulusan", badge: "badge-warning" },
    DILULUSKAN: { label: "Diluluskan (Sedia Diambil)", badge: "badge-info" },
    DIPINJAM: { label: "Sedang Dipinjam", badge: "badge-accent" },
    DIPULANGKAN: { label: "Selesai / Dipulangkan", badge: "badge-success" },
    DITOLAK: { label: "Ditolak", badge: "badge-danger" },
    DIBATALKAN: { label: "Dibatalkan", badge: "badge-neutral" },
  };

  function todayOffset(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString().slice(0, 10);
  }

  function nowIso() {
    return new Date().toISOString();
  }

  function createSeedState() {
    const profiles = [
      { id: "USR-01", name: "Aina Farhana", dept: "Unit Pentadbiran", role: "peminjam", phone: "012-3456781" },
      { id: "USR-02", name: "Syafiq Danial", dept: "Unit Latihan & Kurikulum", role: "peminjam", phone: "013-9823410" },
      { id: "USR-03", name: "En. Hazim Razak", dept: "Ketua Bahagian Operasi", role: "pelulus", phone: "Samb. 102" },
      { id: "USR-04", name: "Pn. Siti Mariam", dept: "Stor Alat Tulis Utama", role: "penjaga", phone: "Samb. 118" },
    ];

    const items = [
      {
        id: "ITM-001",
        sku: "ICT-001",
        name: "Projektor LCD Epson EB-X51",
        category: "Peralatan ICT & AV",
        type: "peralatan",
        unit: "Unit",
        stokTersedia: 4,
        stokDitempah: 1,
        stokDipinjam: 1,
        stokRosak: 0,
        stokLupus: 0,
        minStock: 2,
        location: "Kabinet Berkunci A-01",
        notes: "Lengkap bersama kabel HDMI, kabel kuasa dan alat kawalan jauh.",
      },
      {
        id: "ITM-002",
        sku: "ICT-002",
        name: "Mikrofon Tanpa Wayar Dual Set",
        category: "Peralatan ICT & AV",
        type: "peralatan",
        unit: "Set",
        stokTersedia: 3,
        stokDitempah: 0,
        stokDipinjam: 1,
        stokRosak: 1,
        stokLupus: 0,
        minStock: 2,
        location: "Kabinet Berkunci A-02",
        notes: "Gunakan bateri AA baharu sebelum acara bermula.",
      },
      {
        id: "ITM-003",
        sku: "PP-004",
        name: "Mesin Laminating A3/A4 Heavy Duty",
        category: "Peralatan Pejabat",
        type: "peralatan",
        unit: "Unit",
        stokTersedia: 2,
        stokDitempah: 0,
        stokDipinjam: 0,
        stokRosak: 0,
        stokLupus: 0,
        minStock: 1,
        location: "Rak B-03",
        notes: "Pastikan suis dipadam selepas 15 minit penyejukan.",
      },
      {
        id: "ITM-004",
        sku: "PP-008",
        name: "Mesin Pengokot Besar (Heavy Duty Stapler)",
        category: "Peralatan Pejabat",
        type: "peralatan",
        unit: "Unit",
        stokTersedia: 5,
        stokDitempah: 0,
        stokDipinjam: 0,
        stokRosak: 0,
        stokLupus: 0,
        minStock: 2,
        location: "Rak B-01",
        notes: "Sesuai untuk penjilidan buku program sehingga 100 helaian.",
      },
      {
        id: "ITM-005",
        sku: "AT-010",
        name: "Pen Marker Papan Putih (Set 4 Warna)",
        category: "Alat Tulis",
        type: "bekalan",
        unit: "Set",
        stokTersedia: 24,
        stokDitempah: 2,
        stokDipinjam: 0,
        stokRosak: 0,
        stokLupus: 6,
        minStock: 8,
        location: "Rak C-01",
        notes: "Hitam, Biru, Merah dan Hijau (Habis Guna).",
      },
      {
        id: "ITM-006",
        sku: "KF-002",
        name: "Kertas A4 80gsm IK Yellow",
        category: "Kertas & Fail",
        type: "bekalan",
        unit: "Rim",
        stokTersedia: 18,
        stokDitempah: 0,
        stokDipinjam: 0,
        stokRosak: 0,
        stokLupus: 12,
        minStock: 10,
        location: "Palet D-01",
        notes: "500 helaian setiap rim.",
      },
      {
        id: "ITM-007",
        sku: "PP-011",
        name: "Kabel Sambungan Kuasa 5-Meter (Extension)",
        category: "Peralatan Pejabat",
        type: "peralatan",
        unit: "Unit",
        stokTersedia: 1,
        stokDitempah: 0,
        stokDipinjam: 2,
        stokRosak: 0,
        stokLupus: 0,
        minStock: 2,
        location: "Rak B-05",
        notes: "Dilengkapi pelindung lonjakan kuasa (surge protector).",
      },
      {
        id: "ITM-008",
        sku: "AT-015",
        name: "Gunting Pejabat Keluli Tahan Karat",
        category: "Alat Tulis",
        type: "peralatan",
        unit: "Unit",
        stokTersedia: 10,
        stokDitempah: 0,
        stokDipinjam: 0,
        stokRosak: 0,
        stokLupus: 0,
        minStock: 3,
        location: "Laci C-04",
        notes: "Saiz 8 inci untuk kegunaan bengkel dan pejabat.",
      },
    ];

    const loans = [
      {
        id: "PNJ-2026-001",
        borrowerId: "USR-01",
        borrowerName: "Aina Farhana",
        borrowerDept: "Unit Pentadbiran",
        borrowerPhone: "012-3456781",
        startDate: todayOffset(-2),
        returnDate: todayOffset(1),
        purpose: "Taklimat Pengurusan Rekod Jabatan",
        location: "Bilik Mesyuarat Utama",
        notes: "Perlukan peralatan sebelum jam 9 pagi.",
        status: "DIPINJAM",
        createdAt: todayOffset(-3) + "T09:15:00.000Z",
        approvedBy: "En. Hazim Razak",
        approvedAt: todayOffset(-3) + "T11:20:00.000Z",
        approverRemark: "Diluluskan untuk taklimat rasmi unit.",
        handedOverBy: "Pn. Siti Mariam",
        handedOverAt: todayOffset(-2) + "T08:30:00.000Z",
        returnedAt: null,
        returnSummary: null,
        items: [
          {
            itemId: "ITM-001",
            sku: "ICT-001",
            name: "Projektor LCD Epson EB-X51",
            unit: "Unit",
            type: "peralatan",
            qtyRequested: 1,
            qtyApproved: 1,
          },
          {
            itemId: "ITM-002",
            sku: "ICT-002",
            name: "Mikrofon Tanpa Wayar Dual Set",
            unit: "Set",
            type: "peralatan",
            qtyRequested: 1,
            qtyApproved: 1,
          },
        ],
      },
      {
        id: "PNJ-2026-002",
        borrowerId: "USR-02",
        borrowerName: "Syafiq Danial",
        borrowerDept: "Unit Latihan & Kurikulum",
        borrowerPhone: "013-9823410",
        startDate: todayOffset(0),
        returnDate: todayOffset(2),
        purpose: "Bengkel Pemantapan Pedagogi",
        location: "Dewan Kuliah 2",
        notes: "Akan diambil di kaunter stor petang ini.",
        status: "DILULUSKAN",
        createdAt: todayOffset(-1) + "T14:00:00.000Z",
        approvedBy: "En. Hazim Razak",
        approvedAt: todayOffset(-1) + "T16:10:00.000Z",
        approverRemark: "Diluluskan. Sila tuntut di kaunter stor.",
        handedOverBy: null,
        handedOverAt: null,
        returnedAt: null,
        returnSummary: null,
        items: [
          {
            itemId: "ITM-001",
            sku: "ICT-001",
            name: "Projektor LCD Epson EB-X51",
            unit: "Unit",
            type: "peralatan",
            qtyRequested: 1,
            qtyApproved: 1,
          },
          {
            itemId: "ITM-005",
            sku: "AT-010",
            name: "Pen Marker Papan Putih (Set 4 Warna)",
            unit: "Set",
            type: "bekalan",
            qtyRequested: 2,
            qtyApproved: 2,
          },
        ],
      },
      {
        id: "PNJ-2026-003",
        borrowerId: "USR-01",
        borrowerName: "Aina Farhana",
        borrowerDept: "Unit Pentadbiran",
        borrowerPhone: "012-3456781",
        startDate: todayOffset(1),
        returnDate: todayOffset(4),
        purpose: "Penyediaan Fail Audit Dalaman",
        location: "Bilik Gerakan Pentadbiran",
        notes: "Mohon kelulusan segera untuk persiapan dokumen.",
        status: "MENUNGGU_KELULUSAN",
        createdAt: todayOffset(0) + "T08:10:00.000Z",
        approvedBy: null,
        approvedAt: null,
        approverRemark: "",
        handedOverBy: null,
        handedOverAt: null,
        returnedAt: null,
        returnSummary: null,
        items: [
          {
            itemId: "ITM-004",
            sku: "PP-008",
            name: "Mesin Pengokot Besar (Heavy Duty Stapler)",
            unit: "Unit",
            type: "peralatan",
            qtyRequested: 2,
            qtyApproved: 0,
          },
          {
            itemId: "ITM-006",
            sku: "KF-002",
            name: "Kertas A4 80gsm IK Yellow",
            unit: "Rim",
            type: "bekalan",
            qtyRequested: 3,
            qtyApproved: 0,
          },
        ],
      },
    ];

    const damageRecords = [
      {
        id: "RSK-2026-001",
        itemId: "ITM-002",
        sku: "ICT-002",
        itemName: "Mikrofon Tanpa Wayar Dual Set",
        qty: 1,
        source: "Pemeriksaan Berkala Stor",
        relatedLoanId: null,
        relatedPerson: "Pn. Siti Mariam",
        reason: "Penerima isyarat audio terputus-putus dan port antena longgar.",
        status: "ROSAK",
        createdAt: todayOffset(-4) + "T10:30:00.000Z",
      },
    ];

    const ledger = [
      {
        id: "LOG-001",
        timestamp: todayOffset(-4) + "T10:30:00.000Z",
        type: "TOLAK_ROSAK",
        itemId: "ITM-002",
        sku: "ICT-002",
        itemName: "Mikrofon Tanpa Wayar Dual Set",
        deltaAvailable: -1,
        balanceAfter: 4,
        actor: "Pn. Siti Mariam",
        actorRole: "Penjaga Stor",
        note: "Auto tolak stok: Dilaporkan rosak di stor (Antena longgar).",
      },
      {
        id: "LOG-002",
        timestamp: todayOffset(-3) + "T11:20:00.000Z",
        type: "PINJAM_LULUS",
        itemId: "ITM-001",
        sku: "ICT-001",
        itemName: "Projektor LCD Epson EB-X51",
        deltaAvailable: -1,
        balanceAfter: 5,
        actor: "En. Hazim Razak",
        actorRole: "Pelulus",
        note: "Auto tolak stok tersedia: Diluluskan untuk PNJ-2026-001.",
      },
      {
        id: "LOG-003",
        timestamp: todayOffset(-1) + "T16:10:00.000Z",
        type: "PINJAM_LULUS",
        itemId: "ITM-001",
        sku: "ICT-001",
        itemName: "Projektor LCD Epson EB-X51",
        deltaAvailable: -1,
        balanceAfter: 4,
        actor: "En. Hazim Razak",
        actorRole: "Pelulus",
        note: "Auto tolak stok tersedia: Diluluskan untuk PNJ-2026-002.",
      },
    ];

    return {
      activeRole: "peminjam",
      activeProfileByRole: {
        peminjam: "USR-01",
        pelulus: "USR-03",
        penjaga: "USR-04",
      },
      profiles,
      items,
      loans,
      damageRecords,
      ledger,
      cart: [],
      counters: {
        item: 9,
        loan: 4,
        damage: 2,
        ledger: 4,
        profile: 5,
      },
    };
  }

  /* =========================================================
     STATE MANAGEMENT
     ========================================================= */
  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.items) && Array.isArray(parsed.loans)) {
          return parsed;
        }
      }
    } catch (e) {
      // Fallback to seed state
    }
    return createSeedState();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota errors
    }
  }

  function resetDemoState() {
    state = createSeedState();
    saveState();
    renderAll();
    showToast("Data demo telah ditetapkan semula kepada keadaan asal.");
  }

  /* =========================================================
     UTILITIES
     ========================================================= */
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDate(dateStr) {
    if (!dateStr) return "-";
    const d = new Date(dateStr.length === 10 ? dateStr + "T00:00:00" : dateStr);
    if (Number.isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString("ms-MY", { day: "2-digit", month: "short", year: "numeric" });
  }

  function formatDateTime(isoStr) {
    if (!isoStr) return "-";
    const d = new Date(isoStr);
    if (Number.isNaN(d.getTime())) return isoStr;
    return d.toLocaleString("ms-MY", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function getActiveUser() {
    const id = state.activeProfileByRole[state.activeRole];
    return (
      state.profiles.find((p) => p.id === id) ||
      state.profiles.find((p) => p.role === state.activeRole) ||
      state.profiles[0]
    );
  }

  function getInitials(name) {
    return String(name || "U")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join("");
  }

  function nextId(prefix, key, pad = 3) {
    const num = state.counters[key] || 1;
    state.counters[key] = num + 1;
    return `${prefix}-${String(num).padStart(pad, "0")}`;
  }

  function addLedger({ type, item, deltaAvailable, actor, actorRole, note }) {
    const id = nextId("LOG", "ledger", 3);
    state.ledger.unshift({
      id,
      timestamp: nowIso(),
      type,
      itemId: item.id,
      sku: item.sku,
      itemName: item.name,
      deltaAvailable,
      balanceAfter: item.stokTersedia,
      actor,
      actorRole,
      note,
    });
  }

  function isOverdue(loan) {
    if (loan.status !== "DIPINJAM") return false;
    const today = todayOffset(0);
    return loan.returnDate && loan.returnDate < today;
  }

  function showToast(message, variant = "success") {
    const container = document.getElementById("toastContainer");
    const toast = document.createElement("div");
    toast.className = `toast ${variant === "error" ? "toast-error" : variant === "warning" ? "toast-warning" : ""}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 3600);
  }

  /* =========================================================
     MODAL HELPERS
     ========================================================= */
  function openModal(id) {
    const el = document.getElementById(id);
    if (el) el.hidden = false;
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.hidden = true;
  }

  /* =========================================================
     ROLE & SUBTAB NAVIGATION
     ========================================================= */
  function switchRole(role) {
    if (!ROLE_INFO[role]) return;
    state.activeRole = role;
    saveState();
    renderAll();
  }

  function activateSubtab(viewEl, subtabName) {
    viewEl.querySelectorAll(".subtab").forEach((btn) => {
      const active = btn.dataset.subtab === subtabName;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    viewEl.querySelectorAll(".subtab-panel").forEach((panel) => {
      const active = panel.id === `panel-${subtabName}`;
      panel.classList.toggle("active", active);
      panel.hidden = !active;
    });
  }

  /* =========================================================
     RENDER: TOPBAR, BANNER, KPIs
     ========================================================= */
  function renderHeaderAndBanner() {
    const role = state.activeRole;
    document.body.dataset.role = role;

    // Role switcher tabs
    document.querySelectorAll(".role-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.switchRole === role);
    });

    // Badges on role tabs
    const pendingApprovalCount = state.loans.filter((l) => l.status === "MENUNGGU_KELULUSAN").length;
    const storeActionCount = state.loans.filter((l) => l.status === "DILULUSKAN" || l.status === "DIPINJAM").length;

    const badgePelulus = document.getElementById("badgePendingPelulus");
    badgePelulus.textContent = pendingApprovalCount;
    badgePelulus.hidden = pendingApprovalCount === 0;

    const badgeStor = document.getElementById("badgePendingStor");
    badgeStor.textContent = storeActionCount;
    badgeStor.hidden = storeActionCount === 0;

    // Active User Pill
    const user = getActiveUser();
    document.getElementById("userAvatar").textContent = getInitials(user.name);
    document.getElementById("userName").textContent = user.name;
    const roleLabelMap = {
      peminjam: "Peminjam",
      pelulus: "Pelulus Peminjaman",
      penjaga: "Penjaga Stor",
    };
    document.getElementById("userRoleLabel").textContent = `${roleLabelMap[role]} • ${user.dept}`;

    // Banner
    const info = ROLE_INFO[role];
    document.getElementById("roleBannerChip").textContent = info.chip;
    document.getElementById("roleBannerTitle").textContent = info.title;
    document.getElementById("roleBannerDesc").textContent = info.desc;

    const actionsWrap = document.getElementById("roleBannerActions");
    actionsWrap.innerHTML = info.actions
      .map(
        (act) =>
          `<button type="button" class="btn ${act.variant}" data-banner-action="${act.action}">${escapeHtml(act.label)}</button>`
      )
      .join("");

    // Toggle 3 Role Views
    document.getElementById("viewPeminjam").hidden = role !== "peminjam";
    document.getElementById("viewPelulus").hidden = role !== "pelulus";
    document.getElementById("viewPenjaga").hidden = role !== "penjaga";
  }

  function renderKpis() {
    const role = state.activeRole;
    const user = getActiveUser();
    const kpiGrid = document.getElementById("kpiGrid");
    let cards = [];

    if (role === "peminjam") {
      const myLoans = state.loans.filter((l) => l.borrowerId === user.id);
      const waiting = myLoans.filter((l) => l.status === "MENUNGGU_KELULUSAN").length;
      const ready = myLoans.filter((l) => l.status === "DILULUSKAN").length;
      const active = myLoans.filter((l) => l.status === "DIPINJAM").length;
      const overdue = myLoans.filter(isOverdue).length;
      const availableCatalog = state.items.filter((i) => i.stokTersedia > 0).length;

      cards = [
        { label: "Item Tersedia di Stor", value: availableCatalog, sub: `Daripada ${state.items.length} jenis peralatan`, cls: "kpi-accent" },
        { label: "Menunggu Kelulusan", value: waiting, sub: "Permohonan dihantar", cls: "" },
        { label: "Sedia Diambil", value: ready, sub: "Telah diluluskan pelulus", cls: "" },
        {
          label: "Sedang Dipinjam",
          value: active,
          sub: overdue > 0 ? `${overdue} lewat tarikh pulang!` : "Tiada pinjaman lewat",
          cls: overdue > 0 ? "kpi-alert" : "",
        },
      ];
    } else if (role === "pelulus") {
      const queue = state.loans.filter((l) => l.status === "MENUNGGU_KELULUSAN").length;
      const approved = state.loans.filter((l) => l.status === "DILULUSKAN" || l.status === "DIPINJAM" || l.status === "DIPULANGKAN").length;
      const rejected = state.loans.filter((l) => l.status === "DITOLAK").length;
      const overdue = state.loans.filter(isOverdue).length;
      const lowStock = state.items.filter((i) => i.stokTersedia <= i.minStock).length;

      cards = [
        { label: "Menunggu Keputusan", value: queue, sub: "Permohonan perlu disemak", cls: queue > 0 ? "kpi-accent" : "" },
        { label: "Rekod Diluluskan", value: approved, sub: `${rejected} permohonan ditolak`, cls: "" },
        { label: "Pinjaman Lewat Pulang", value: overdue, sub: "Perlu tindakan susulan", cls: overdue > 0 ? "kpi-alert" : "" },
        { label: "Stok Kritikal / Rendah", value: lowStock, sub: "Item bawah paras minimum", cls: lowStock > 0 ? "kpi-alert" : "" },
      ];
    } else {
      const totalAvailable = state.items.reduce((acc, i) => acc + i.stokTersedia, 0);
      const totalBorrowed = state.items.reduce((acc, i) => acc + i.stokDipinjam + i.stokDitempah, 0);
      const totalDamaged = state.items.reduce((acc, i) => acc + i.stokRosak, 0);
      const lowStock = state.items.filter((i) => i.stokTersedia <= i.minStock).length;

      cards = [
        { label: "Stok Tersedia (Unit)", value: totalAvailable, sub: `${state.items.length} jenis barang berdaftar`, cls: "kpi-accent" },
        { label: "Ditempah / Dipinjam", value: totalBorrowed, sub: "Auto ditolak daripada tersedia", cls: "" },
        { label: "Unit Rosak Aktif", value: totalDamaged, sub: "Auto ditolak daripada tersedia", cls: totalDamaged > 0 ? "kpi-alert" : "" },
        { label: "Amaran Stok Rendah", value: lowStock, sub: "Item <= paras minimum", cls: lowStock > 0 ? "kpi-alert" : "" },
      ];
    }

    kpiGrid.innerHTML = cards
      .map(
        (c) => `
      <div class="kpi-card ${c.cls}">
        <span class="kpi-label">${escapeHtml(c.label)}</span>
        <strong class="kpi-value">${c.value}</strong>
        <span class="kpi-sub">${escapeHtml(c.sub)}</span>
      </div>`
      )
      .join("");
  }

  /* =========================================================
     RENDER: CATEGORY FILTER OPTIONS
     ========================================================= */
  function populateCategoryFilters() {
    const categories = [...new Set(state.items.map((i) => i.category))].sort();
    ["borrowerCategoryFilter", "storeCategoryFilter"].forEach((selectId) => {
      const select = document.getElementById(selectId);
      const current = select.value;
      select.innerHTML =
        `<option value="ALL">Semua Kategori</option>` +
        categories.map((cat) => `<option value="${escapeHtml(cat)}">${escapeHtml(cat)}</option>`).join("");
      if (categories.includes(current)) {
        select.value = current;
      }
    });
  }

  /* =========================================================
     VIEW 1: PEMINJAM RENDERING
     ========================================================= */
  function renderPeminjamView() {
    const user = getActiveUser();
    const search = document.getElementById("borrowerSearchInput").value.trim().toLowerCase();
    const catFilter = document.getElementById("borrowerCategoryFilter").value;
    const typeFilter = document.getElementById("borrowerTypeFilter").value;

    const filtered = state.items.filter((item) => {
      if (catFilter !== "ALL" && item.category !== catFilter) return false;
      if (typeFilter !== "ALL" && item.type !== typeFilter) return false;
      if (search) {
        const hay = `${item.name} ${item.sku} ${item.category} ${item.location}`.toLowerCase();
        if (!hay.includes(search)) return false;
      }
      return true;
    });

    const grid = document.getElementById("borrowerCatalogGrid");
    if (filtered.length === 0) {
      grid.innerHTML = `<div class="empty-state"><p>Tiada peralatan sepadan ditemui.</p><small>Cuba ubah kata kunci carian atau penapis kategori.</small></div>`;
    } else {
      grid.innerHTML = filtered
        .map((item) => {
          const inCart = state.cart.find((c) => c.itemId === item.id);
          const outOfStock = item.stokTersedia <= 0;
          const lowStock = item.stokTersedia > 0 && item.stokTersedia <= item.minStock;
          const statusBadge = outOfStock
            ? `<span class="badge badge-danger">Habis / Dipinjam</span>`
            : lowStock
            ? `<span class="badge badge-warning">Stok Terhad</span>`
            : `<span class="badge badge-success">Tersedia</span>`;

          const typeLabel = item.type === "peralatan" ? "Pinjam & Pulang" : "Bekalan Habis Guna";

          return `
            <article class="item-card ${outOfStock ? "out-of-stock" : ""}">
              <div>
                <div class="item-card-top">
                  <span class="sku-tag">${escapeHtml(item.sku)}</span>
                  ${statusBadge}
                </div>
                <h3 class="item-title">${escapeHtml(item.name)}</h3>
                <div class="item-meta">
                  <span>${escapeHtml(item.category)} &bull; ${typeLabel}</span>
                  <span>Lokasi: ${escapeHtml(item.location)}</span>
                  ${item.stokRosak > 0 ? `<span class="stock-num-danger">${item.stokRosak} ${escapeHtml(item.unit)} rosak (ditolak)</span>` : ""}
                </div>
              </div>
              <div class="item-card-footer">
                <div class="stock-readout">
                  <strong>${item.stokTersedia} ${escapeHtml(item.unit)}</strong>
                  <small>Baki boleh dipinjam</small>
                </div>
                <button
                  type="button"
                  class="btn btn-sm ${inCart ? "btn-outline" : "btn-primary"}"
                  data-add-cart="${item.id}"
                  ${outOfStock ? "disabled" : ""}
                >
                  ${inCart ? `Dalam Senarai (${inCart.qty})` : "+ Tambah"}
                </button>
              </div>
            </article>
          `;
        })
        .join("");
    }

    renderBorrowerCart();
    renderMyLoansList(user);
  }

  function renderBorrowerCart() {
    const cartWrap = document.getElementById("borrowerCartItems");
    const clearBtn = document.getElementById("clearCartBtn");
    const submitBtn = document.getElementById("submitBorrowBtn");

    // Sync cart items with latest available stock
    state.cart = state.cart
      .map((c) => {
        const item = state.items.find((i) => i.id === c.itemId);
        if (!item || item.stokTersedia <= 0) return null;
        return { itemId: c.itemId, qty: Math.min(c.qty, item.stokTersedia) };
      })
      .filter(Boolean);

    clearBtn.hidden = state.cart.length === 0;
    submitBtn.disabled = state.cart.length === 0;

    if (state.cart.length === 0) {
      cartWrap.innerHTML = `
        <div class="empty-state compact">
          <p>Tiada barang dipilih lagi.</p>
          <small>Klik <strong>+ Tambah</strong> pada mana-mana barang yang mempunyai stok tersedia.</small>
        </div>
      `;
      return;
    }

    cartWrap.innerHTML = state.cart
      .map((c) => {
        const item = state.items.find((i) => i.id === c.itemId);
        return `
          <div class="cart-row">
            <div class="cart-row-info">
              <strong>${escapeHtml(item.name)}</strong>
              <small>Maksimum tersedia: ${item.stokTersedia} ${escapeHtml(item.unit)}</small>
            </div>
            <div class="cart-qty-ctrl">
              <button type="button" class="qty-btn" data-cart-dec="${item.id}">-</button>
              <input
                type="number"
                class="qty-input"
                min="1"
                max="${item.stokTersedia}"
                value="${c.qty}"
                data-cart-input="${item.id}"
                aria-label="Kuantiti ${escapeHtml(item.name)}"
              />
              <button type="button" class="qty-btn" data-cart-inc="${item.id}">+</button>
              <button type="button" class="btn-text-danger" data-cart-remove="${item.id}" title="Buang">&times;</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderLoanFlowStepper(status) {
    if (status === "DITOLAK" || status === "DIBATALKAN") {
      return `
        <div class="flow-steps">
          <span class="flow-step done">1. Dihantar</span>
          <span class="flow-step rejected">2. ${status === "DITOLAK" ? "Ditolak Pelulus" : "Dibatalkan"}</span>
        </div>
      `;
    }
    const stepIndex = {
      MENUNGGU_KELULUSAN: 1,
      DILULUSKAN: 2,
      DIPINJAM: 3,
      DIPULANGKAN: 4,
    }[status] || 1;

    const steps = ["1. Dihantar", "2. Diluluskan Pelulus", "3. Diserahkan Stor", "4. Dipulangkan / Selesai"];
    return `
      <div class="flow-steps">
        ${steps
          .map((label, idx) => {
            const num = idx + 1;
            const cls = num < stepIndex || stepIndex === 4 ? "done" : num === stepIndex ? "current" : "";
            return `<span class="flow-step ${cls}">${label}</span>`;
          })
          .join("")}
      </div>
    `;
  }

  function renderLoanItemsTable(loan, showAvailable = false) {
    return `
      <table class="request-items-table">
        <thead>
          <tr>
            <th>Kod / Barang</th>
            <th>Jenis</th>
            <th>Diminta</th>
            <th>Diluluskan</th>
            ${showAvailable ? "<th>Baki Tersedia Stor</th>" : ""}
          </tr>
        </thead>
        <tbody>
          ${loan.items
            .map((li) => {
              const liveItem = state.items.find((i) => i.id === li.itemId);
              const avail = liveItem ? liveItem.stokTersedia : 0;
              const shortage = showAvailable && avail < li.qtyRequested;
              return `
                <tr>
                  <td><strong>${escapeHtml(li.name)}</strong> <span class="sku-tag">${escapeHtml(li.sku)}</span></td>
                  <td>${li.type === "peralatan" ? "Pinjam-Pulang" : "Bekalan"}</td>
                  <td>${li.qtyRequested} ${escapeHtml(li.unit)}</td>
                  <td>${li.qtyApproved > 0 ? `${li.qtyApproved} ${escapeHtml(li.unit)}` : "-"}</td>
                  ${
                    showAvailable
                      ? `<td class="${shortage ? "stock-num-danger" : ""}">${avail} ${escapeHtml(li.unit)} ${shortage ? "(Tidak Cukup)" : ""}</td>`
                      : ""
                  }
                </tr>
              `;
            })
            .join("")}
        </tbody>
      </table>
    `;
  }

  function renderMyLoansList(user) {
    const statusFilter = document.getElementById("myLoansStatusFilter").value;
    const allMyLoans = state.loans.filter((l) => l.borrowerId === user.id);
    document.getElementById("myLoanCountBadge").textContent = allMyLoans.length;

    const filtered = allMyLoans.filter((l) => statusFilter === "ALL" || l.status === statusFilter);
    const listEl = document.getElementById("myLoansList");

    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="empty-state"><p>Tiada rekod permohonan untuk paparan ini.</p><small>Permohonan baharu yang anda hantar akan dipaparkan di sini.</small></div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((loan) => {
        const meta = STATUS_META[loan.status] || STATUS_META.MENUNGGU_KELULUSAN;
        const overdue = isOverdue(loan);
        const canCancel = loan.status === "MENUNGGU_KELULUSAN" || loan.status === "DILULUSKAN";

        return `
          <article class="request-card">
            <div class="request-card-head">
              <div>
                <span class="request-id">${escapeHtml(loan.id)}</span>
                <h3 class="request-title">${escapeHtml(loan.purpose)}</h3>
                <div class="request-meta">
                  <span>Lokasi: <strong>${escapeHtml(loan.location)}</strong></span>
                  <span>Tempoh: <strong>${formatDate(loan.startDate)} &rarr; ${formatDate(loan.returnDate)}</strong></span>
                  <span>Dihantar: ${formatDateTime(loan.createdAt)}</span>
                </div>
              </div>
              <div style="display:flex; gap:6px; align-items:center;">
                ${overdue ? `<span class="badge badge-danger">Lewat Pulang!</span>` : ""}
                <span class="badge ${meta.badge}">${meta.label}</span>
              </div>
            </div>

            ${renderLoanFlowStepper(loan.status)}
            ${renderLoanItemsTable(loan, false)}

            ${
              loan.approverRemark
                ? `<div class="request-remark"><strong>Ulasan Pelulus (${escapeHtml(loan.approvedBy || "-")}):</strong> ${escapeHtml(loan.approverRemark)}</div>`
                : ""
            }
            ${
              loan.returnSummary
                ? `<div class="request-remark"><strong>Rekod Pemulangan Stor:</strong> ${escapeHtml(loan.returnSummary)}</div>`
                : ""
            }

            <div class="request-card-foot">
              <span class="muted-text">${loan.notes ? `Catatan: ${escapeHtml(loan.notes)}` : ""}</span>
              <div class="request-actions">
                <button type="button" class="btn btn-sm btn-outline" data-view-slip="${loan.id}">Papar Slip</button>
                ${
                  canCancel
                    ? `<button type="button" class="btn btn-sm btn-danger-outline" data-cancel-loan="${loan.id}">Batalkan Permohonan</button>`
                    : ""
                }
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  /* =========================================================
     VIEW 2: PELULUS RENDERING
     ========================================================= */
  function renderPelulusView() {
    const search = document.getElementById("approverSearchInput").value.trim().toLowerCase();
    const pending = state.loans.filter((l) => {
      if (l.status !== "MENUNGGU_KELULUSAN") return false;
      if (!search) return true;
      return `${l.id} ${l.borrowerName} ${l.borrowerDept} ${l.purpose}`.toLowerCase().includes(search);
    });

    document.getElementById("approverQueueCount").textContent = state.loans.filter(
      (l) => l.status === "MENUNGGU_KELULUSAN"
    ).length;

    const queueEl = document.getElementById("approverQueueList");
    if (pending.length === 0) {
      queueEl.innerHTML = `<div class="empty-state"><p>Tiada permohonan menunggu kelulusan.</p><small>Semua permohonan semasa telah selesai diproses.</small></div>`;
    } else {
      queueEl.innerHTML = pending
        .map(
          (loan) => `
          <article class="request-card">
            <div class="request-card-head">
              <div>
                <span class="request-id">${escapeHtml(loan.id)}</span>
                <h3 class="request-title">${escapeHtml(loan.purpose)}</h3>
                <div class="request-meta">
                  <span>Pemohon: <strong>${escapeHtml(loan.borrowerName)}</strong> (${escapeHtml(loan.borrowerDept)})</span>
                  <span>Tel: ${escapeHtml(loan.borrowerPhone)}</span>
                  <span>Lokasi: ${escapeHtml(loan.location)}</span>
                  <span>Tempoh: <strong>${formatDate(loan.startDate)} &rarr; ${formatDate(loan.returnDate)}</strong></span>
                </div>
              </div>
              <span class="badge badge-warning">Menunggu Keputusan</span>
            </div>

            ${renderLoanItemsTable(loan, true)}

            <div class="request-card-foot">
              <span class="muted-text">${loan.notes ? `Catatan pemohon: ${escapeHtml(loan.notes)}` : "Tiada catatan tambahan"}</span>
              <div class="request-actions">
                <button type="button" class="btn btn-sm btn-primary" data-open-approve="${loan.id}">
                  Semak &amp; Buat Keputusan
                </button>
              </div>
            </div>
          </article>
        `
        )
        .join("");
    }

    // Active Monitor (Read-only for Pelulus)
    const activeMonitor = state.loans.filter((l) => l.status === "DILULUSKAN" || l.status === "DIPINJAM");
    const monitorEl = document.getElementById("approverActiveMonitorList");
    if (activeMonitor.length === 0) {
      monitorEl.innerHTML = `<div class="empty-state"><p>Tiada pinjaman aktif buat masa ini.</p></div>`;
    } else {
      monitorEl.innerHTML = activeMonitor
        .map((loan) => {
          const meta = STATUS_META[loan.status];
          const overdue = isOverdue(loan);
          return `
            <article class="request-card">
              <div class="request-card-head">
                <div>
                  <span class="request-id">${escapeHtml(loan.id)}</span>
                  <h3 class="request-title">${escapeHtml(loan.borrowerName)} &mdash; ${escapeHtml(loan.purpose)}</h3>
                  <div class="request-meta">
                    <span>${escapeHtml(loan.borrowerDept)}</span>
                    <span>Tarikh Pulang: <strong>${formatDate(loan.returnDate)}</strong></span>
                    <span>Diluluskan oleh: ${escapeHtml(loan.approvedBy || "-")}</span>
                  </div>
                </div>
                <div style="display:flex; gap:6px;">
                  ${overdue ? `<span class="badge badge-danger">Lewat Pulang!</span>` : ""}
                  <span class="badge ${meta.badge}">${meta.label}</span>
                </div>
              </div>
              ${renderLoanItemsTable(loan, false)}
            </article>
          `;
        })
        .join("");
    }

    // Approval History
    const history = state.loans.filter((l) => l.status !== "MENUNGGU_KELULUSAN");
    const historyEl = document.getElementById("approverHistoryList");
    if (history.length === 0) {
      historyEl.innerHTML = `<div class="empty-state"><p>Belum ada sejarah keputusan.</p></div>`;
    } else {
      historyEl.innerHTML = history
        .map((loan) => {
          const meta = STATUS_META[loan.status] || STATUS_META.DITOLAK;
          return `
            <article class="request-card">
              <div class="request-card-head">
                <div>
                  <span class="request-id">${escapeHtml(loan.id)}</span>
                  <h3 class="request-title">${escapeHtml(loan.borrowerName)} &mdash; ${escapeHtml(loan.purpose)}</h3>
                  <div class="request-meta">
                    <span>Jabatan: ${escapeHtml(loan.borrowerDept)}</span>
                    <span>Keputusan oleh: <strong>${escapeHtml(loan.approvedBy || "-")}</strong> (${formatDateTime(loan.approvedAt)})</span>
                  </div>
                </div>
                <span class="badge ${meta.badge}">${meta.label}</span>
              </div>
              ${
                loan.approverRemark
                  ? `<div class="request-remark"><strong>Ulasan:</strong> ${escapeHtml(loan.approverRemark)}</div>`
                  : ""
              }
              ${renderLoanItemsTable(loan, false)}
            </article>
          `;
        })
        .join("");
    }
  }

  /* =========================================================
     VIEW 3: PENJAGA STOR RENDERING
     ========================================================= */
  function renderPenjagaView() {
    const search = document.getElementById("storeSearchInput").value.trim().toLowerCase();
    const catFilter = document.getElementById("storeCategoryFilter").value;
    const stockFilter = document.getElementById("storeStockAlertFilter").value;

    const filteredItems = state.items.filter((item) => {
      if (catFilter !== "ALL" && item.category !== catFilter) return false;
      if (stockFilter === "LOW" && item.stokTersedia > item.minStock) return false;
      if (stockFilter === "DAMAGED" && item.stokRosak <= 0) return false;
      if (search) {
        const hay = `${item.sku} ${item.name} ${item.category} ${item.location}`.toLowerCase();
        if (!hay.includes(search)) return false;
      }
      return true;
    });

    const invBody = document.getElementById("storeInventoryBody");
    if (filteredItems.length === 0) {
      invBody.innerHTML = `<tr><td colspan="9"><div class="empty-state compact"><p>Tiada barang ditemui mengikut tapisan.</p></div></td></tr>`;
    } else {
      invBody.innerHTML = filteredItems
        .map((item) => {
          const isOut = item.stokTersedia === 0;
          const isLow = item.stokTersedia > 0 && item.stokTersedia <= item.minStock;
          const statusBadge = isOut
            ? `<span class="badge badge-danger">Habis</span>`
            : isLow
            ? `<span class="badge badge-warning">Stok Rendah</span>`
            : `<span class="badge badge-success">Mencukupi</span>`;

          return `
            <tr>
              <td>
                <div><strong>${escapeHtml(item.name)}</strong></div>
                <div class="muted-text">${escapeHtml(item.sku)} &bull; ${escapeHtml(item.location)}</div>
              </td>
              <td>
                <div>${escapeHtml(item.category)}</div>
                <div class="muted-text">${item.type === "peralatan" ? "Pinjam & Pulang" : "Bekalan Habis Guna"} (${escapeHtml(item.unit)})</div>
              </td>
              <td class="num"><span class="stock-num-strong ${isOut ? "stock-num-danger" : ""}">${item.stokTersedia}</span></td>
              <td class="num">${item.stokDitempah}</td>
              <td class="num">${item.stokDipinjam}</td>
              <td class="num ${item.stokRosak > 0 ? "stock-num-danger" : ""}">${item.stokRosak}</td>
              <td class="num">${item.stokLupus}</td>
              <td>${statusBadge}</td>
              <td class="actions-col">
                <div class="table-actions">
                  <button type="button" class="btn btn-sm btn-outline" data-restock-item="${item.id}" title="Tambah stok">+ Stok</button>
                  <button type="button" class="btn btn-sm btn-danger-outline" data-report-damage="${item.id}" ${item.stokTersedia <= 0 ? "disabled" : ""} title="Lapor rosak & auto tolak">Rosak</button>
                  <button type="button" class="btn btn-sm btn-outline" data-edit-item="${item.id}">Edit</button>
                  <button type="button" class="btn btn-sm btn-danger-outline" data-delete-item="${item.id}">Hapus</button>
                </div>
              </td>
            </tr>
          `;
        })
        .join("");
    }

    // Store Counter: Ready Pickup & Borrowed
    const readyList = state.loans.filter((l) => l.status === "DILULUSKAN");
    const borrowedList = state.loans.filter((l) => l.status === "DIPINJAM");
    document.getElementById("storeCounterCount").textContent = readyList.length + borrowedList.length;

    const readyEl = document.getElementById("storeReadyPickupList");
    if (readyList.length === 0) {
      readyEl.innerHTML = `<div class="empty-state compact"><p>Tiada barang menunggu serahan di kaunter.</p></div>`;
    } else {
      readyEl.innerHTML = readyList
        .map(
          (loan) => `
          <article class="request-card">
            <div class="request-card-head">
              <div>
                <span class="request-id">${escapeHtml(loan.id)}</span>
                <h3 class="request-title">${escapeHtml(loan.borrowerName)} (${escapeHtml(loan.borrowerDept)})</h3>
                <div class="request-meta">
                  <span>Tujuan: ${escapeHtml(loan.purpose)}</span>
                  <span>Tarikh Pinjam: <strong>${formatDate(loan.startDate)}</strong> &bull; Pulang: <strong>${formatDate(loan.returnDate)}</strong></span>
                  <span>Pelulus: ${escapeHtml(loan.approvedBy || "-")}</span>
                </div>
              </div>
              <span class="badge badge-info">Sedia Diserahkan</span>
            </div>
            ${renderLoanItemsTable(loan, false)}
            <div class="request-card-foot">
              <span class="muted-text">Stok telah ditempah. Klik Serah Barang apabila peminjam mengambil peralatan.</span>
              <div class="request-actions">
                <button type="button" class="btn btn-sm btn-outline" data-view-slip="${loan.id}">Papar Slip</button>
                <button type="button" class="btn btn-sm btn-primary" data-handover-loan="${loan.id}">Serah Barang (Rekod Dipinjam)</button>
              </div>
            </div>
          </article>
        `
        )
        .join("");
    }

    const borrowedEl = document.getElementById("storeBorrowedList");
    if (borrowedList.length === 0) {
      borrowedEl.innerHTML = `<div class="empty-state compact"><p>Tiada peralatan sedang dipinjam buat masa ini.</p></div>`;
    } else {
      borrowedEl.innerHTML = borrowedList
        .map((loan) => {
          const overdue = isOverdue(loan);
          return `
            <article class="request-card">
              <div class="request-card-head">
                <div>
                  <span class="request-id">${escapeHtml(loan.id)}</span>
                  <h3 class="request-title">${escapeHtml(loan.borrowerName)} (${escapeHtml(loan.borrowerDept)})</h3>
                  <div class="request-meta">
                    <span>Tel: ${escapeHtml(loan.borrowerPhone)}</span>
                    <span>Diserahkan: ${formatDateTime(loan.handedOverAt)}</span>
                    <span>Jangka Pulang: <strong>${formatDate(loan.returnDate)}</strong></span>
                  </div>
                </div>
                <div style="display:flex; gap:6px;">
                  ${overdue ? `<span class="badge badge-danger">Lewat Pulang!</span>` : ""}
                  <span class="badge badge-accent">Sedang Dipinjam</span>
                </div>
              </div>
              ${renderLoanItemsTable(loan, false)}
              <div class="request-card-foot">
                <span class="muted-text">Semak keadaan fizikal semasa pemulangan untuk auto kemas kini stok baik / rosak.</span>
                <div class="request-actions">
                  <button type="button" class="btn btn-sm btn-outline" data-view-slip="${loan.id}">Papar Slip</button>
                  <button type="button" class="btn btn-sm btn-primary" data-open-return="${loan.id}">Terima &amp; Periksa Pemulangan</button>
                </div>
              </div>
            </article>
          `;
        })
        .join("");
    }

    // Damaged records
    const activeDamageCount = state.damageRecords.filter((d) => d.status === "ROSAK").length;
    document.getElementById("storeDamagedCount").textContent = activeDamageCount;

    const dmgBody = document.getElementById("storeDamageTableBody");
    if (state.damageRecords.length === 0) {
      dmgBody.innerHTML = `<tr><td colspan="7"><div class="empty-state compact"><p>Tiada rekod kerosakan atau kehilangan.</p></div></td></tr>`;
    } else {
      dmgBody.innerHTML = state.damageRecords
        .map((rec) => {
          const badgeMap = {
            ROSAK: `<span class="badge badge-danger">Rosak (Ditolak)</span>`,
            HILANG: `<span class="badge badge-danger">Hilang (Ditolak)</span>`,
            DIBAIKI: `<span class="badge badge-success">Dibaiki &amp; Dipulihkan</span>`,
            DILUPUS: `<span class="badge badge-neutral">Dilupuskan</span>`,
          };
          return `
            <tr>
              <td>
                <div><strong>${escapeHtml(rec.id)}</strong></div>
                <div class="muted-text">${formatDateTime(rec.createdAt)}</div>
              </td>
              <td>
                <div><strong>${escapeHtml(rec.itemName)}</strong></div>
                <div class="muted-text">${escapeHtml(rec.sku)}</div>
              </td>
              <td class="num"><strong class="stock-num-danger">${rec.qty}</strong></td>
              <td>${escapeHtml(rec.source)}${rec.relatedLoanId ? ` (${escapeHtml(rec.relatedLoanId)})` : ""}</td>
              <td>
                <div>${escapeHtml(rec.reason)}</div>
                <div class="muted-text">Pihak: ${escapeHtml(rec.relatedPerson)}</div>
              </td>
              <td>${badgeMap[rec.status] || rec.status}</td>
              <td class="actions-col">
                ${
                  rec.status === "ROSAK"
                    ? `
                    <div class="table-actions">
                      <button type="button" class="btn btn-sm btn-success-outline" data-repair-damage="${rec.id}">Baiki &amp; Pulih</button>
                      <button type="button" class="btn btn-sm btn-outline" data-dispose-damage="${rec.id}">Lupus</button>
                    </div>
                  `
                    : `<span class="muted-text">Selesai</span>`
                }
              </td>
            </tr>
          `;
        })
        .join("");
    }

    // Stock Ledger
    const ledgerBody = document.getElementById("storeLedgerBody");
    if (state.ledger.length === 0) {
      ledgerBody.innerHTML = `<tr><td colspan="7"><div class="empty-state compact"><p>Belum ada rekod pergerakan stok.</p></div></td></tr>`;
    } else {
      const typeLabelMap = {
        TAMBAH_BARANG: { label: "Barang Baharu", cls: "badge-info" },
        TAMBAH_STOK: { label: "Tambah Stok", cls: "badge-success" },
        PINJAM_LULUS: { label: "Auto Tolak (Lulus Pinjam)", cls: "badge-warning" },
        SERAHAN_PINJAMAN: { label: "Serahan Kaunter", cls: "badge-accent" },
        PULANG_BAIK: { label: "Pulang Baik (+Stok)", cls: "badge-success" },
        TOLAK_ROSAK: { label: "Auto Tolak (Rosak)", cls: "badge-danger" },
        HILANG: { label: "Auto Tolak (Hilang)", cls: "badge-danger" },
        BAIKI_PULIH: { label: "Dibaiki (+Stok)", cls: "badge-success" },
        BATAL_PINJAMAN: { label: "Batal Pinjaman (+Stok)", cls: "badge-info" },
        LUPUS_ROSAK: { label: "Pelupusan Aset Rosak", cls: "badge-neutral" },
      };

      ledgerBody.innerHTML = state.ledger
        .map((log) => {
          const t = typeLabelMap[log.type] || { label: log.type, cls: "badge-neutral" };
          const deltaStr =
            log.deltaAvailable > 0
              ? `<span style="color:var(--success);font-weight:700;">+${log.deltaAvailable}</span>`
              : log.deltaAvailable < 0
              ? `<span style="color:var(--danger);font-weight:700;">${log.deltaAvailable}</span>`
              : `<span>0</span>`;
          return `
            <tr>
              <td>${formatDateTime(log.timestamp)}</td>
              <td><span class="badge ${t.cls}">${t.label}</span></td>
              <td><strong>${escapeHtml(log.itemName)}</strong> <span class="sku-tag">${escapeHtml(log.sku)}</span></td>
              <td class="num">${deltaStr}</td>
              <td class="num"><strong>${log.balanceAfter}</strong></td>
              <td>${escapeHtml(log.actor)} <span class="muted-text">(${escapeHtml(log.actorRole)})</span></td>
              <td>${escapeHtml(log.note)}</td>
            </tr>
          `;
        })
        .join("");
    }
  }

  function renderAll() {
    populateCategoryFilters();
    renderHeaderAndBanner();
    renderKpis();
    renderPeminjamView();
    renderPelulusView();
    renderPenjagaView();
  }

  /* =========================================================
     BUSINESS LOGIC: PEMINJAM
     ========================================================= */
  function addToCart(itemId) {
    const item = state.items.find((i) => i.id === itemId);
    if (!item || item.stokTersedia <= 0) {
      showToast("Stok barang ini sedang habis.", "error");
      return;
    }
    const existing = state.cart.find((c) => c.itemId === itemId);
    if (existing) {
      if (existing.qty >= item.stokTersedia) {
        showToast(`Kuantiti maksimum tersedia ialah ${item.stokTersedia} ${item.unit}.`, "warning");
        return;
      }
      existing.qty += 1;
    } else {
      state.cart.push({ itemId, qty: 1 });
    }
    saveState();
    renderPeminjamView();
  }

  function updateCartQty(itemId, newQty) {
    const item = state.items.find((i) => i.id === itemId);
    const entry = state.cart.find((c) => c.itemId === itemId);
    if (!item || !entry) return;
    if (Number.isNaN(newQty) || newQty < 1) {
      state.cart = state.cart.filter((c) => c.itemId !== itemId);
    } else {
      entry.qty = Math.min(newQty, item.stokTersedia);
    }
    saveState();
    renderPeminjamView();
  }

  function handleBorrowSubmit(e) {
    e.preventDefault();
    if (state.cart.length === 0) {
      showToast("Sila pilih sekurang-kurangnya satu barang daripada katalog.", "error");
      return;
    }

    const startDate = document.getElementById("reqStartDate").value;
    const returnDate = document.getElementById("reqReturnDate").value;
    const purpose = document.getElementById("reqPurpose").value.trim();
    const location = document.getElementById("reqLocation").value.trim();
    const phone = document.getElementById("reqPhone").value.trim();
    const notes = document.getElementById("reqNotes").value.trim();

    if (!startDate || !returnDate || returnDate < startDate) {
      showToast("Tarikh jangka pulang mestilah sama atau selepas tarikh pinjam.", "error");
      return;
    }

    const reqItems = [];
    for (const c of state.cart) {
      const item = state.items.find((i) => i.id === c.itemId);
      if (!item || c.qty > item.stokTersedia) {
        showToast(`Stok untuk ${item ? item.name : "barang"} tidak lagi mencukupi.`, "error");
        return;
      }
      reqItems.push({
        itemId: item.id,
        sku: item.sku,
        name: item.name,
        unit: item.unit,
        type: item.type,
        qtyRequested: c.qty,
        qtyApproved: 0,
      });
    }

    const user = getActiveUser();
    const loanId = nextId("PNJ-2026", "loan", 3);
    state.loans.unshift({
      id: loanId,
      borrowerId: user.id,
      borrowerName: user.name,
      borrowerDept: user.dept,
      borrowerPhone: phone,
      startDate,
      returnDate,
      purpose,
      location,
      notes,
      status: "MENUNGGU_KELULUSAN",
      createdAt: nowIso(),
      approvedBy: null,
      approvedAt: null,
      approverRemark: "",
      handedOverBy: null,
      handedOverAt: null,
      returnedAt: null,
      returnSummary: null,
      items: reqItems,
    });

    state.cart = [];
    document.getElementById("borrowRequestForm").reset();
    setDefaultBorrowDates();
    saveState();
    renderAll();
    activateSubtab(document.getElementById("viewPeminjam"), "peminjam-rekod");
    showToast(`Permohonan ${loanId} berjaya dihantar kepada Pelulus.`);
  }

  function cancelLoan(loanId) {
    const loan = state.loans.find((l) => l.id === loanId);
    if (!loan) return;
    const user = getActiveUser();

    // If already approved, restore reserved stock back to available
    if (loan.status === "DILULUSKAN") {
      loan.items.forEach((li) => {
        const item = state.items.find((i) => i.id === li.itemId);
        if (item && li.qtyApproved > 0) {
          item.stokDitempah = Math.max(0, item.stokDitempah - li.qtyApproved);
          item.stokTersedia += li.qtyApproved;
          addLedger({
            type: "BATAL_PINJAMAN",
            item,
            deltaAvailable: li.qtyApproved,
            actor: user.name,
            actorRole: "Peminjam",
            note: `Pembatalan ${loan.id}: Stok ditempah dipulangkan ke stok tersedia.`,
          });
        }
      });
    }

    loan.status = "DIBATALKAN";
    saveState();
    renderAll();
    showToast(`Permohonan ${loan.id} telah dibatalkan.`);
  }

  /* =========================================================
     BUSINESS LOGIC: PELULUS
     ========================================================= */
  function openApproveModal(loanId) {
    const loan = state.loans.find((l) => l.id === loanId);
    if (!loan) return;

    document.getElementById("approveLoanId").value = loan.id;
    document.getElementById("approveRemark").value = "";
    document.getElementById("approveLoanSummary").innerHTML = `
      <strong>${escapeHtml(loan.id)} &mdash; ${escapeHtml(loan.purpose)}</strong><br/>
      Pemohon: ${escapeHtml(loan.borrowerName)} (${escapeHtml(loan.borrowerDept)})<br/>
      Tempoh: ${formatDate(loan.startDate)} hingga ${formatDate(loan.returnDate)} &bull; Lokasi: ${escapeHtml(loan.location)}
    `;

    const container = document.getElementById("approveItemsContainer");
    container.innerHTML = loan.items
      .map((li) => {
        const item = state.items.find((i) => i.id === li.itemId);
        const avail = item ? item.stokTersedia : 0;
        const maxAllow = Math.min(li.qtyRequested, avail);
        return `
          <div class="return-item-box">
            <div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap;">
              <strong>${escapeHtml(li.name)} (${escapeHtml(li.sku)})</strong>
              <span class="muted-text">Diminta: <strong>${li.qtyRequested}</strong> &bull; Tersedia: <strong class="${avail < li.qtyRequested ? "stock-num-danger" : ""}">${avail}</strong> ${escapeHtml(li.unit)}</span>
            </div>
            <div class="field">
              <label for="approveQty_${li.itemId}">Kuantiti Diluluskan (Auto ditolak dari stok tersedia)</label>
              <input
                type="number"
                id="approveQty_${li.itemId}"
                data-approve-item="${li.itemId}"
                min="0"
                max="${maxAllow}"
                value="${maxAllow}"
                required
              />
            </div>
          </div>
        `;
      })
      .join("");

    openModal("approveModal");
  }

  function handleApproveSubmit(e) {
    e.preventDefault();
    const loanId = document.getElementById("approveLoanId").value;
    const remark = document.getElementById("approveRemark").value.trim();
    const loan = state.loans.find((l) => l.id === loanId);
    if (!loan || loan.status !== "MENUNGGU_KELULUSAN") return;

    const approver = getActiveUser();
    let totalApproved = 0;

    // Validate first before mutating stock
    const decisions = [];
    for (const li of loan.items) {
      const input = document.querySelector(`[data-approve-item="${li.itemId}"]`);
      const qty = parseInt(input.value, 10) || 0;
      const item = state.items.find((i) => i.id === li.itemId);
      if (!item || qty < 0 || qty > item.stokTersedia || qty > li.qtyRequested) {
        showToast(`Kuantiti kelulusan untuk ${li.name} tidak sah atau melebihi baki stok tersedia.`, "error");
        return;
      }
      totalApproved += qty;
      decisions.push({ li, item, qty });
    }

    if (totalApproved === 0) {
      showToast("Jumlah kuantiti diluluskan ialah 0. Gunakan butang Tolak Permohonan jika ingin menolak.", "warning");
      return;
    }

    // Apply auto deduction from stokTersedia -> stokDitempah
    decisions.forEach(({ li, item, qty }) => {
      li.qtyApproved = qty;
      if (qty > 0) {
        item.stokTersedia -= qty;
        item.stokDitempah += qty;
        addLedger({
          type: "PINJAM_LULUS",
          item,
          deltaAvailable: -qty,
          actor: approver.name,
          actorRole: "Pelulus",
          note: `Auto tolak stok tersedia: Diluluskan untuk ${loan.id} (${loan.borrowerName}).`,
        });
      }
    });

    loan.status = "DILULUSKAN";
    loan.approvedBy = approver.name;
    loan.approvedAt = nowIso();
    loan.approverRemark = remark;

    closeModal("approveModal");
    saveState();
    renderAll();
    showToast(`Permohonan ${loan.id} diluluskan. Stok tersedia telah ditolak secara automatik.`);
  }

  function handleRejectLoan() {
    const loanId = document.getElementById("approveLoanId").value;
    const remark = document.getElementById("approveRemark").value.trim();
    if (!remark) {
      showToast("Sila nyatakan sebab penolakan pada ruangan ulasan.", "error");
      document.getElementById("approveRemark").focus();
      return;
    }
    const loan = state.loans.find((l) => l.id === loanId);
    if (!loan || loan.status !== "MENUNGGU_KELULUSAN") return;

    const approver = getActiveUser();
    loan.status = "DITOLAK";
    loan.approvedBy = approver.name;
    loan.approvedAt = nowIso();
    loan.approverRemark = remark;

    closeModal("approveModal");
    saveState();
    renderAll();
    showToast(`Permohonan ${loan.id} telah ditolak.`, "warning");
  }

  /* =========================================================
     BUSINESS LOGIC: PENJAGA STOR
     ========================================================= */
  function openAddItemModal() {
    document.getElementById("itemModalTitle").textContent = "Tambah Barang Baharu ke Stor";
    document.getElementById("itemFormSubmitBtn").textContent = "Simpan Barang";
    document.getElementById("itemForm").reset();
    document.getElementById("itemFormId").value = "";
    document.getElementById("itemSku").value = `ST-${String(state.counters.item).padStart(3, "0")}`;
    document.getElementById("initialStockField").hidden = false;
    document.getElementById("itemInitialStock").required = true;
    openModal("itemModal");
  }

  function openEditItemModal(itemId) {
    const item = state.items.find((i) => i.id === itemId);
    if (!item) return;
    document.getElementById("itemModalTitle").textContent = `Kemaskini Barang (${item.sku})`;
    document.getElementById("itemFormSubmitBtn").textContent = "Simpan Perubahan";
    document.getElementById("itemFormId").value = item.id;
    document.getElementById("itemSku").value = item.sku;
    document.getElementById("itemCategory").value = item.category;
    document.getElementById("itemName").value = item.name;
    document.getElementById("itemType").value = item.type;
    document.getElementById("itemUnit").value = item.unit;
    document.getElementById("itemMinStock").value = item.minStock;
    document.getElementById("itemLocation").value = item.location;
    document.getElementById("itemNotes").value = item.notes || "";
    document.getElementById("initialStockField").hidden = true;
    document.getElementById("itemInitialStock").required = false;
    openModal("itemModal");
  }

  function handleItemFormSubmit(e) {
    e.preventDefault();
    const id = document.getElementById("itemFormId").value;
    const sku = document.getElementById("itemSku").value.trim().toUpperCase();
    const category = document.getElementById("itemCategory").value;
    const name = document.getElementById("itemName").value.trim();
    const type = document.getElementById("itemType").value;
    const unit = document.getElementById("itemUnit").value.trim();
    const minStock = Math.max(0, parseInt(document.getElementById("itemMinStock").value, 10) || 0);
    const location = document.getElementById("itemLocation").value.trim();
    const notes = document.getElementById("itemNotes").value.trim();
    const storekeeper = getActiveUser();

    if (!id) {
      const initialStock = Math.max(0, parseInt(document.getElementById("itemInitialStock").value, 10) || 0);
      const newItem = {
        id: nextId("ITM", "item", 3),
        sku,
        name,
        category,
        type,
        unit,
        stokTersedia: initialStock,
        stokDitempah: 0,
        stokDipinjam: 0,
        stokRosak: 0,
        stokLupus: 0,
        minStock,
        location,
        notes,
      };
      state.items.unshift(newItem);
      addLedger({
        type: "TAMBAH_BARANG",
        item: newItem,
        deltaAvailable: initialStock,
        actor: storekeeper.name,
        actorRole: "Penjaga Stor",
        note: `Barang baharu didaftarkan di ${location}.`,
      });
      showToast(`Barang "${name}" berjaya ditambah ke stor (${initialStock} ${unit}).`);
    } else {
      const item = state.items.find((i) => i.id === id);
      if (!item) return;
      item.sku = sku;
      item.category = category;
      item.name = name;
      item.type = type;
      item.unit = unit;
      item.minStock = minStock;
      item.location = location;
      item.notes = notes;
      showToast(`Maklumat "${name}" telah dikemas kini.`);
    }

    closeModal("itemModal");
    saveState();
    renderAll();
  }

  function deleteItem(itemId) {
    const item = state.items.find((i) => i.id === itemId);
    if (!item) return;
    if (item.stokDitempah > 0 || item.stokDipinjam > 0) {
      showToast("Tidak boleh hapus barang yang masih mempunyai pinjaman atau tempahan aktif.", "error");
      return;
    }
    state.items = state.items.filter((i) => i.id !== itemId);
    state.cart = state.cart.filter((c) => c.itemId !== itemId);
    saveState();
    renderAll();
    showToast(`Barang "${item.name}" telah dipadam daripada inventori.`);
  }

  function openRestockModal(itemId) {
    const item = state.items.find((i) => i.id === itemId);
    if (!item) return;
    document.getElementById("restockItemId").value = item.id;
    document.getElementById("restockQty").value = 5;
    document.getElementById("restockNotes").value = "";
    document.getElementById("restockItemSummary").innerHTML = `
      <strong>${escapeHtml(item.name)} (${escapeHtml(item.sku)})</strong><br/>
      Baki tersedia semasa: <strong>${item.stokTersedia} ${escapeHtml(item.unit)}</strong>
    `;
    openModal("restockModal");
  }

  function handleRestockSubmit(e) {
    e.preventDefault();
    const itemId = document.getElementById("restockItemId").value;
    const qty = parseInt(document.getElementById("restockQty").value, 10) || 0;
    const notes = document.getElementById("restockNotes").value.trim();
    const item = state.items.find((i) => i.id === itemId);
    if (!item || qty <= 0) return;

    const storekeeper = getActiveUser();
    item.stokTersedia += qty;
    addLedger({
      type: "TAMBAH_STOK",
      item,
      deltaAvailable: qty,
      actor: storekeeper.name,
      actorRole: "Penjaga Stor",
      note: notes ? `Tambah stok: ${notes}` : "Penambahan stok masuk stor.",
    });

    closeModal("restockModal");
    saveState();
    renderAll();
    showToast(`+${qty} ${item.unit} "${item.name}" berjaya ditambah ke stok.`);
  }

  function openDamageModal(preselectedItemId = null) {
    const select = document.getElementById("damageItemSelect");
    const availableItems = state.items.filter((i) => i.stokTersedia > 0);
    if (availableItems.length === 0) {
      showToast("Tiada barang mempunyai stok tersedia untuk dilaporkan rosak.", "warning");
      return;
    }

    select.innerHTML = availableItems
      .map(
        (i) =>
          `<option value="${i.id}">${escapeHtml(i.name)} (${escapeHtml(i.sku)}) — Tersedia: ${i.stokTersedia} ${escapeHtml(i.unit)}</option>`
      )
      .join("");

    if (preselectedItemId && availableItems.some((i) => i.id === preselectedItemId)) {
      select.value = preselectedItemId;
    }

    updateDamageMaxHint();
    document.getElementById("damageReason").value = "";
    openModal("damageModal");
  }

  function updateDamageMaxHint() {
    const itemId = document.getElementById("damageItemSelect").value;
    const item = state.items.find((i) => i.id === itemId);
    const qtyInput = document.getElementById("damageQty");
    const hint = document.getElementById("damageAvailableHint");
    if (!item) return;
    qtyInput.max = item.stokTersedia;
    if (parseInt(qtyInput.value, 10) > item.stokTersedia) {
      qtyInput.value = item.stokTersedia;
    }
    hint.textContent = `Baki tersedia semasa: ${item.stokTersedia} ${item.unit}`;
  }

  function handleDamageSubmit(e) {
    e.preventDefault();
    const itemId = document.getElementById("damageItemSelect").value;
    const qty = parseInt(document.getElementById("damageQty").value, 10) || 0;
    const reason = document.getElementById("damageReason").value.trim();
    const item = state.items.find((i) => i.id === itemId);

    if (!item || qty <= 0 || qty > item.stokTersedia) {
      showToast("Kuantiti rosak melebihi baki stok tersedia.", "error");
      return;
    }

    const storekeeper = getActiveUser();
    // Auto deduct available stock and move to damaged count
    item.stokTersedia -= qty;
    item.stokRosak += qty;

    const dmgId = nextId("RSK-2026", "damage", 3);
    state.damageRecords.unshift({
      id: dmgId,
      itemId: item.id,
      sku: item.sku,
      itemName: item.name,
      qty,
      source: "Laporan Stor",
      relatedLoanId: null,
      relatedPerson: storekeeper.name,
      reason,
      status: "ROSAK",
      createdAt: nowIso(),
    });

    addLedger({
      type: "TOLAK_ROSAK",
      item,
      deltaAvailable: -qty,
      actor: storekeeper.name,
      actorRole: "Penjaga Stor",
      note: `Auto tolak stok (${dmgId}): ${reason}`,
    });

    closeModal("damageModal");
    saveState();
    renderAll();
    showToast(`${qty} ${item.unit} "${item.name}" direkod rosak & ditolak daripada stok tersedia.`, "warning");
  }

  function handoverLoan(loanId) {
    const loan = state.loans.find((l) => l.id === loanId);
    if (!loan || loan.status !== "DILULUSKAN") return;

    const storekeeper = getActiveUser();
    let hasReturnable = false;

    loan.items.forEach((li) => {
      if (li.qtyApproved <= 0) return;
      const item = state.items.find((i) => i.id === li.itemId);
      if (!item) return;
      item.stokDitempah = Math.max(0, item.stokDitempah - li.qtyApproved);

      if (item.type === "peralatan") {
        hasReturnable = true;
        item.stokDipinjam += li.qtyApproved;
      } else {
        // Consumable stationery permanently issued
        item.stokLupus += li.qtyApproved;
      }

      addLedger({
        type: "SERAHAN_PINJAMAN",
        item,
        deltaAvailable: 0,
        actor: storekeeper.name,
        actorRole: "Penjaga Stor",
        note: `Diserahkan kepada ${loan.borrowerName} (${loan.id}) — ${li.qtyApproved} ${li.unit} (${item.type === "peralatan" ? "Dipinjam" : "Habis Guna"}).`,
      });
    });

    loan.handedOverBy = storekeeper.name;
    loan.handedOverAt = nowIso();
    if (hasReturnable) {
      loan.status = "DIPINJAM";
    } else {
      loan.status = "DIPULANGKAN";
      loan.returnedAt = nowIso();
      loan.returnSummary = "Bekalan habis guna selesai diagihkan di kaunter stor.";
    }

    saveState();
    renderAll();
    showToast(
      hasReturnable
        ? `Serahan ${loan.id} direkodkan sebagai Sedang Dipinjam.`
        : `Bekalan ${loan.id} selesai diagihkan kepada peminjam.`
    );
  }

  function openReturnModal(loanId) {
    const loan = state.loans.find((l) => l.id === loanId);
    if (!loan || loan.status !== "DIPINJAM") return;

    document.getElementById("returnLoanId").value = loan.id;
    document.getElementById("returnGeneralNote").value = "";
    document.getElementById("returnLoanSummary").innerHTML = `
      <strong>${escapeHtml(loan.id)} &mdash; ${escapeHtml(loan.borrowerName)} (${escapeHtml(loan.borrowerDept)})</strong><br/>
      Program: ${escapeHtml(loan.purpose)} &bull; Jangka Pulang: ${formatDate(loan.returnDate)}
    `;

    const container = document.getElementById("returnItemsContainer");
    const returnables = loan.items.filter((li) => li.type === "peralatan" && li.qtyApproved > 0);
    container.innerHTML = returnables
      .map(
        (li) => `
        <div class="return-item-box" data-return-item="${li.itemId}" data-total-qty="${li.qtyApproved}">
          <div style="display:flex; justify-content:space-between; gap:8px;">
            <strong>${escapeHtml(li.name)} (${escapeHtml(li.sku)})</strong>
            <span>Jumlah dipinjam: <strong>${li.qtyApproved} ${escapeHtml(li.unit)}</strong></span>
          </div>
          <div class="form-row-3">
            <div class="field">
              <label>Pulang Baik (+Stok)</label>
              <input type="number" class="ret-good" min="0" max="${li.qtyApproved}" value="${li.qtyApproved}" required />
            </div>
            <div class="field">
              <label>Rosak (Auto Tolak)</label>
              <input type="number" class="ret-damaged" min="0" max="${li.qtyApproved}" value="0" required />
            </div>
            <div class="field">
              <label>Hilang (Auto Tolak)</label>
              <input type="number" class="ret-lost" min="0" max="${li.qtyApproved}" value="0" required />
            </div>
          </div>
          <div class="field">
            <label>Catatan Kerosakan / Kehilangan (jika ada)</label>
            <input type="text" class="ret-note" placeholder="Cth: Skrin retak / mikrofon tiada isyarat" />
          </div>
        </div>
      `
      )
      .join("");

    openModal("returnModal");
  }

  function handleReturnSubmit(e) {
    e.preventDefault();
    const loanId = document.getElementById("returnLoanId").value;
    const generalNote = document.getElementById("returnGeneralNote").value.trim();
    const loan = state.loans.find((l) => l.id === loanId);
    if (!loan || loan.status !== "DIPINJAM") return;

    const boxes = [...document.querySelectorAll("#returnItemsContainer .return-item-box")];
    const parsed = [];

    for (const box of boxes) {
      const itemId = box.dataset.returnItem;
      const total = parseInt(box.dataset.totalQty, 10);
      const good = parseInt(box.querySelector(".ret-good").value, 10) || 0;
      const damaged = parseInt(box.querySelector(".ret-damaged").value, 10) || 0;
      const lost = parseInt(box.querySelector(".ret-lost").value, 10) || 0;
      const note = box.querySelector(".ret-note").value.trim();

      if (good < 0 || damaged < 0 || lost < 0 || good + damaged + lost !== total) {
        showToast(`Jumlah Baik + Rosak + Hilang mesti bersamaan ${total}.`, "error");
        return;
      }
      if ((damaged > 0 || lost > 0) && !note) {
        showToast("Sila nyatakan catatan kerosakan atau kehilangan.", "error");
        return;
      }
      parsed.push({ itemId, total, good, damaged, lost, note });
    }

    const storekeeper = getActiveUser();
    const summaryParts = [];

    parsed.forEach(({ itemId, total, good, damaged, lost, note }) => {
      const item = state.items.find((i) => i.id === itemId);
      if (!item) return;

      item.stokDipinjam = Math.max(0, item.stokDipinjam - total);

      if (good > 0) {
        item.stokTersedia += good;
        addLedger({
          type: "PULANG_BAIK",
          item,
          deltaAvailable: good,
          actor: storekeeper.name,
          actorRole: "Penjaga Stor",
          note: `Pemulangan baik daripada ${loan.borrowerName} (${loan.id}).`,
        });
      }

      if (damaged > 0) {
        item.stokRosak += damaged;
        const dmgId = nextId("RSK-2026", "damage", 3);
        state.damageRecords.unshift({
          id: dmgId,
          itemId: item.id,
          sku: item.sku,
          itemName: item.name,
          qty: damaged,
          source: "Pemulangan Pinjaman",
          relatedLoanId: loan.id,
          relatedPerson: loan.borrowerName,
          reason: note,
          status: "ROSAK",
          createdAt: nowIso(),
        });
        addLedger({
          type: "TOLAK_ROSAK",
          item,
          deltaAvailable: 0,
          actor: storekeeper.name,
          actorRole: "Penjaga Stor",
          note: `${damaged} ${item.unit} dipulangkan rosak (${loan.id}) — kekal ditolak daripada stok tersedia.`,
        });
      }

      if (lost > 0) {
        item.stokLupus += lost;
        const dmgId = nextId("RSK-2026", "damage", 3);
        state.damageRecords.unshift({
          id: dmgId,
          itemId: item.id,
          sku: item.sku,
          itemName: item.name,
          qty: lost,
          source: "Kehilangan Semasa Pinjaman",
          relatedLoanId: loan.id,
          relatedPerson: loan.borrowerName,
          reason: note,
          status: "HILANG",
          createdAt: nowIso(),
        });
        addLedger({
          type: "HILANG",
          item,
          deltaAvailable: 0,
          actor: storekeeper.name,
          actorRole: "Penjaga Stor",
          note: `${lost} ${item.unit} hilang semasa pinjaman (${loan.id}) — kekal ditolak.`,
        });
      }

      summaryParts.push(`${item.name}: ${good} baik, ${damaged} rosak, ${lost} hilang`);
    });

    loan.status = "DIPULANGKAN";
    loan.returnedAt = nowIso();
    loan.returnSummary = summaryParts.join(" | ") + (generalNote ? ` — Catatan: ${generalNote}` : "");

    closeModal("returnModal");
    saveState();
    renderAll();
    showToast(`Pemulangan ${loan.id} direkodkan. Baki stok telah dikemas kini secara automatik.`);
  }

  function repairDamage(dmgId) {
    const rec = state.damageRecords.find((d) => d.id === dmgId);
    if (!rec || rec.status !== "ROSAK") return;
    const item = state.items.find((i) => i.id === rec.itemId);
    const storekeeper = getActiveUser();

    if (item) {
      item.stokRosak = Math.max(0, item.stokRosak - rec.qty);
      item.stokTersedia += rec.qty;
      addLedger({
        type: "BAIKI_PULIH",
        item,
        deltaAvailable: rec.qty,
        actor: storekeeper.name,
        actorRole: "Penjaga Stor",
        note: `Unit rosak (${rec.id}) selesai dibaiki dan dipulihkan ke stok tersedia.`,
      });
    }
    rec.status = "DIBAIKI";
    saveState();
    renderAll();
    showToast(`${rec.qty} unit "${rec.itemName}" dipulihkan ke stok tersedia.`);
  }

  function disposeDamage(dmgId) {
    const rec = state.damageRecords.find((d) => d.id === dmgId);
    if (!rec || rec.status !== "ROSAK") return;
    const item = state.items.find((i) => i.id === rec.itemId);
    const storekeeper = getActiveUser();

    if (item) {
      item.stokRosak = Math.max(0, item.stokRosak - rec.qty);
      item.stokLupus += rec.qty;
      addLedger({
        type: "LUPUS_ROSAK",
        item,
        deltaAvailable: 0,
        actor: storekeeper.name,
        actorRole: "Penjaga Stor",
        note: `Unit rosak (${rec.id}) dilupuskan secara kekal.`,
      });
    }
    rec.status = "DILUPUS";
    saveState();
    renderAll();
    showToast(`Rekod ${rec.id} telah dilupuskan.`);
  }

  /* =========================================================
     SLIP MODAL & PROFILE SWITCHER & CSV EXPORT
     ========================================================= */
  function openSlipModal(loanId) {
    const loan = state.loans.find((l) => l.id === loanId);
    if (!loan) return;
    const meta = STATUS_META[loan.status] || STATUS_META.MENUNGGU_KELULUSAN;
    document.getElementById("slipModalContent").innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--border); padding-bottom:10px;">
        <div>
          <strong style="font-size:16px;">SLIP PEMINJAMAN PERALATAN STOR</strong><br/>
          <span class="muted-text">No. Rujukan: ${escapeHtml(loan.id)}</span>
        </div>
        <span class="badge ${meta.badge}">${meta.label}</span>
      </div>
      <div class="form-row-2">
        <div><strong>Pemohon:</strong> ${escapeHtml(loan.borrowerName)}</div>
        <div><strong>Jabatan:</strong> ${escapeHtml(loan.borrowerDept)}</div>
        <div><strong>Tarikh Pinjam:</strong> ${formatDate(loan.startDate)}</div>
        <div><strong>Jangka Pulang:</strong> ${formatDate(loan.returnDate)}</div>
        <div><strong>Tujuan:</strong> ${escapeHtml(loan.purpose)}</div>
        <div><strong>Lokasi:</strong> ${escapeHtml(loan.location)}</div>
      </div>
      ${renderLoanItemsTable(loan, false)}
      <div class="form-row-2" style="background:var(--surface-muted); padding:10px; border-radius:10px;">
        <div>
          <strong>Pelulus:</strong> ${escapeHtml(loan.approvedBy || "Belum diproses")}<br/>
          <span class="muted-text">${loan.approverRemark ? escapeHtml(loan.approverRemark) : "-"}</span>
        </div>
        <div>
          <strong>Penjaga Stor (Serahan):</strong> ${escapeHtml(loan.handedOverBy || "Belum diserahkan")}<br/>
          <span class="muted-text">${loan.returnSummary ? escapeHtml(loan.returnSummary) : "-"}</span>
        </div>
      </div>
    `;
    openModal("slipModal");
  }

  function openProfileModal() {
    const role = state.activeRole;
    const activeId = state.activeProfileByRole[role];
    const roleProfiles = state.profiles.filter((p) => p.role === role);
    const listEl = document.getElementById("profileList");

    listEl.innerHTML = roleProfiles
      .map(
        (p) => `
        <button type="button" class="profile-option ${p.id === activeId ? "active" : ""}" data-select-profile="${p.id}">
          <div>
            <strong>${escapeHtml(p.name)}</strong><br/>
            <small class="muted-text">${escapeHtml(p.dept)} &bull; ${escapeHtml(p.phone)}</small>
          </div>
          ${p.id === activeId ? `<span class="badge badge-accent">Aktif</span>` : `<span class="muted-text">Pilih</span>`}
        </button>
      `
      )
      .join("");

    document.getElementById("addBorrowerProfileForm").hidden = role !== "peminjam";
    openModal("profileModal");
  }

  function downloadCsv(filename, headers, rows) {
    const escapeCell = (val) => `"${String(val ?? "").replace(/"/g, '""')}"`;
    const csv = [headers.map(escapeCell).join(","), ...rows.map((r) => r.map(escapeCell).join(","))].join("\r\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function exportInventoryCsv() {
    downloadCsv(
      `inventori-stor-${todayOffset(0)}.csv`,
      ["SKU", "Nama Barang", "Kategori", "Jenis", "Unit", "Tersedia", "Ditempah", "Dipinjam", "Rosak", "Diguna/Lupus", "Lokasi"],
      state.items.map((i) => [
        i.sku,
        i.name,
        i.category,
        i.type,
        i.unit,
        i.stokTersedia,
        i.stokDitempah,
        i.stokDipinjam,
        i.stokRosak,
        i.stokLupus,
        i.location,
      ])
    );
    showToast("Fail CSV inventori berjaya dimuat turun.");
  }

  function exportLedgerCsv() {
    downloadCsv(
      `log-stok-${todayOffset(0)}.csv`,
      ["ID", "Masa", "Transaksi", "SKU", "Barang", "Perubahan Tersedia", "Baki Tersedia", "Pelaku", "Peranan", "Keterangan"],
      state.ledger.map((l) => [
        l.id,
        l.timestamp,
        l.type,
        l.sku,
        l.itemName,
        l.deltaAvailable,
        l.balanceAfter,
        l.actor,
        l.actorRole,
        l.note,
      ])
    );
    showToast("Fail CSV log pergerakan stok berjaya dimuat turun.");
  }

  function setDefaultBorrowDates() {
    document.getElementById("reqStartDate").value = todayOffset(0);
    document.getElementById("reqReturnDate").value = todayOffset(2);
    const user = getActiveUser();
    if (user && user.phone) {
      document.getElementById("reqPhone").value = user.phone;
    }
  }

  /* =========================================================
     EVENT DELEGATION & INITIALIZATION
     ========================================================= */
  function bindEvents() {
    // Role tabs
    document.querySelectorAll("[data-switch-role]").forEach((btn) => {
      btn.addEventListener("click", () => switchRole(btn.dataset.switchRole));
    });

    // Subtabs
    document.querySelectorAll(".role-view").forEach((viewEl) => {
      viewEl.querySelectorAll(".subtab").forEach((btn) => {
        btn.addEventListener("click", () => activateSubtab(viewEl, btn.dataset.subtab));
      });
    });

    // Banner dynamic actions
    document.getElementById("roleBannerActions").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-banner-action]");
      if (!btn) return;
      const action = btn.dataset.bannerAction;
      if (action === "goto-my-loans") {
        activateSubtab(document.getElementById("viewPeminjam"), "peminjam-rekod");
      } else if (action === "goto-approver-queue") {
        activateSubtab(document.getElementById("viewPelulus"), "pelulus-menunggu");
      } else if (action === "open-add-item") {
        openAddItemModal();
      } else if (action === "open-damage-modal") {
        openDamageModal();
      }
    });

    // Borrower Filters & Cart
    document.getElementById("borrowerSearchInput").addEventListener("input", renderPeminjamView);
    document.getElementById("borrowerCategoryFilter").addEventListener("change", renderPeminjamView);
    document.getElementById("borrowerTypeFilter").addEventListener("change", renderPeminjamView);
    document.getElementById("myLoansStatusFilter").addEventListener("change", () => renderMyLoansList(getActiveUser()));

    document.getElementById("borrowerCatalogGrid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-add-cart]");
      if (btn) addToCart(btn.dataset.addCart);
    });

    document.getElementById("borrowerCartItems").addEventListener("click", (e) => {
      const dec = e.target.closest("[data-cart-dec]");
      const inc = e.target.closest("[data-cart-inc]");
      const rem = e.target.closest("[data-cart-remove]");
      if (dec) {
        const entry = state.cart.find((c) => c.itemId === dec.dataset.cartDec);
        if (entry) updateCartQty(entry.itemId, entry.qty - 1);
      } else if (inc) {
        const entry = state.cart.find((c) => c.itemId === inc.dataset.cartInc);
        if (entry) updateCartQty(entry.itemId, entry.qty + 1);
      } else if (rem) {
        updateCartQty(rem.dataset.cartRemove, 0);
      }
    });

    document.getElementById("borrowerCartItems").addEventListener("change", (e) => {
      if (e.target.matches("[data-cart-input]")) {
        updateCartQty(e.target.dataset.cartInput, parseInt(e.target.value, 10));
      }
    });

    document.getElementById("clearCartBtn").addEventListener("click", () => {
      state.cart = [];
      saveState();
      renderPeminjamView();
    });

    document.getElementById("borrowRequestForm").addEventListener("submit", handleBorrowSubmit);

    // Approver actions
    document.getElementById("approverSearchInput").addEventListener("input", renderPelulusView);
    document.getElementById("approverQueueList").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-approve]");
      if (btn) openApproveModal(btn.dataset.openApprove);
    });
    document.getElementById("approveForm").addEventListener("submit", handleApproveSubmit);
    document.getElementById("rejectLoanSubmitBtn").addEventListener("click", handleRejectLoan);

    // Storekeeper filters & actions
    document.getElementById("storeSearchInput").addEventListener("input", renderPenjagaView);
    document.getElementById("storeCategoryFilter").addEventListener("change", renderPenjagaView);
    document.getElementById("storeStockAlertFilter").addEventListener("change", renderPenjagaView);

    document.getElementById("openAddItemModalBtn").addEventListener("click", openAddItemModal);
    document.getElementById("openQuickDamageModalBtn").addEventListener("click", () => openDamageModal());
    document.getElementById("exportInventoryBtn").addEventListener("click", exportInventoryCsv);
    document.getElementById("exportLedgerBtn").addEventListener("click", exportLedgerCsv);
    document.getElementById("resetDemoDataBtn").addEventListener("click", resetDemoState);

    document.getElementById("itemForm").addEventListener("submit", handleItemFormSubmit);
    document.getElementById("restockForm").addEventListener("submit", handleRestockSubmit);
    document.getElementById("damageItemSelect").addEventListener("change", updateDamageMaxHint);
    document.getElementById("damageForm").addEventListener("submit", handleDamageSubmit);
    document.getElementById("returnForm").addEventListener("submit", handleReturnSubmit);

    document.getElementById("storeInventoryBody").addEventListener("click", (e) => {
      const restockBtn = e.target.closest("[data-restock-item]");
      const dmgBtn = e.target.closest("[data-report-damage]");
      const editBtn = e.target.closest("[data-edit-item]");
      const delBtn = e.target.closest("[data-delete-item]");
      if (restockBtn) openRestockModal(restockBtn.dataset.restockItem);
      else if (dmgBtn) openDamageModal(dmgBtn.dataset.reportDamage);
      else if (editBtn) openEditItemModal(editBtn.dataset.editItem);
      else if (delBtn) deleteItem(delBtn.dataset.deleteItem);
    });

    document.getElementById("storeDamageTableBody").addEventListener("click", (e) => {
      const repairBtn = e.target.closest("[data-repair-damage]");
      const disposeBtn = e.target.closest("[data-dispose-damage]");
      if (repairBtn) repairDamage(repairBtn.dataset.repairDamage);
      else if (disposeBtn) disposeDamage(disposeBtn.dataset.disposeDamage);
    });

    // Global delegated clicks for loans (cancel, slip, handover, return)
    document.body.addEventListener("click", (e) => {
      const slipBtn = e.target.closest("[data-view-slip]");
      const cancelBtn = e.target.closest("[data-cancel-loan]");
      const handoverBtn = e.target.closest("[data-handover-loan]");
      const returnBtn = e.target.closest("[data-open-return]");
      const closeModalBtn = e.target.closest("[data-close-modal]");

      if (slipBtn) openSlipModal(slipBtn.dataset.viewSlip);
      else if (cancelBtn) cancelLoan(cancelBtn.dataset.cancelLoan);
      else if (handoverBtn) handoverLoan(handoverBtn.dataset.handoverLoan);
      else if (returnBtn) openReturnModal(returnBtn.dataset.openReturn);
      else if (closeModalBtn) closeModal(closeModalBtn.dataset.closeModal);
    });

    // Close modals on backdrop click or Escape
    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) backdrop.hidden = true;
      });
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop:not([hidden])").forEach((m) => (m.hidden = true));
      }
    });

    // Print slip
    document.getElementById("printSlipBtn").addEventListener("click", () => window.print());

    // Profile Switcher
    document.getElementById("switchProfileBtn").addEventListener("click", openProfileModal);
    document.getElementById("profileList").addEventListener("click", (e) => {
      const opt = e.target.closest("[data-select-profile]");
      if (!opt) return;
      const prof = state.profiles.find((p) => p.id === opt.dataset.selectProfile);
      if (!prof) return;
      state.activeProfileByRole[prof.role] = prof.id;
      saveState();
      closeModal("profileModal");
      setDefaultBorrowDates();
      renderAll();
      showToast(`Profil ditukar kepada ${prof.name}.`);
    });

    document.getElementById("addBorrowerProfileForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("newProfileName").value.trim();
      const dept = document.getElementById("newProfileDept").value.trim();
      if (!name || !dept) return;
      const newProf = {
        id: nextId("USR", "profile", 2),
        name,
        dept,
        role: "peminjam",
        phone: "Samb. Staf",
      };
      state.profiles.push(newProf);
      state.activeProfileByRole.peminjam = newProf.id;
      document.getElementById("addBorrowerProfileForm").reset();
      saveState();
      closeModal("profileModal");
      setDefaultBorrowDates();
      renderAll();
      showToast(`Profil peminjam "${name}" dicipta dan diaktifkan.`);
    });
  }

  setDefaultBorrowDates();
  bindEvents();
  renderAll();
})();
