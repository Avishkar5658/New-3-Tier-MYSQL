// ======================================================
// API SETTINGS
// ======================================================
// When the page is opened through the Node server (http://localhost:5000)
// the API is on the same address. If the HTML file is opened directly or
// from VS Code Live Server, we point to the backend on port 5000.
const API_BASE = "/api";


// ======================================================
// 1. MOBILE MENU
// ======================================================
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
        navLinks.classList.toggle("active");
    });
}

document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});


// ======================================================
// 2. LOAD TREKS FROM THE DATABASE
// ======================================================
const trekContainer = document.getElementById("trekContainer");
const searchTrek = document.getElementById("searchTrek");

let allTreks = [];
let activeDifficulty = "";


function formatDate(isoDate) {
    const parts = String(isoDate).split("-");
    const date = new Date(parts[0], parts[1] - 1, parts[2]);
    return date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

function capitalize(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
}

function showStatus(text) {
    trekContainer.innerHTML = "";
    const p = document.createElement("p");
    p.className = "trek-status";
    p.textContent = text;
    trekContainer.appendChild(p);
}

function getFavorites() {
    try {
        return JSON.parse(localStorage.getItem("exploreWithUsFavorites")) || [];
    } catch (e) {
        return [];
    }
}

function addText(parent, tag, text) {
    const el = document.createElement(tag);
    el.textContent = text;
    parent.appendChild(el);
    return el;
}

function createTrekCard(trek) {
    const card = document.createElement("div");
    card.className = "trek-card";
    card.dataset.id = trek.id;

    // Image + difficulty badge
    const imageBox = document.createElement("div");
    imageBox.className = "trek-image";

    const img = document.createElement("img");
    img.src = trek.imageUrl || "";
    img.alt = trek.destination + " Fort";
    imageBox.appendChild(img);

    const badge = document.createElement("span");
    badge.className = "difficulty " + trek.difficulty;
    badge.textContent = capitalize(trek.difficulty);
    imageBox.appendChild(badge);

    card.appendChild(imageBox);

    // Content
    const content = document.createElement("div");
    content.className = "trek-content";

    addText(content, "h3", trek.name);
    addText(content, "p", "📍 " + trek.startLocation + " → " + trek.destination);
    addText(content, "p", "📅 " + formatDate(trek.trekDate));
    addText(content, "p", "⏱️ " + trek.duration);

    const bottom = document.createElement("div");
    bottom.className = "trek-bottom";

    addText(bottom, "strong", "₹" + Number(trek.price).toLocaleString("en-IN"));

    const bookBtn = document.createElement("button");
    bookBtn.type = "button";
    bookBtn.className = "btn primary-btn book-btn";
    bookBtn.textContent = "Book Now";
    bookBtn.addEventListener("click", function () {
        openBooking(trek);
    });
    bottom.appendChild(bookBtn);

    content.appendChild(bottom);
    card.appendChild(content);

    // Favorite button (saved in the browser)
    const favoriteButton = document.createElement("button");
    favoriteButton.className = "favorite-btn";
    favoriteButton.type = "button";
    favoriteButton.textContent = getFavorites().includes(trek.name) ? "♥" : "♡";

    favoriteButton.addEventListener("click", function (event) {
        event.stopPropagation();

        let favorites = getFavorites();

        if (favorites.includes(trek.name)) {
            favorites = favorites.filter(function (item) {
                return item !== trek.name;
            });
            favoriteButton.textContent = "♡";
            showMessage("Removed from favorites.");
        } else {
            favorites.push(trek.name);
            favoriteButton.textContent = "♥";
            showMessage("❤️ Added to favorites!");
        }

        localStorage.setItem("exploreWithUsFavorites", JSON.stringify(favorites));
    });

    card.appendChild(favoriteButton);

    return card;
}

function renderTreks() {
    const searchValue = searchTrek ? searchTrek.value.toLowerCase().trim() : "";

    const visible = allTreks.filter(function (trek) {
        const matchesSearch =
            trek.name.toLowerCase().includes(searchValue) ||
            trek.destination.toLowerCase().includes(searchValue);

        const matchesDifficulty =
            !activeDifficulty || trek.difficulty === activeDifficulty;

        return matchesSearch && matchesDifficulty;
    });

    if (visible.length === 0) {
        showStatus("No treks found.");
        return;
    }

    trekContainer.innerHTML = "";
    visible.forEach(function (trek) {
        trekContainer.appendChild(createTrekCard(trek));
    });
}

async function loadTreks() {
    showStatus("Loading treks...");

    try {
        const response = await fetch(API_BASE + "/treks");

        if (!response.ok) {
            throw new Error("Server returned " + response.status);
        }

        allTreks = await response.json();
        renderTreks();
    } catch (error) {
        console.error("Could not load treks:", error);
        showStatus("Could not load treks. Please make sure the server and MySQL are running.");
    }
}

loadTreks();


// ======================================================
// 3. TREK SEARCH
// ======================================================
if (searchTrek) {
    searchTrek.addEventListener("input", function () {
        activeDifficulty = "";
        renderTreks();
    });
}


// ======================================================
// 4. FIND YOUR TREK
// ======================================================
const findTrekBtn = document.getElementById("findTrekBtn");

if (findTrekBtn) {
    findTrekBtn.addEventListener("click", function () {
        const trekChoice = prompt(
            "What type of trek do you prefer?\n\n" +
            "Type: Easy, Moderate or Difficult"
        );

        if (!trekChoice) {
            return;
        }

        const choice = trekChoice.toLowerCase().trim();

        if (!["easy", "moderate", "difficult"].includes(choice)) {
            alert("Please choose Easy, Moderate or Difficult.");
            activeDifficulty = "";
            renderTreks();
            return;
        }

        const found = allTreks.some(function (trek) {
            return trek.difficulty === choice;
        });

        if (!found) {
            alert("No " + choice + " treks are available right now.");
            return;
        }

        activeDifficulty = choice;
        if (searchTrek) {
            searchTrek.value = "";
        }
        renderTreks();

        document.getElementById("treks").scrollIntoView({ behavior: "smooth" });
        showMessage("🎯 We found a " + choice + " trek for you!");
    });
}


// ======================================================
// 5. BOOKING MODAL (saves to MySQL)
// ======================================================
const bookingModal = document.getElementById("bookingModal");
const closeBooking = document.getElementById("closeBooking");
const bookingForm = document.getElementById("bookingForm");

let selectedTrek = null;

function openBooking(trek) {
    selectedTrek = trek;

    document.getElementById("bookingTrek").value = trek.name;

    bookingModal.classList.add("active");
}

function closeBookingModal() {
    bookingModal.classList.remove("active");
}

if (closeBooking) {
    closeBooking.addEventListener("click", closeBookingModal);
}

if (bookingModal) {
    bookingModal.addEventListener("click", function (event) {
        if (event.target === bookingModal) {
            closeBookingModal();
        }
    });
}


if (bookingForm) {
    bookingForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        if (!selectedTrek) {
            showMessage("Please select a trek first.");
            return;
        }

        const submitBtn = bookingForm.querySelector(
            "button[type='submit']"
        );

        const payload = {
            trekId: selectedTrek.id,
            fullName: document.getElementById("bookingName").value.trim(),
            mobile: document.getElementById("bookingMobile").value.trim(),
            people: Number(document.getElementById("bookingPeople").value)
        };

        submitBtn.disabled = true;

        try {
            const response = await fetch(API_BASE + "/bookings", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Booking failed.");
            }

            closeBookingModal();
            bookingForm.reset();
            selectedTrek = null;

            showMessage(
                "🎉 Booking #" + data.bookingId +
                " confirmed for " + data.trek +
                "! Total: ₹" +
                Number(data.totalPrice).toLocaleString("en-IN")
            );

        } catch (error) {
            console.error("Booking error:", error);
            showMessage("❌ " + error.message);

        } finally {
            submitBtn.disabled = false;
        }
    });
}



