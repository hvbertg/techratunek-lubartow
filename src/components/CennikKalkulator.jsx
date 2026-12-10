function CennikKalkulator({
  pozycje,
  wybraneUslugi,
  naPrzelaczenieUslugi,
  naWyczyszczenie,
}) {
  const uslugiPlatne = pozycje.filter((pozycja) => pozycja.cena > 0);

  const kosztCalkowity = uslugiPlatne
    .filter((pozycja) => wybraneUslugi.includes(pozycja.id))
    .reduce((suma, pozycja) => suma + pozycja.cena, 0);

  return (
    <section id="cennik" className="sekcja">
      <div className="kontener">
        <h2>Orientacyjny cennik usług</h2>
        <p className="podtytul-sekcji">
          Wszystkie ceny obejmują części oraz wykonanie usługi. Ostateczny koszt zależy od konkretnego modelu telefonu.
        </p>

        <div className="lista-cen">
          {pozycje.map((pozycja) => (
            <div key={pozycja.id} className="pozycja-cennika">
              <span>{pozycja.nazwa}</span>
              <strong>{pozycja.cenaTekst}</strong>
            </div>
          ))}
        </div>

        <div className="kalkulator-box">
          <h3>Szybki kalkulator szacunkowego kosztu</h3>
          <p className="kalkulator-opis">
            Zaznacz potrzebne usługi, aby policzyć wstępny koszt (wybór zostanie automatycznie przeniesiony do formularza zgłoszenia):
          </p>

          <div className="lista-opcji-kalkulatora">
            {uslugiPlatne.map((pozycja) => {
              const czyZaznaczona = wybraneUslugi.includes(pozycja.id);
              return (
                <label
                  key={pozycja.id}
                  className={`opcja-kalkulatora ${czyZaznaczona ? 'zaznaczona' : ''}`}
                >
                  <span className="opcja-lewa">
                    <input
                      type="checkbox"
                      checked={czyZaznaczona}
                      onChange={() => naPrzelaczenieUslugi(pozycja.id)}
                    />
                    <span>{pozycja.nazwa}</span>
                  </span>
                  <strong>+{pozycja.cena} zł</strong>
                </label>
              );
            })}
          </div>

          <div className="podsumowanie-kalkulatora">
            <p className="suma-kalkulatora">
              Szacowany koszt: <span>od {kosztCalkowity} zł</span>
            </p>
            <button
              type="button"
              className="przycisk-drugi"
              onClick={naWyczyszczenie}
            >
              Wyczyść wybór
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CennikKalkulator;