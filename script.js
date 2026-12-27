// 1. Live Bottles Saved Counter
const bottleCounter = document.getElementById("bottleCounter");
let savedCount = 12480;

setInterval(() => {
    savedCount += Math.floor(Math.random() * 2) + 1;
    bottleCounter.textContent = savedCount.toLocaleString();
}, 3200);

// 2. Interactive Benefit Tabs
const tabButtons = document.querySelectorAll(".tab-btn");
const benefitPanels = document.querySelectorAll(".benefit-panel");

tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const target = btn.dataset.tab;

        tabButtons.forEach((b) => b.classList.remove("active"));
        benefitPanels.forEach((p) => p.classList.remove("active"));

        btn.classList.add("active");
        document.getElementById(`panel-${target}`).classList.add("active");
    });
});

// 3. Drop-Off Kiosk Locations & Filtering
const dropoffLocations = [
    {
        name: "Spritzer Eco-Park Kiosk",
        address: "Air Kuning, Taiping, Perak",
        region: "north",
        hours: "Daily, 9:00 AM – 6:00 PM"
    },
    {
        name: "Kangar Jaya Drop-Off Point",
        address: "Jalan Kangar-Alor Setar, Perlis",
        region: "north",
        hours: "Daily, 10:00 AM – 10:00 PM"
    },
    {
        name: "Gurney Plaza Reverse Vending",
        address: "Persiaran Gurney, Penang",
        region: "north",
        hours: "Daily, 10:00 AM – 10:00 PM"
    },
    {
        name: "KL Sentral Eco Hub",
        address: "Brickfields, Kuala Lumpur",
        region: "central",
        hours: "Daily, 7:00 AM – 11:00 PM"
    },
    {
        name: "Sunway Pyramid Green Box",
        address: "Bandar Sunway, Selangor",
        region: "central",
        hours: "Daily, 10:00 AM – 10:00 PM"
    },
    {
        name: "Mid Valley Southkey Kiosk",
        address: "Johor Bahru, Johor",
        region: "south",
        hours: "Daily, 10:00 AM – 10:00 PM"
    }
];

const locationsGrid = document.getElementById("locationsGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

function renderLocations(region = "all") {
    const filtered =
        region === "all"
            ? dropoffLocations
            : dropoffLocations.filter((loc) => loc.region === region);

    locationsGrid.innerHTML = filtered
        .map(
            (loc) => `
      <div class="location-card">
        <h3>${loc.name}</h3>
        <p>${loc.address}<br /><small>${loc.hours}</small></p>
        <span class="location-tag">${loc.region.toUpperCase()}</span>
      </div>
    `
        )
        .join("");
}

filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderLocations(btn.dataset.region);
    });
});

renderLocations();

// 4. Take the Pledge Modal
const pledgeModal = document.getElementById("pledgeModal");
const openTriggers = [
    document.getElementById("navPledgeBtn"),
    document.getElementById("heroPledgeBtn")
];
const closeModalBtn = document.getElementById("closeModal");
const doneModalBtn = document.getElementById("doneModalBtn");
const pledgeForm = document.getElementById("pledgeForm");
const pledgeFormView = document.getElementById("pledgeFormView");
const pledgeSuccessView = document.getElementById("pledgeSuccessView");
const userNameDisplay = document.getElementById("userNameDisplay");

function openModal() {
    pledgeModal.classList.add("open");
    pledgeModal.setAttribute("aria-hidden", "false");
}

function closeModal() {
    pledgeModal.classList.remove("open");
    pledgeModal.setAttribute("aria-hidden", "true");
}

openTriggers.forEach((btn) => btn.addEventListener("click", openModal));
closeModalBtn.addEventListener("click", closeModal);
doneModalBtn.addEventListener("click", closeModal);

pledgeModal.addEventListener("click", (e) => {
    if (e.target === pledgeModal) closeModal();
});

pledgeForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("pledgeName").value.trim() || "Friend";
    userNameDisplay.textContent = name;
    pledgeFormView.classList.add("hidden");
    pledgeSuccessView.classList.remove("hidden");
    savedCount += 1;
    bottleCounter.textContent = savedCount.toLocaleString();
});