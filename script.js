// Summit Law Firm — practice website. All data below is sample data.
const practiceAreas = [
  { name: "Family Law", category: "personal", blurb: "Sample help with family matters, custody questions and settlements.", detail: "Consultation: 45 min" },
  { name: "Corporate Law", category: "business", blurb: "Sample support for company setup, contracts and governance.", detail: "Consultation: 60 min" },
  { name: "Property Law", category: "property", blurb: "Sample guidance on buying, selling and disputing property.", detail: "Consultation: 45 min" },
  { name: "Employment Law", category: "business", blurb: "Sample advice on workplace contracts, policies and disputes.", detail: "Consultation: 30 min" },
  { name: "Tax Advisory", category: "business", blurb: "Sample overview of tax planning for individuals and firms.", detail: "Consultation: 60 min" },
  { name: "Civil Litigation", category: "personal", blurb: "Sample representation outline for civil claims and court cases.", detail: "Consultation: 60 min" }
];

const grid = document.getElementById("areaGrid");
const emptyMsg = document.getElementById("areaEmpty");
const searchInput = document.getElementById("areaSearch");
let activeFilter = "all";

function renderAreas() {
  const query = searchInput.value.trim().toLowerCase();
  const visible = practiceAreas.filter(area =>
    (activeFilter === "all" || area.category === activeFilter) &&
    (area.name + " " + area.blurb).toLowerCase().includes(query)
  );
  grid.innerHTML = visible.map(area => `
    <article class="card">
      <span class="tag">${area.category}</span>
      <h3>${area.name}</h3>
      <p>${area.blurb}</p>
      <div class="meta"><span>${area.detail}</span><span>Sample</span></div>
    </article>`).join("");
  emptyMsg.hidden = visible.length > 0;
}

document.querySelectorAll(".chip").forEach(chip => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    activeFilter = chip.dataset.filter;
    renderAreas();
  });
});
searchInput.addEventListener("input", renderAreas);
renderAreas();

// Mobile navigation
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");
navToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});

// FAQ accordion
document.querySelectorAll(".faq-q").forEach(btn => {
  btn.addEventListener("click", () => {
    const answer = btn.nextElementSibling;
    const willOpen = answer.hidden;
    document.querySelectorAll(".faq-a").forEach(a => { a.hidden = true; });
    document.querySelectorAll(".faq-q").forEach(q => q.setAttribute("aria-expanded", "false"));
    answer.hidden = !willOpen;
    btn.setAttribute("aria-expanded", String(willOpen));
  });
});

// Consultation form validation (demo only — nothing is sent)
document.getElementById("consultForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("fName").value.trim();
  const email = document.getElementById("fEmail").value.trim();
  const area = document.getElementById("fArea").value;
  const date = document.getElementById("fDate").value;
  const message = document.getElementById("fMsg").value.trim();
  const error = document.getElementById("formError");
  const success = document.getElementById("formSuccess");
  error.textContent = "";
  success.textContent = "";

  if (name.length < 3) { error.textContent = "Please enter your full name."; return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { error.textContent = "Please enter a valid email address."; return; }
  if (!area) { error.textContent = "Please select a practice area."; return; }
  if (!date || new Date(date) < new Date(new Date().toDateString())) {
    error.textContent = "Please choose a preferred date that is today or later."; return;
  }
  if (message.length < 10) { error.textContent = "Please add a brief summary (at least 10 characters)."; return; }

  success.textContent = `Thank you, ${name}. Your sample ${area} consultation request for ${date} was validated in the browser. This is a demo — nothing was sent.`;
  event.target.reset();
});
