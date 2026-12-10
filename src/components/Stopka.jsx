function Stopka({ adres, telefon, email, rok }) {
  return (
    <footer className="stopka-strony">
      <div className="kontener zawartosc-stopki">
        <div>
          <h3>TechRatunek Lubartów</h3>
          <p>{adres}</p>
          <p>Tel: {telefon} | E-mail: {email}</p>
        </div>
        <div>
          <h3>Godziny otwarcia</h3>
          <p>Poniedziałek - Piątek: 9:00 - 17:00</p>
          <p>Sobota: 9:00 - 13:00</p>
        </div>
        <div>
          <h3>Lokalizacja</h3>
          <p>Sprawdź jak do nas dojechać:</p>
          <a
            href="https://www.google.com/maps/place/Lubart%C3%B3w"
            target="_blank"
            rel="noopener noreferrer"
            className="link-stopki"
          >
            Otwórz w Google Maps ↗
          </a>
        </div>
      </div>
      <div className="dol-stopki">
        <p>&copy; {rok} TechRatunek Lubartów. Projekt edukacyjny.</p>
      </div>
    </footer>
  );
}

export default Stopka;