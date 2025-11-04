
const progressText = document.querySelector(".progress-text");
const progressBar = document.querySelector(".progress");
const durationMs = 10000;
const intervalMs = 1000;
let percent = 100;

let setIntervalId = setInterval(countdownProgressBar, intervalMs);

function countdownProgressBar() {

    progressText.textContent = percent + "%";
    progressBar.style.transform = "scaleX(" + (percent/100) + ")";

    // Nya procenten som ska visas
    percent =  percent - (intervalMs / durationMs * 100);
   
    if(percent <= -1) {
        progressText.textContent = "0%";
        clearInterval(setIntervalId);
    }

}