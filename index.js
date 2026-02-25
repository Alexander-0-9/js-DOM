let secret = Math.floor(Math.random() * 101)
let guesses = 0

let input = document.getElementById("input")
let result = document.getElementById("result")
let guessCountText = document.getElementById("guessCount")

document.getElementById("checkBtn").onclick = function () {

    let guess = Number(input.value)
    guesses++
    guessCountText.innerHTML = "Antall gjett: " + guesses

    if (guess === secret) {
        result.innerHTML = "Riktig! Du brukte " + guesses + " gjett!"
    }
    else if (guess < secret) {
        result.innerHTML = "For lavt"
    }
    else {
        result.innerHTML = "For høyt"
    }
}

document.getElementById("randomBtn").onclick = function () {
    input.value = Math.floor(Math.random() * 101)
}

document.getElementById("resetBtn").onclick = function () {
    secret = Math.floor(Math.random() * 101)
    guesses = 0
    guessCountText.innerHTML = "Antall gjett: 0"
    result.innerHTML = ""
    input.value = ""
}

document.getElementById("closeBtn").onclick = function () {
    window.close()
}