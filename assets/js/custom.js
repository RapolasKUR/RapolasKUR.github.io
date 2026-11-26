// 11 laboratorinis darbas - JavaScript formos

// 11 laboratorinis darbas

let forma = document.getElementById("kontaktForma");
let siusti = document.getElementById("siusti");
let rezultatai = document.getElementById("rezultatai");
let vidurkis = document.getElementById("vidurkis");

let laukai = forma.querySelectorAll("input");

// Tikriname ar visi laukai uzpildyti

forma.addEventListener("input", function () {

    let uzpildyta = true;

    for (let i = 0; i < laukai.length; i++) {
        if (laukai[i].value.trim() == "") {
            uzpildyta = false;
        }
    }

    siusti.disabled = !uzpildyta;

});

// Formos duomenu surinkimas

forma.addEventListener("submit", function (event) {

    event.preventDefault();

    let duomenys = {
        vardas: document.getElementById("vardas").value,
        pavarde: document.getElementById("pavarde").value,
        pastas: document.getElementById("pastas").value,
        telefonas: document.getElementById("telefonas").value,
        adresas: document.getElementById("adresas").value,
        vertinimas1: Number(document.getElementById("vertinimas1").value),
        vertinimas2: Number(document.getElementById("vertinimas2").value),
        vertinimas3: Number(document.getElementById("vertinimas3").value)
    };

    // Duomenu isvedimas konsoleje

    console.log(duomenys);

    // Duomenu isvedimas puslapyje

    rezultatai.style.whiteSpace = "pre-line";

    rezultatai.textContent =
        "Įvesti duomenys:\n\n" +
        "Vardas: " + duomenys.vardas + "\n" +
        "Pavardė: " + duomenys.pavarde + "\n" +
        "El. paštas: " + duomenys.pastas + "\n" +
        "Tel. numeris: " + duomenys.telefonas + "\n" +
        "Adresas: " + duomenys.adresas + "\n" +
        "Dizaino vertinimas: " + duomenys.vertinimas1 + "\n" +
        "Informacijos vertinimas: " + duomenys.vertinimas2 + "\n" +
        "Patogumo vertinimas: " + duomenys.vertinimas3;

    // Vidurkio skaiciavimas

    let suma = duomenys.vertinimas1 +
               duomenys.vertinimas2 +
               duomenys.vertinimas3;

    let atsakymas = suma / 3;

    vidurkis.textContent =
        duomenys.vardas + " " +
        duomenys.pavarde + ": " +
        atsakymas.toFixed(2);

});
