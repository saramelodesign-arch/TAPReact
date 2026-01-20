import { useState, useEffect } from 'react';
import Places from '../components/places/Places';
import globeImg from '../assets/globe.png';
import { updateUserPlaces } from '../https';

export default function PlacesIndex() {
  const [availablePlaces, setAvailablePlaces] = useState([]);
  const [userPlaces, setUserPlaces] = useState([]);

  // Buscar lugares disponíveis
  useEffect(() => {
    fetch('http://localhost:3000/places')
      .then((response) => response.json())
      .then((resData) => {
        setAvailablePlaces(resData.places);
      });
  }, []);

  // Buscar lugares do utilizador
  useEffect(() => {
    fetch('http://localhost:3000/user-places')
      .then((response) => response.json())
      .then((resData) => {
        setUserPlaces(resData.places);
      });
  }, []);

  // Adicionar lugar aos favoritos do utilizador
  function handleSelectPlace(selectedPlace) {
    setUserPlaces((prevPlaces) => {
      if (prevPlaces.some((place) => place.id === selectedPlace.id)) {
        return prevPlaces;
      }

      const updatedPlaces = [selectedPlace, ...prevPlaces];
      updateUserPlaces(updatedPlaces);
      return updatedPlaces;
    });
  }

  // Remover lugar dos favoritos
  function handleRemovePlace(selectedPlace) {
    setUserPlaces((prevPlaces) => {
      const updatedPlaces = prevPlaces.filter(
        (place) => place.id !== selectedPlace.id
      );

      updateUserPlaces(updatedPlaces);
      return updatedPlaces;
    });
  }

  return (
    <div className="shopping-page">
      <div className="shopping-wrapper places-wrapper">
        {/* Cabeçalho */}
        <div className="places-header">
          <img src={globeImg} alt="Stylized globe" />
          <h1>PlacePicker</h1>
          <p>
            Create your personal collection of places you would like to visit or
            have visited.
          </p>
        </div>

        {/* Conteúdo */}
        <div className="places-content">
          <Places
            title="User Places"
            fallbackText="Please select places from below"
            places={userPlaces}
            onSelectPlace={handleRemovePlace}
          />

          <Places
            title="Available Places"
            fallbackText="No places available"
            places={availablePlaces}
            onSelectPlace={handleSelectPlace}
          />
        </div>
      </div>
    </div>
  );
}
