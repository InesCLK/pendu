const alphabet = "abcdefghijklmnopqrstuvwxyz"
const keyboard = document.querySelector("#keyboard")
const modal = document.getElementById("modal")
const start = document.getElementById("start")
const modalTitle = document.getElementById("modal-title")
const modalText = document.getElementById("modal-text")
const message = document.getElementById("message")
const vies = document.getElementById("vies")
const motElement = document.getElementById("mot")

let hide = ""
let erreurs = 0
let mot = ""
let fini = false

const mots = ["chat", "poussin", "plume", "squelette", "fantome", "citrouille", "manoir"]

start.addEventListener("click", function() {
    modal.classList.add("hidden")
    jouer()
})

function randomize(min, max) {
    return Math.round(Math.random() * (max - min) + min)
}

function jouer() {
    mot = mots[randomize(0, mots.length - 1)]
    hide = ""
    for (let i = 0; i < mot.length; i++) {
        hide += "-"
    }
    erreurs = 0
    fini = false
    message.textContent = "Choisis une lettre"
    modalTitle.textContent = "Pendu"
    modalText.textContent = "Trouve le mot avant que le dessin soit complet."
    start.textContent = "Jouer"
    afficher()
    clavier()
}

function clavier() {
    keyboard.innerHTML = ""
    for (let i = 0; i < alphabet.length; i++) {
        const btn = document.createElement("button")
        btn.textContent = alphabet[i]
        btn.classList.add("btn")
        btn.addEventListener("click", function() {
            cliquer(alphabet[i], btn)
        })
        keyboard.appendChild(btn)
    }
}

function afficher() {
    motElement.textContent = hide
    vies.textContent = "Erreurs : " + erreurs + " / 6"

    const parties = document.querySelectorAll(".part")
    for (let i = 0; i < parties.length; i++) {
        if (i < erreurs) {
            parties[i].classList.add("visible")
        } else {
            parties[i].classList.remove("visible")
        }
    }
}

function cliquer(lettre, btn) {
    if (fini || btn.classList.contains("used")) return

    let trouve = false
    let nouveauHide = ""

    for (let i = 0; i < mot.length; i++) {
        if (lettre === mot[i]) {
            trouve = true
            nouveauHide += lettre
        } else {
            nouveauHide += hide[i]
        }
    }

    hide = nouveauHide
    btn.classList.add("used")

    if (trouve) {
        btn.classList.add("good")
        message.textContent = "Bien joue !"
    } else {
        btn.classList.add("bad")
        erreurs++
        message.textContent = "Rate !"
    }

    afficher()

    if (hide === mot) {
        fini = true
        modalTitle.textContent = "Bravo !"
        modalText.textContent = "Le mot etait bien " + mot + "."
        start.textContent = "Rejouer"
        setTimeout(function() {
            modal.classList.remove("hidden")
        }, 650)
    } else if (erreurs >= 6) {
        fini = true
        modalTitle.textContent = "Perdu !"
        modalText.textContent = "Le mot etait " + mot + "."
        start.textContent = "Rejouer"
        setTimeout(function() {
            modal.classList.remove("hidden")
        }, 650)
    }
}