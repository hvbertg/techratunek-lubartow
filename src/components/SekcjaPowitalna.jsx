function SekcjaPowitalna({ tytul, opis, sciezkaZdjecia }) {
  return (
    <section id="start" className="sekcja-powitalna">
      <div className="kontener zawartosc-powitalna">
        <div className="tekst-powitalny">
          <h1>{tytul}</h1>
          <p>{opis}</p>
          <a href="#kontakt" className="przycisk-glowny">
            Wyceń naprawę online
          </a>
        </div>
        <div className="obraz-powitalny">
          <img src={sciezkaZdjecia} alt="Naprawa telefonu w serwisie TechRatunek" />
        </div>
      </div>
    </section>
  );
}

export default SekcjaPowitalna;