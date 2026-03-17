import { useRestaurant } from "../context/RestaurantContext";
import { Link } from "react-router-dom";

const Cusines = () => {
  const { restaurant } = useRestaurant();

  const types = [...new Set(restaurant.map((r) => r.restauranttype))];

  return (
    <div>
      <h2>Cuisines</h2>
      <div className="cuisine-list">
        {types.map((type) => (
          <Link key={type} to={`/cuisines/${type}`}>
            <button className="cuisine-buttons">{type}</button>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Cusines;
