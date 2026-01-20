import { useEffect, useState } from 'react';


export default function StarWarsPeople() {
  const [people, setPeople] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch('https://swapi.dev/api/people')
      .then((response) => response.json())
      .then((resData) => {
        setPeople(resData.results);
        setIsLoading(false);
      })
      .catch(() => {
        setIsLoading(false);
      });
  }, []);

  return (
    <div className="shopping-page">
      <div className="shopping-wrapper">
        <h3>Aqui estão as personagens do StarWars:</h3>

        {isLoading && <p>A carregar personagens...</p>}

        {!isLoading && people.length === 0 && (
          <p className="fallback-text">
            Ups, não temos personagens disponíveis
          </p>
        )}

        {!isLoading && people.length > 0 && (
          <ul className="starwars-list">
            {people.map((item) => (
              <li key={item.name}>
                <strong>{item.name}</strong> — {item.birth_year}, {item.gender}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