// ======================================================
// 6. FORT DETAILS
// ======================================================
document.querySelectorAll(".details-btn").forEach(function (button) {
    button.addEventListener("click", function () {
        const card = button.closest(".fort-card");

        if (!card) {
            return;
        }

        const fortName = card.querySelector("h3").textContent;
        let message = "";

        if (fortName.includes("Rajgad")) {
            message =
                "🏰 Rajgad Fort\n\n" +
                "📍 Location: Pune district\n" +
                "🥾 Difficulty: Moderate\n" +
                "🌅 Best for: Sunrise trekking\n\n" +
                "Rajgad is one of Maharashtra's famous historic forts and offers beautiful mountain views.";
        } else if (fortName.includes("Sinhagad")) {
            message =
                "🏰 Sinhagad Fort\n\n" +
                "📍 Location: Near Pune\n" +
                "🥾 Difficulty: Easy\n" +
                "🌄 Best for: Beginners and short treks\n\n" +
                "Sinhagad is one of the most popular trekking destinations near Pune.";
        } else if (fortName.includes("Torna")) {
            message =
                "🏰 Torna Fort\n\n" +
                "📍 Location: Pune district\n" +
                "🥾 Difficulty: Difficult\n" +
                "⛰️ Best for: Experienced trekkers\n\n" +
                "Torna is also known as Prachandagad and is a popular challenging trek.";
        }

        alert(message);
    });
});


// ======================================================
// 7. NOTIFICATION
// ======================================================
function showMessage(message) {
    const notification = document.createElement("div");
    notification.className = "notification";
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(function () {
        notification.remove();
    }, 3500);
}


// ======================================================
// 8. ESC KEY CLOSES BOOKING MODAL
// ======================================================
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && bookingModal.classList.contains("active")) {
        closeBookingModal();
    }
});

console.log("🌄 Welcome to ExploreWithUs! Explore. Trek. Discover.");
