
// ==========================================
// 11 LABORATORINIS DARBAS
// Kontaktu forma
// ==========================================

if (document.getElementById("kontaktForma")) {

    let forma = document.getElementById("kontaktForma");
    let siusti = document.getElementById("siusti");
    let isvalyti = document.getElementById("isvalyti");
    let rezultatai = document.getElementById("rezultatai");
    let vidurkis = document.getElementById("vidurkis");
    let telefonas = document.getElementById("telefonas");

    let laukai = forma.querySelectorAll("input");

    // Lauku validacija

    function tikrintiLauka(laukas) {

        let reiksme = laukas.value.trim();
        let klaida = "";

        if (reiksme == "") {

            klaida = "Užpildykite šį lauką";

        }

        else if (laukas.id == "vardas" || laukas.id == "pavarde") {

            if (!/^\p{L}+$/u.test(reiksme)) {
                klaida = "Galima įvesti tik raides";
            }

        }

        else if (laukas.id == "pastas") {

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reiksme)) {
                klaida = "Neteisingas el. pašto formatas";
            }

        }

        else if (laukas.id == "telefonas") {

            if (!/^\+370 6\d{2} \d{5}$/.test(reiksme)) {
                klaida = "Numeris turi būti +370 6XX XXXXX";
            }

        }

        else if (laukas.type == "number") {

            let skaicius = Number(reiksme);

            if (skaicius < 1 || skaicius > 10 ||
                !Number.isInteger(skaicius)) {

                klaida = "Įveskite sveikąjį skaičių nuo 1 iki 10";

            }

        }

        return klaida;

    }

    // Klaidu atvaizdavimas

    function rodytiKlaida(laukas) {

        let klaida = tikrintiLauka(laukas);
        let tekstas = document.getElementById(laukas.id + "Klaida");

        tekstas.textContent = klaida;

        if (klaida != "") {

            laukas.style.borderColor = "red";

        } else {

            laukas.style.borderColor = "green";

        }

    }

    // Siuntimo mygtuko aktyvumas

    function tikrintiForma() {

        let teisinga = true;

        for (let i = 0; i < laukai.length; i++) {

            if (tikrintiLauka(laukai[i]) != "") {

                teisinga = false;

            }

        }

        siusti.disabled = !teisinga;

    }

    // Automatinis telefono formatavimas

    telefonas.maxLength = 14;

    telefonas.addEventListener("input", function () {

        let numeris = telefonas.value.replace(/\D/g, "");

        if (numeris.startsWith("370")) {

            numeris = numeris.slice(3);

        }

        numeris = numeris.slice(0, 8);

        if (numeris.length == 0) {

            telefonas.value = "";

        }

        else if (numeris.length <= 3) {

            telefonas.value = "+370 " + numeris;

        }

        else {

            telefonas.value = "+370 " +
                numeris.slice(0, 3) + " " +
                numeris.slice(3);

        }

    });

    // Validacija realiu laiku

    forma.addEventListener("input", function (event) {

        rodytiKlaida(event.target);
        tikrintiForma();

    });

    forma.addEventListener("focusout", function (event) {

        if (event.target.tagName == "INPUT") {

            rodytiKlaida(event.target);
            tikrintiForma();

        }

    });

    // Formos pateikimas

    forma.addEventListener("submit", function (event) {

        event.preventDefault();

        tikrintiForma();

        if (siusti.disabled) {

            return;

        }

        // JavaScript objekto sukurimas

        let duomenys = {

            vardas: document.getElementById("vardas").value.trim(),
            pavarde: document.getElementById("pavarde").value.trim(),
            pastas: document.getElementById("pastas").value.trim(),
            telefonas: telefonas.value,
            adresas: document.getElementById("adresas").value.trim(),

            vertinimas1: Number(document.getElementById("vertinimas1").value),
            vertinimas2: Number(document.getElementById("vertinimas2").value),
            vertinimas3: Number(document.getElementById("vertinimas3").value)

        };

        // Isvedimas konsoleje

        console.log(duomenys);

        // Isvedimas svetaineje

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

    // Formos isvalymas

    isvalyti.addEventListener("click", function () {

        forma.reset();

        rezultatai.textContent = "";
        vidurkis.textContent = "";

        for (let i = 0; i < laukai.length; i++) {

            laukai[i].style.borderColor = "";

            document.getElementById(
                laukai[i].id + "Klaida"
            ).textContent = "";

        }

        siusti.disabled = true;

    });

    tikrintiForma();

    console.log("11 LD JavaScript įkeltas");

}


// ==========================================
// 12 LABORATORINIS DARBAS
// Kompetenciju pazangos modulis
// ==========================================

if (document.getElementById("competences")) {

    // 1. Igudziu masyvas

    let igudziai = [

        {
            pavadinimas: "SCADA sistemos",
            busena: "Planuojama",
            xp: 60,
            ikona: "bi-display"
        },

        {
            pavadinimas: "Pramoninė robotika",
            busena: "Planuojama",
            xp: 70,
            ikona: "bi-robot"
        },

        {
            pavadinimas: "CNC programavimas",
            busena: "Mokomasi",
            xp: 40,
            ikona: "bi-gear"
        },

        {
            pavadinimas: "Python programavimas",
            busena: "Mokomasi",
            xp: 50,
            ikona: "bi-code-slash"
        },

        {
            pavadinimas: "Pramoniniai tinklai",
            busena: "Mokomasi",
            xp: 40,
            ikona: "bi-diagram-3"
        },

        {
            pavadinimas: "PLC programavimas",
            busena: "Atlikta",
            xp: 70,
            ikona: "bi-cpu"
        },

        {
            pavadinimas: "MATLAB",
            busena: "Atlikta",
            xp: 60,
            ikona: "bi-graph-up"
        },

        {
            pavadinimas: "Elektrotechnika",
            busena: "Atlikta",
            xp: 50,
            ikona: "bi-lightning-charge"
        }

    ];

    // 2. Korteliu generavimas

    function rodytiIgudzius() {

        document.getElementById("planuojama").innerHTML = "";
        document.getElementById("mokomasi").innerHTML = "";
        document.getElementById("atlikta").innerHTML = "";

        for (let i = 0; i < igudziai.length; i++) {

            let igudis = igudziai[i];

            let kortele = document.createElement("div");

            kortele.className = "competence-card";

            kortele.innerHTML = `

                <div class="competence-icon">
                    <i class="bi ${igudis.ikona}"></i>
                </div>

                <h4>${igudis.pavadinimas}</h4>

                <div class="competence-details">

                    <span class="competence-status">
                        ${igudis.busena}
                    </span>

                    <span class="competence-xp">
                        ${igudis.xp} XP
                    </span>

                </div>

                <label class="busenos-label">
                    Keisti būseną:
                </label>

                <select class="busenos-pasirinkimas"
                        aria-label="Keisti ${igudis.pavadinimas} būseną">

                    <option value="Planuojama">
                        Planuojama
                    </option>

                    <option value="Mokomasi">
                        Mokomasi
                    </option>

                    <option value="Atlikta">
                        Atlikta
                    </option>

                </select>

            `;

            let pasirinkimas = kortele.querySelector("select");

            pasirinkimas.value = igudis.busena;

            // Busenos keitimo ivykis

            pasirinkimas.addEventListener("change", function () {

                keistiBusena(i, pasirinkimas.value);

            });

            // Korteles priskyrimas kategorijai

            if (igudis.busena == "Planuojama") {

                document.getElementById("planuojama")
                    .appendChild(kortele);

            }

            else if (igudis.busena == "Mokomasi") {

                document.getElementById("mokomasi")
                    .appendChild(kortele);

            }

            else {

                document.getElementById("atlikta")
                    .appendChild(kortele);

            }

        }

    }

    // 3. Igudzio busenos keitimas

    function keistiBusena(indeksas, naujaBusena) {

        igudziai[indeksas].busena = naujaBusena;

        rodytiIgudzius();
        atnaujintiProgresoInformacija();
        atnaujintiStatistika();

        issaugotiDuomenis();

    }

    // 4. XP, lygio ir rango skaiciavimas

    function atnaujintiProgresoInformacija() {

        let xp = 0;

        for (let i = 0; i < igudziai.length; i++) {

            if (igudziai[i].busena == "Atlikta") {

                xp = xp + igudziai[i].xp;

            }

        }

        let lygis;
        let rangas;
        let progresas;
        let kitasLygis;

        if (xp < 50) {

            lygis = 1;
            rangas = "Pradedantysis";
            progresas = xp / 50 * 100;
            kitasLygis = 50;

        }

        else if (xp < 150) {

            lygis = 2;
            rangas = "Praktikantas";
            progresas = (xp - 50) / 100 * 100;
            kitasLygis = 150;

        }

        else if (xp < 300) {

            lygis = 3;
            rangas = "Specialistas";
            progresas = (xp - 150) / 150 * 100;
            kitasLygis = 300;

        }

        else {

            lygis = 4;
            rangas = "Profesionalas";
            progresas = 100;

        }

        // XP, lygio ir rango atvaizdavimas

        document.getElementById("bendrasXP")
            .textContent = xp + " XP";

        document.getElementById("lygis")
            .textContent = lygis;

        document.getElementById("rangas")
            .textContent = rangas;

        // Progreso juostos atnaujinimas

        document.getElementById("progresoProcentai")
            .textContent = Math.round(progresas) + "%";

        document.getElementById("progresoUzpildymas")
            .style.width = progresas + "%";

        document.getElementById("progresoJuosta")
            .setAttribute("aria-valuenow", Math.round(progresas));

        // Progreso aprasymas

        if (lygis == 4) {

            document.getElementById("progresoAprasymas")
                .textContent = "Pasiektas aukščiausias lygis!";

        }

        else {

            document.getElementById("progresoAprasymas")
                .textContent = "Iki kito lygio liko " +
                    (kitasLygis - xp) + " XP.";

        }

    }

    // 5. Statistikos skaiciavimas

    function atnaujintiStatistika() {

        let visi = igudziai.length;
        let atlikti = 0;

        for (let i = 0; i < igudziai.length; i++) {

            if (igudziai[i].busena == "Atlikta") {

                atlikti++;

            }

        }

        let procentai = atlikti / visi * 100;

        document.getElementById("visiIgudziai")
            .textContent = visi;

        document.getElementById("atliktiIgudziai")
            .textContent = atlikti;

        document.getElementById("atliktiProcentai")
            .textContent = procentai.toLocaleString("lt-LT") + "%";

    }

    // 6. Duomenu issaugojimas Local Storage

    function issaugotiDuomenis() {

        try {

            localStorage.setItem(
                "igudziai",
                JSON.stringify(igudziai)
            );

            console.log("Kompetencijų būsenos išsaugotos");

        } catch (klaida) {

            console.error("Nepavyko išsaugoti duomenų", klaida);

        }

    }

    // 7. Duomenu atkurimas is Local Storage

    function atkurtiDuomenis() {

        try {

            let duomenys = localStorage.getItem("igudziai");

            if (duomenys != null) {

                let issaugoti = JSON.parse(duomenys);

                if (Array.isArray(issaugoti)) {

                    for (let i = 0; i < igudziai.length; i++) {

                        let senas = issaugoti.find(function (igudis) {

                            return igudis.pavadinimas ==
                                igudziai[i].pavadinimas;

                        });

                        if (senas && (
                            senas.busena == "Planuojama" ||
                            senas.busena == "Mokomasi" ||
                            senas.busena == "Atlikta"
                        )) {

                            igudziai[i].busena = senas.busena;

                        }

                    }

                }

            }

        } catch (klaida) {

            console.error("Nepavyko atkurti duomenų", klaida);

        }

    }

    // 8. Pradinis modulio paleidimas

    atkurtiDuomenis();
    rodytiIgudzius();
    atnaujintiProgresoInformacija();
    atnaujintiStatistika();

    console.log("12 LD JavaScript įkeltas");

}
