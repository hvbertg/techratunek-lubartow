import { useState } from 'react';
import Naglowek from './components/Naglowek';
import SekcjaPowitalna from './components/SekcjaPowitalna';
import Uslugi from './components/Uslugi';
import ONas from './components/ONas';
import CennikKalkulator from './components/CennikKalkulator';
import Faq from './components/Faq';
import FormularzNaprawy from './components/FormularzNaprawy';
import Stopka from './components/Stopka';
import {
  listaUslug,
  listaZalet,
  pozycjeCennika,
  pytaniaFaq,
  modeleTelefonow,
} from './dane';

function App() {
  const [czyTrybCiemny, setCzyTrybCiemny] = useState(false);
  const [wybraneUslugi, setWybraneUslugi] = useState([]);

  const przelaczMotyw = () => {
    const nowyTryb = !czyTrybCiemny;
    setCzyTrybCiemny(nowyTryb);
    document.body.classList.toggle('tryb-ciemny', nowyTryb);
  };

  const przelaczUsluge = (id) => {
    if (wybraneUslugi.includes(id)) {
      setWybraneUslugi(wybraneUslugi.filter((element) => element !== id));
    } else {
      setWybraneUslugi([...wybraneUslugi, id]);
    }
  };

  const wyczyscUslugi = () => {
    setWybraneUslugi([]);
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
          opis={
            <>
              Zbita szybka, zużyta bateria czy zalany telefon?
              <br />
              W&nbsp;TechRatunek przywracamy sprzęt do życia najczęściej w mniej niż 24 godziny z zachowaniem pełnej gwarancji.
            </>
          }
          sciezkaZdjecia={`${import.meta.env.BASE_URL}zdjecia/zdjecie1.jpg`}
        />
        <Uslugi uslugi={listaUslug} />
        <ONas
          zalety={listaZalet}
          sciezkaZdjecia={`${import.meta.env.BASE_URL}zdjecia/zdjecie2.avif`}
        />
        <CennikKalkulator
          pozycje={pozycjeCennika}
          wybraneUslugi={wybraneUslugi}
          naPrzelaczenieUslugi={przelaczUsluge}
          naWyczyszczenie={wyczyscUslugi}
        />
        <Faq pytania={pytaniaFaq} />
        <FormularzNaprawy
          modeleTelefonow={modeleTelefonow}
          pozycjeCennika={pozycjeCennika}
          wybraneUslugi={wybraneUslugi}
          naPrzelaczenieUslugi={przelaczUsluge}
          naWyczyszczenie={wyczyscUslugi}
        />
      </main>

      <Stopka
        adres="ul. Lubelska 42, 21-100 Lubartów"
        telefon="+48 81 123 45 67"
        email="kontakt@techratunek-lubartow.pl"
        rok={2026}
      />
    </>
  );
}

export default App;