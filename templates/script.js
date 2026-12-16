
document.addEventListener("DOMContentLoaded", function () {
    const timerElement = document.getElementById("timer");
    const quizForm = document.getElementById("quizForm");

    if (!timerElement || !quizForm) return;

    let timeLeft = 75;

    const countdown = setInterval(function () {
        timeLeft--;
        timerElement.textContent = timeLeft;

        if (timeLeft <= 10) {
            timerElement.style.color = "red";
        }

        if (timeLeft <= 0) {
            clearInterval(countdown);
            alert("Time is over! Your quiz will be submitted.");
            quizForm.submit();
        }
    }, 1000);
});
