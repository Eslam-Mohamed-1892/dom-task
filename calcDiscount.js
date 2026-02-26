let oSpan = document.querySelector("#oSpan")
let aSpan = document.querySelector("#aSpan")
let intput1 = document.querySelector(".input1") 
let intput2 = document.querySelector(".input2") 


function CalcDiscount(){
    let originalPrice = +intput1.value;
    let discount = (+intput2.value / 100) * originalPrice
    let priceAfterDiscount = originalPrice - discount

    oSpan.innerText = originalPrice
    aSpan.innerText = priceAfterDiscount
}





