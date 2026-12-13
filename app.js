
(() => {
  const menuToggle = document.querySelector("#menuToggle");
  const siteNav = document.querySelector("#siteNav");

  const closeMenu = () => {
    if (!siteNav || !menuToggle) return;
    siteNav.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
  };

  menuToggle?.addEventListener("click", () => {
    const open = siteNav?.hidden ?? true;
    if (siteNav) siteNav.hidden = !open;
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  document.addEventListener("click", event => {
    if (
      siteNav &&
      !siteNav.hidden &&
      !siteNav.contains(event.target) &&
      !menuToggle?.contains(event.target)
    ) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });

  document.querySelectorAll("#siteNav a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  window.lucide?.createIcons?.();

  // ---------- ข้อมูลสมาชิก 62 คน ----------
  const teamSearch = document.querySelector("#teamSearch");
  const teamCards = [
    ...document.querySelectorAll("[data-team-member]")
  ];

  const teamResultCount = document.querySelector("#teamResultCount");
  const teamNoResults = document.querySelector("#teamNoResults");

  const teamDetails = [
    ["4/5", "วิทย์ - คณิต (พลังสิบ)"],
    ["4/5", "วิทย์ - คณิต (พลังสิบ)"],
    ["4/5", "วิทย์ - คณิต (พลังสิบ)"],
    ["4/9", "วิทย์-คณิต"],
    ["4/5", "วิทย์ - คณิต (พลังสิบ)"],
    ["5/7", "วิทย์-คณิต"],
    ["4/5", "วิทย์ - คณิต (พลังสิบ)"],
    ["4/6", "วิทย์ - คณิต (พลังสิบ)"],
    ["4/2", "SMET"],
    ["4/5", "วิทย์ - คณิต (พลังสิบ)"],
    ["4/5", "วิทย์ - คณิต (พลังสิบ)"],
    ["4/2", "SMET"],
    ["4/5", "วิทย์ - คณิต (พลังสิบ)"],
    ["5/7", "วิทย์-คณิต"],
    ["5/13", "ศิลป์-ภาษา"],
    ["4/1", "SMTE"],
    ["5/7", "วิทย์-คณิต"],
    ["4/2", "SMET"],
    ["4/5", "วิทย์ - คณิต (พลังสิบ)"],
    ["4/6", "วิทย์ - คณิต (พลังสิบ)"],
    ["4/5", "วิทย์ - คณิต (พลังสิบ)"],
    ["4/7", "วิทย์-คณิต"],
    ["4/7", "วิทย์-คณิต"],
    ["4/16", "วิทย์-คณิต"],
    ["4/2", "SMET"],
    ["4/7", "วิทย์-คณิต"],
    ["4/1", "SMTE"],
    ["4/7", "วิทย์-คณิต"],
    ["4/1", "SMET"],
    ["4/2", "SMTE"],
    ["4/7", "วิทย์-คณิต"],
    ["4/9", "วิทย์-คณิต"],
    ["4/5", "วิทย์ - คณิต (พลังสิบ)"],
    ["4/3", "IEP"],
    ["4/6", "วิทย์ - คณิต (พลังสิบ)"],
    ["4/15", "ศิลป์-คำนวณ"],
    ["4/6", "วิทย์ - คณิต (พลังสิบ)"],
    ["4/2", "SMET"],
    ["4/2", "SMET"],
    ["4/3", "IEP"],
    ["4/5", "วิทย์ - คณิต (พลังสิบ)"],
    ["4/6", "วิทย์ - คณิต (พลังสิบ)"],
    ["4/4", "วิทย์-คณิต-เทคโนโลยี"],
    ["4/16", "ศิลป์-คำนวณ"],
    ["4/1", "SMTE"],
    ["4/5", "วิทย์ - คณิต (พลังสิบ)"],
    ["4/9", "วิทย์-คณิต"],
    ["4/5", "วิทย์ - คณิต (พลังสิบ)"],
    ["4/7", "วิทย์-คณิต"],
    ["4/9", "วิทย์-คณิต"],
    ["4/9", "วิทย์-คณิต"],
    ["4/5", "วิทย์ - คณิต (พลังสิบ)"],
    ["4/5", "วิทย์ - คณิต (พลังสิบ)"],
    ["4/3", "IEP"],
    ["4/5", "วิทย์ - คณิต (พลังสิบ)"],
    ["4/2", "SMET"],
    ["4/2", "SMET"],
    ["4/5", "วิทย์ - คณิต (พลังสิบ)"],
    ["4/9", "วิทย์-คณิต"],
    ["4/5", "วิทย์ - คณิต (พลังสิบ)"],
    ["4/9", "วิทย์-คณิต"],
    ["4/8", "วิทย์-คณิต"]
  ];

  // ---------- เพิ่มข้อมูลใต้ชื่อสมาชิก ----------
  teamCards.forEach((card, index) => {
    const data = teamDetails[index];
    if (!data) return;

    const [room, program] = data;

    // เพิ่มข้อมูลสำหรับระบบค้นหา
    const oldSearch = card.dataset.search || "";
    card.dataset.search = `${oldSearch} ${room} ${program}`;

    // ป้องกันการเพิ่มข้อมูลซ้ำ
    if (card.querySelector(".team-member-detail")) return;

    const detail = document.createElement("div");
    detail.className = "team-member-detail";

    const roomLine = document.createElement("div");
    roomLine.textContent = `ชั้นเรียน: ${room}`;

    const programLine = document.createElement("div");
    programLine.textContent = `แผนการเรียน: ${program}`;

    detail.append(roomLine, programLine);
    card.appendChild(detail);
  });

  // ---------- ระบบค้นหาสมาชิก ----------
  teamSearch?.addEventListener("input", () => {
    const query = teamSearch.value.trim().toLocaleLowerCase("th");
    let visible = 0;

    teamCards.forEach(card => {
      const searchableText = (
        `${card.dataset.search || ""} ${card.textContent}`
      ).toLocaleLowerCase("th");

      const match = searchableText.includes(query);

      card.hidden = !match;

      if (match) visible++;
    });

    if (teamResultCount) {
      teamResultCount.textContent =
        `แสดง ${visible} จาก ${teamCards.length} รายชื่อ`;
    }

    if (teamNoResults) {
      teamNoResults.hidden = visible !== 0;
    }
  });

  // ---------- ปีปัจจุบันใน Footer ----------
  const year = document.querySelector("#year");

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
})();
