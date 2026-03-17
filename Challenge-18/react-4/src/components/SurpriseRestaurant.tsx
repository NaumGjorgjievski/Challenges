import { useRestaurant } from "../context/RestaurantContext";
import { useNavigate } from "react-router-dom";

const SurpriseRestaurant = () => {
  const { restaurant } = useRestaurant();
  const navigate = useNavigate();

  const handleClick = () => {
    if (restaurant.length === 0) return;

    const randomIndex = Math.floor(Math.random() * restaurant.length);
    const randomRestaurant = restaurant[randomIndex];

    navigate(`/restaurant/${randomRestaurant.id}`);
  };

  return (
    <div className="surprise">
      <h2>Don't know what to eat?</h2>
      <button onClick={handleClick} className="surprise-button">
        <span className="button-text">Surprise me!</span>
      </button>
    </div>
  );
};

export default SurpriseRestaurant;
