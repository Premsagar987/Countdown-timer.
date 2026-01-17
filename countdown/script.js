
let timer = null;
let isRunning = false;

function toggleCountdown() {
    const button = document.getElementById("toggleBtn");
    const result = document.getElementById("result");
    const alarm = document.getElementById("alarmSound");

    // STOP / RESET MODE
    if (isRunning) {
        clearInterval(timer);
        alarm.pause();
        alarm.currentTime = 0;

        isRunning = false;
        button.textContent = "Start Countdown";
        result.textContent = "Countdown reset";
        return;
    }

    // START MODE
    const dateValue = document.getElementById("date").value;
    const timeValue = document.getElementById("time").value;

    if (!dateValue || !timeValue) {
        result.textContent = "Please select date & time";
        return;
    }

    const targetDateTime = new Date(`${dateValue} ${timeValue}`);

    isRunning = true;
    button.textContent = "Stop Countdown";

    timer = setInterval(() => {
        const now = new Date();
        const diff = targetDateTime - now;

        if (diff <= 0) {
            clearInterval(timer);
            alarm.play();

            isRunning = false;
            button.textContent = "Start Countdown";
            result.textContent = "⏰ Time's Up!";
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        result.textContent = `${days}d ${hours}h ${minutes}m ${seconds}s`;
    }, 1000);
}
