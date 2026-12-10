import { useState } from 'react';

function Naglowek({ czyTrybCiemny, naZmianeMotywu }) {
  const [czyMenuOtwarte, setCzyMenuOtwarte] = useState(false);

  const zamknijMenu = () => {
    setCzyMenuOtwarte(false);
  };

  return (
    <header className="naglowek-strony">
      <div className="kontener zawartosc-naglowka">
        <a href="#start" className="logo" onClick={zamknijMenu}>
          Tech<span>Ratunek</span> Lubartów
        </a>

        <button
          type="button"
          className="przycisk-menu"
          aria-label="Otwórz menu"
          aria-expanded={czyMenuOtwarte}
          aria-controls="nawigacja-glowna"
          onClick={() => setCzyMenuOtwarte(!czyMenuOtwarte)}
        >
          ☰ Menu
        </button>

        <nav
          id="nawigacja-glowna"
          className={`nawigacja-glowna ${czyMenuOtwarte ? 'aktywne' : ''}`}
        >
          <ul>
            <li><a href="#start" onClick={zamknijMenu}>Start</a></li>
            <li><a href="#uslugi" onClick={zamknijMenu}>Usługi</a></li>
            <li><a href="#dlaczego-my" onClick={zamknijMenu}>O nas</a></li>
            <li><a href="#cennik" onClick={zamknijMenu}>Cennik</a></li>
            <li><a href="#faq" onClick={zamknijMenu}>FAQ</a></li>
            <li><a href="#kontakt" onClick={zamknijMenu}>Zgłoś naprawę</a></li>
          </ul>
        </nav>

        <button
          type="button"
          className="przycisk-trybu"
          aria-label="Zmień motyw kolorystyczny"
          onClick={naZmianeMotywu}
        >
          {czyTrybCiemny ? '☀️ Tryb jasny' : '🌙 Tryb ciemny'}
        </button>
      </div>
    </header>
  );
}

export default Naglowek;