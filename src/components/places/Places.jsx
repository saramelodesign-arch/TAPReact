import './Places.css'

export default function Places({ title, places = null, fallbackText, onSelectPlace }) {

  // código que consulta backend

  //houve uma alteração de estado: recebemos dados e vamos mudar o DOM com esses dados

  return (
    <section className="places-category">
      <h2>{title}</h2>
      {(!places || places.length === 0) && <p className="fallback-text">{fallbackText}</p>}
      {places && places.length > 0 && (
        <ul className="places">
          {places.map((place) => (
            <li key={place.id} className="place-item">
              <button onClick={() => onSelectPlace(place)}>
                <img src={`http://localhost:3000/${place.image.src}`} alt={place.image.alt} />
                <h3>{place.title}</h3>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
