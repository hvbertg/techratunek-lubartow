import { useState } from 'react';

function Faq({ pytania }) {
  const [otwarteId, setOtwarteId] = useState(null);

  const przelaczPytanie = (id) => {
    setOtwarteId(otwarteId === id ? null : id);
  };

  return (
    <section id="faq" className="sekcja sekcja-jasna">
      <div className="kontener">
        <h2>Najczęściej zadawane pytania (FAQ)</h2>
        <p className="podtytul-sekcji">
          Kliknij wybrane pytanie, aby rozwinąć odpowiedź.
        </p>

        <div className="lista-faq">
          {pytania.map((element) => {
            const czyOtwarte = otwarteId === element.id;
            return (
              <div key={element.id} className="element-faq">
                <button
                  type="button"
                  className="przycisk-faq"
                  aria-expanded={czyOtwarte}
                  onClick={() => przelaczPytanie(element.id)}
                >
                  <span>{element.pytanie}</span>
                  <span className="znak-faq">{czyOtwarte ? '−' : '+'}</span>
                </button>
                {czyOtwarte && (
                  <p className="odpowiedz-faq">{element.odpowiedz}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Faq;