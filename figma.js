let inches = document.querySelector("input")
let result = document.querySelector("#result")

function calcMeters() {
    let meters = +inches.value * 0.0254
    result.innerText = meters + " m"
}