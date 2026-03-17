import { useEffect, useState } from "react";
import "./Places.css";
import PlaceCard from "./Places";
import { Place } from "../../interfaces/Places";

const PlacesContainer: React.FC = () => {
  const [places, setPlaces] = useState<Place[]>([]);

  useEffect(() => {
    fetch("http://localhost:5001/places")
      .then((res) => res.json())
      .then((data: Place[]) => setPlaces(data));
  }, []);

  return (
    <section className="places-container">
      <div className="places-grid">
        {places.map((place) => (
          <PlaceCard key={place.id} place={place} />
        ))}
      </div>
    </section>
  );
};

export default PlacesContainer;
