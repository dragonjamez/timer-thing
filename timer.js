start = document.getElementById("startTimer")
stop = document.getElementById("stopTimer")
reset = document.getElementById("resetTimer")
x1 = document.getElementById("timerthing")

start.onclick = function () {
    x11 = setInterval(timer,1000)
    }
x = 0
x11 = 0 
function timer() {
    x = x + 1
    x1.textContent = x
}
stop.onclick = function() {
    clearInterval(x11)
}
reset.onclick = function() {
    clearInterval(x11)
        x1.textContent = 0
        x = 0
}


