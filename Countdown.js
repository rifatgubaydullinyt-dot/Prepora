// делаем переменные что бы вычислить сколько осталось до след экзамена


const examDate = new Date("2027-03-06T08:00:00");



function UpdateCountdown() {
const currentDate = new Date();
const timeLeft = examDate - currentDate
// изза того что в js все в милисекундах мы делаем переменные что бы вычислить в днях, часах и тд

const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
const hours = Math.floor(timeLeft / (1000 * 60 * 60)) % 24;
const minutes = Math.floor(timeLeft / (1000 * 60)) % 60;
const seconds = Math.floor(timeLeft / (1000)) % 60;

document.getElementById("CountdownDays").textContent = days
document.getElementById("CountdownHours").textContent = hours
document.getElementById("CountdownMinutes").textContent = minutes
document.getElementById("CountdownSeconds").textContent = seconds

}

UpdateCountdown();
setInterval(UpdateCountdown, 1000);