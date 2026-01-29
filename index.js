/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

let inputfield = document.getElementById("input-el")
let pEl1 = document.getElementById("length")
let pEl2 = document.getElementById("volume")
let pEl3 = document.getElementById("mass")
let btnEl = document.getElementById("btn")

btnEl.addEventListener("click", function () {
    let inputvalue = inputfield.value
    // pEl.textContent = inputvalue
    pEl1.innerHTML = `${inputvalue} meters = ${(inputvalue*3.281).toFixed(3)} feet | ${inputvalue} feet = ${(inputvalue/3.281).toFixed(3)} meters`
    pEl2.innerHTML = `${inputvalue} liters = ${(inputvalue*0.264).toFixed(3)} gallons | ${inputvalue} gallons = ${(inputvalue/0.264).toFixed(3)} liters`
    pEl3.innerHTML = `${inputvalue} kilos = ${(inputvalue*2.204).toFixed(3)} pounds | ${inputvalue} pounds = ${(inputvalue/2.204).toFixed(3)} kilos`
})



// 20 meters = 65.616 feet | 20 feet = 6.096 meters
// 20 liters = 5.284 gallons | 20 gallons = 75.708 liters
// 20 kilos = 44.092 pounds | 20 pounds = 9.072 kilos