const clockElement = document.getElementById("clock");


setInterval(updateClock, 1000);


function updateClock() {
    
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const min = String(now.getMinutes()).padStart(2, "0");
    const sek = String(now.getSeconds()).padStart(2, "0");

    clockElement.textContent = `${hours}:${min}:${sek}`
}

