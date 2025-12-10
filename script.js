const karzina = document.querySelector(".karzina");
const cart = document.querySelector(".cart");
const nav = document.querySelector(".nav")
const burgerManu = document.querySelector(".burgerManu")
const burgerLine = document.querySelectorAll(".burger_line")

karzina.onclick = () => {
    cart.classList.toggle("activ");
    nav.classList.remove("activ");
    burgerLine.forEach(el => el.classList.remove("show"))
}

burgerManu.onclick = () => {
    nav.classList.toggle("activ")
    burgerLine.forEach(el => el.classList.toggle("show"))
    cart.classList.remove("activ")
}