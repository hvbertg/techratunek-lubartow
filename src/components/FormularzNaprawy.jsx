import { useState } from 'react';

function FormularzNaprawy({
  modeleTelefonow,
  pozycjeCennika,
  wybraneUslugi,
  naPrzelaczenieUslugi,
  naWyczyszczenie,
}) {
  const [marka, setMarka] = useState('');
  const [model, setModel] = useState('');
  const [imie, setImie] = useState('');
  const [telefon, setTelefon] = useState('');
  const [opis, setOpis] = useState('');
  const [komunikat, setKomunikat] = useState({ tekst: '', typ: '' });

  const dostepneModele = marka ? modeleTelefonow[marka] || [] : [];
  const uslugiDoWyboru = pozycjeCennika.filter((pozycja) => pozycja.cena > 0);

  const zaznaczonePozycje = uslugiDoWyboru.filter((pozycja) =>
    wybraneUslugi.includes(pozycja.id)
  );
  const szacowanyKoszt = zaznaczonePozycje.reduce(
    (suma, pozycja) => suma + pozycja.cena,
    0
  );

  const obsluzZmianeMarki = (zdarzenie) => {
    setMarka(zdarzenie.target.value);
    setModel('');
  };

  const obsluzWyslanie = (zdarzenie) => {
    zdarzenie.preventDefault();

    const wyczyszczoneImie = imie.trim();
    const wyczyszczonyTelefon = telefon.trim();
    const wyczyszczonyOpis = opis.trim();

    const wzorImienia = /^[a-zA-ZąćęłńóśźżĄĆĘŁŃÓŚŹŻ\s-]{2,}$/;
    const wzorTelefonu = /^[0-9]{9}$/;

    if (!marka || !model) {
      setKomunikat({
        tekst: 'Proszę wybrać markę oraz konkretny model telefonu z listy.',
        typ: 'blad',
      });
      return;
    }

    if (zaznaczonePozycje.length === 0 && wyczyszczonyOpis.length < 10) {
      setKomunikat({
        tekst: 'Wybierz przynajmniej jedną usługę z listy lub opisz usterkę (minimum 10 znaków).',
        typ: 'blad',
      });
      return;
    }

    if (!wzorImienia.test(wyczyszczoneImie)) {
      setKomunikat({
        tekst: 'Proszę wpisać poprawne imię (minimum 2 litery, bez cyfr).',
        typ: 'blad',
      });
      return;
    }

    if (!wzorTelefonu.test(wyczyszczonyTelefon)) {
      setKomunikat({
        tekst: 'Proszę podać poprawny, 9-cyfrowy numer telefonu (bez spacji).',
        typ: 'blad',
      });
      return;
    }

    const nazwyUslug = zaznaczonePozycje.map((p) => p.nazwa).join(', ');
    const fragmentUslug =
      zaznaczonePozycje.length > 0
        ? ` (${nazwyUslug} – szacunkowo od ${szacowanyKoszt} zł)`
        : '';

    setKomunikat({
      tekst: `Dziękujemy, ${wyczyszczoneImie}! Zgłoszenie dla modelu ${model}${fragmentUslug} zostało przyjęte. Oddzwonimy pod numer ${wyczyszczonyTelefon}.`,
      typ: 'sukces',
    });

    setMarka('');
    setModel('');
    setImie('');
    setTelefon('');
    setOpis('');
    naWyczyszczenie();
  };

  return (
    <section id="kontakt" className="sekcja">
      <div className="kontener">
        <h2>Zgłoś usterkę i zamów wycenę</h2>
        <p className="podtytul-sekcji">
          Wybierz telefon oraz zakres naprawy, a oddzwonimy z dokładną wyceną.
        </p>

        <form className="formularz-naprawy" onSubmit={obsluzWyslanie} noValidate>
          <div className="wiersz-formularza">
            <div className="pole-formularza">
              <label htmlFor="wybor-marki">Marka telefonu:</label>
              <select
                id="wybor-marki"
                name="marka"
                value={marka}
                onChange={obsluzZmianeMarki}
                required
              >
                <option value="">-- Wybierz markę --</option>
                <option value="apple">Apple (iPhone)</option>
                <option value="samsung">Samsung</option>
                <option value="xiaomi">Xiaomi / Redmi / POCO</option>
                <option value="huawei">Huawei</option>
              </select>
            </div>

            <div className="pole-formularza">
              <label htmlFor="wybor-modelu">Model telefonu:</label>
              <select
                id="wybor-modelu"
                name="model"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                disabled={!marka}
                required
              >
                <option value="">
                  {marka ? '-- Wybierz model telefonu --' : '-- Najpierw wybierz markę --'}
                </option>
                {dostepneModele.map((nazwaModelu) => (
                  <option key={nazwaModelu} value={nazwaModelu}>
                    {nazwaModelu}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="pole-formularza">
            <label>Zakres naprawy:</label>
            <div className="siatka-uslug-formularz">
              {uslugiDoWyboru.map((pozycja) => {
                const czyZaznaczona = wybraneUslugi.includes(pozycja.id);
                return (
                  <label
                    key={pozycja.id}
                    className={`opcja-uslugi-formularz ${czyZaznaczona ? 'zaznaczona' : ''}`}
                  >
                    <input
                      type="checkbox"
                      checked={czyZaznaczona}
                      onChange={() => naPrzelaczenieUslugi(pozycja.id)}
                    />
                    <span>{pozycja.nazwa}</span>
                  </label>
                );
              })}
            </div>
            {zaznaczonePozycje.length > 0 && (
              <p className="podsumowanie-uslug-formularz">
                Wybrano usług: {zaznaczonePozycje.length} | Orientacyjny koszt:{' '}
                <strong>od {szacowanyKoszt} zł</strong>
              </p>
            )}
          </div>

          <div className="wiersz-formularza">
            <div className="pole-formularza">
              <label htmlFor="imie-klienta">Twoje imię:</label>
              <input
                type="text"
                id="imie-klienta"
                name="imie"
                placeholder="np. Jan"
                value={imie}
                onChange={(e) => setImie(e.target.value)}
                required
              />
            </div>

            <div className="pole-formularza">
              <label htmlFor="telefon-klienta">Numer telefonu (9 cyfr):</label>
              <input
                type="tel"
                id="telefon-klienta"
                name="telefon"
                placeholder="np. 500600700"
                value={telefon}
                onChange={(e) => setTelefon(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="pole-formularza">
            <label htmlFor="opis-usterki">
              Dodatkowy opis usterki{' '}
              {zaznaczonePozycje.length > 0 ? '(opcjonalnie)' : '(wymagany, jeśli nie wybrano usługi)'}:
            </label>
            <textarea
              id="opis-usterki"
              name="usterka"
              rows="4"
              placeholder="Opisz krótko, co dzieje się z telefonem..."
              value={opis}
              onChange={(e) => setOpis(e.target.value)}
            />
          </div>

          {komunikat.tekst && (
            <div
              className={`komunikat-formularza ${komunikat.typ}`}
              aria-live="polite"
            >
              {komunikat.tekst}
            </div>
          )}

          <button type="submit" className="przycisk-glowny">
            Wyślij zgłoszenie do serwisu
          </button>
        </form>
      </div>
    </section>
  );
}

export default FormularzNaprawy;