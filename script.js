
function updateClock() {

    // Get current date and time
    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    // AM and PM
    const ampm = hours >= 12 ? "PM" : "AM";

    // Convert 24-hour to 12-hour format
    hours = hours % 12 || 12;

    // Add leading zero
    const h = String(hours).padStart(2, "0");
    const m = String(minutes).padStart(2, "0");
    const s = String(seconds).padStart(2, "0");

    // Display digital time
    document.getElementById("time").textContent =
        `${h}:${m}:${s}`;

    document.getElementById("ampm").textContent = ampm;

    // Display day
    document.getElementById("day").textContent =
        now.toLocaleDateString("en-US", {
            weekday: "long"
        });

    // Display date
    document.getElementById("date").textContent =
        now.toLocaleDateString("en-US", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

}

// Start clock immediately
updateClock();

// Update every second
setInterval(updateClock, 1000);
