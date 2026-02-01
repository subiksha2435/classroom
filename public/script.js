const CLASS_DEPT = "COMPUTER SCIENCE AND BUSINESS SYSTEMS";
const CLASS_YEAR = "3";

let current = 0;
const sections = ["urgent", "upcoming", "info"];

async function load() {
  const res = await fetch("/api/announcements");
  const data = await res.json();

  urgent.innerHTML = "<h2>URGENT</h2>";
  upcoming.innerHTML = "<h2>UPCOMING</h2>";
  info.innerHTML = "<h2>INFORMATION</h2>";

  data.forEach(item => {
    if (
      (item.dept !== "ALL" && item.dept !== CLASS_DEPT) ||
      (item.year !== "ALL" && item.year !== CLASS_YEAR)
    ) return;

    const div = document.createElement("div");
    div.className = "item";
    div.innerHTML = `
      <b>${item.title}</b><br>
      ${item.message}
      ${item.poster ? `<img src="${item.poster}" class="poster">` : ""}
    `;

    if (item.priority === "urgent") {
      div.classList.add("highlight");
      urgent.appendChild(div);
    }
    if (item.priority === "upcoming") upcoming.appendChild(div);
    if (item.priority === "info") info.appendChild(div);
  });

  sections.forEach(id => document.getElementById(id).classList.add("hidden"));
  document.getElementById(sections[current]).classList.remove("hidden");
  current = (current + 1) % sections.length;
}

load();
setInterval(load, 15000);
