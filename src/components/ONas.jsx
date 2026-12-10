function ONas({ zalety, sciezkaZdjecia }) {
  return (
    <section id="dlaczego-my" className="sekcja sekcja-jasna">
      <div className="kontener zawartosc-o-nas">
        <div className="obraz-o-nas">
          <img src={sciezkaZdjecia} alt="Telefon w ręku podczas diagnostyki" />
        </div>
        <div className="tekst-o-nas">
          <h2>Dlaczego mieszkańcy Lubartowa wybierają nasz serwis?</h2>
          <ul className="lista-zalet">
            {zalety.map((zaleta) => (
              <li key={zaleta.id}>
                <strong>{zaleta.tytul}:</strong> {zaleta.opis}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default ONas;