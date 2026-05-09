function updateCountdowns() {
    const now = new Date().getTime();
    const theatricalDate = new Date("June 4, 2026 00:00:00").getTime();
    const youtubeDate = new Date("June 19, 2026 17:00:00").getTime();
    function calculate(target, elementId) {
        const distance = target - now;
        if (distance < 0) {
            document.getElementById(elementId).innerHTML = "Released";
            return;
        }
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        document.getElementById(elementId).innerHTML = days + "d " + hours + "h " + minutes + "m " + seconds + "s";
    }
    calculate(theatricalDate, "theatrical-timer");
    calculate(youtubeDate, "youtube-timer");
}
setInterval(updateCountdowns, 1000);
updateCountdowns();