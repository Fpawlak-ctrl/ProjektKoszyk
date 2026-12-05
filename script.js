$(function () {
    let koszyk = [];

    function dodajDoKoszyka(nazwa, cena) {
        let znaleziono = false;
        $.each(koszyk, function (i, p) {
            if (p.nazwa === nazwa) {
                p.ilosc++;
                znaleziono = true;
            }
        });
        if (!znaleziono) {
            koszyk.push({ nazwa: nazwa, cena: cena, ilosc: 1 });
        }
    }

    function pokazKoszyk() {
        $("#pozycje").empty();
        $.each(koszyk, function (i, p) {
            $("#pozycje").append(
                '<div class="pozycja mb-2" data-index="' + i + '">' +
                p.nazwa + " " +
                '<button class="btn btn-sm btn-secondary minus">−</button> ' + p.ilosc +
                ' <button class="btn btn-sm btn-secondary plus">+</button> | ' +
                (p.cena * p.ilosc).toFixed(2) + ' zł ' +
                '<button class="btn btn-sm btn-danger usun">Usuń</button></div>'
            );
        });
    }

    $(".do-koszyka").on("click", function () {
        dodajDoKoszyka($(this).data("nazwa"), $(this).data("cena"));
        pokazKoszyk();
    });

        $("#pozycje").on("click", ".plus", function () {
        let i = $(this).parent().data("index");
        koszyk[i].ilosc++;
        pokazKoszyk();
    });

    $("#pozycje").on("click", ".minus", function () {
        let i = $(this).parent().data("index");
        koszyk[i].ilosc--;
        if (koszyk[i].ilosc === 0) {
            koszyk.splice(i, 1);
        }
        pokazKoszyk();
    });

    $("#pozycje").on("click", ".usun", function () {
        let i = $(this).parent().data("index");
        koszyk.splice(i, 1);
        pokazKoszyk();
    });

});