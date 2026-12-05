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

    $(".do-koszyka").on("click", function () {
    let karta = $(this).closest(".card");
    dodajDoKoszyka(karta.data("nazwa"), (karta.data("cena")));
    console.log(koszyk);
});
});