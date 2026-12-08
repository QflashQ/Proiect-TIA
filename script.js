function schimbaSchema() {
    var propusa = document.getElementById("schema-propusa");
    var actuala = document.getElementById("schema-actuala");

    if (propusa.classList.contains("ascuns")) {
        propusa.classList.remove("ascuns");
        actuala.classList.add("ascuns");
    } else {
        propusa.classList.add("ascuns");
        actuala.classList.remove("ascuns");
    }
}

function verificaStoc() {
    var stoc = Number(document.getElementById("stoc").value);
    var cererePeZi = Number(document.getElementById("cerere").value);
    var rezerva = Number(document.getElementById("rezerva").value);

    var prag = (cererePeZi * 3) + rezerva;
    var mesaj = document.getElementById("mesaj-stoc");

    if (stoc < prag) {
        var lipsa = prag - stoc;
        mesaj.innerHTML = "Prag necesar: " + prag + " bucăți. Stocul actual este " + stoc + " bucăți → <strong style='color:red;'>Alertă: lipsesc " + lipsa + " bucăți!</strong>";
    } else {
        mesaj.innerHTML = "Prag necesar: " + prag + " bucăți. Stocul actual este " + stoc + " bucăți → <strong style='color:green;'>Stoc suficient!</strong>";
    }
}