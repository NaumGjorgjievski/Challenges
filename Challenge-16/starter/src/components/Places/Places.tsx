import { Place } from "../../interfaces/Places";

interface PlaceProps {
  place: Place;
}

const PlaceCard: React.FC<PlaceProps> = ({ place }) => {
  return (
    <div className="place-card">
      <img src={place.img} alt={place.place} />

      <div className="place-overlay">
        <h3>{place.place}</h3>
        <p>{place.desc}</p>
      </div>
    </div>
  );
};

export default PlaceCard;
