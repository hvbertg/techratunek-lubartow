import { useState } from 'react';
import Naglowek from './components/Naglowek';
import SekcjaPowitalna from './components/SekcjaPowitalna';
import Stopka from './components/Stopka';

function App() {
  const [czyTrybCiemny, setCzyTrybCiemny] = useState(false);

  const przelaczMotyw = () => {
    const nowyTryb = !czyTrybCiemny;
    setCzyTrybCiemny(nowyTryb);
    document.body.classList.toggle('tryb-ciemny', nowyTryb);
  };

  return (
    <>
      <Naglowek
        czyTrybCiemny={czyTrybCiemny}
        naZmianeMotywu={przelaczMotyw}
      />

      <main>
        <SekcjaPowitalna
          tytul="Szybka i skuteczna naprawa smartfonów w Lubartowie"
          opis="Zbita szybka, zużyta bateria czy zalany telefon? W TechRatunek przywracamy sprzęt do życia najczęściej w mniej niż 24 godziny z zachowaniem pełnej gwarancji."
          sciezkaZdjecia={`${import.meta.env.BASE_URL}zdjecia/zdjecie1.jpg`}
        />
      </main>

      <Stopka
        adres="ul. Lubelska 42, 21-100 Lubartów"
        telefon="+48 12 34 56 78"
        email="kontakt@techratunek-lubartow.pl"
        rok={2026}
      />
    </>
  );
}

export default App;