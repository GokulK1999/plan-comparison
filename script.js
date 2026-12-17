const table = document.querySelector("#plans");
const button = document.querySelector("#highlight");
const statusText = document.querySelector("#status");
const radios = document.querySelectorAll('input[name="plans"]');

// Must match the breakpoint in style.css
const narrowScreen = window.matchMedia("(max-width: 40rem)");

// Position of each plan's cell within a row
const planColumns = { basic: 0, plus: 1, elite: 2 };

function getVisiblePlans() {
  // Wide screens show every plan, narrow screens show the chosen pair
  return narrowScreen.matches
    ? table.dataset.plans.split("-")
    : Object.keys(planColumns);
}

function update() {
  const isOn = button.getAttribute("aria-pressed") === "true";
  const visiblePlans = getVisiblePlans();
  const rows = table.querySelectorAll("tbody tr");
  let count = 0;

  rows.forEach((row) => {
    const cells = row.querySelectorAll("td");
    const values = visiblePlans.map((plan) =>
      cells[planColumns[plan]].textContent.trim()
    );

    // A Set drops duplicates, so more than one entry means a difference
    const differs = isOn && new Set(values).size > 1;

    row.classList.toggle("differs", differs);
    row.querySelector(".tag")?.remove();

    if (differs) {
      count += 1;
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = " Differs";
      row.querySelector("th").append(tag);
    }
  });

  statusText.textContent = isOn
    ? `${count} of ${rows.length} features differ between the plans shown.`
    : "";
}

button.addEventListener("click", () => {
  const isOn = button.getAttribute("aria-pressed") === "true";
  button.setAttribute("aria-pressed", String(!isOn));
  update();
});

radios.forEach((radio) => {
  radio.addEventListener("change", () => {
    table.dataset.plans = radio.value;
    update();
  });
});

narrowScreen.addEventListener("change", update);

// Browsers can restore the last radio choice after a reload
table.dataset.plans = document.querySelector('input[name="plans"]:checked').value;
update();