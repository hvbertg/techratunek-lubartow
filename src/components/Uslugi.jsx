function Uslugi({ uslugi }) {
  return (
    <section id="uslugi" className="sekcja">
      <div className="kontener">
        <h2>Nasze główne usługi serwisowe</h2>
        <p className="podtytul-sekcji">
          Naprawiamy telefony najpopularniejszych marek z użyciem sprawdzonych części.
        </p>

        <div className="siatka-kart">
          {uslugi.map((usluga) => (
            <article key={usluga.id} className="karta">
              <h3>{usluga.tytul}</h3>
              <p>{usluga.opis}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Uslugi;