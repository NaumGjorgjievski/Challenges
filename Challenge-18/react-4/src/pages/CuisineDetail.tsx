import { useParams } from "react-router-dom";
import { useRestaurant } from "../context/RestaurantContext";
import RestaurantCard from "../components/RestaurantCard";

const CuisineDetail = () => {
  const { type } = useParams();
  const { restaurant, loading } = useRestaurant();

  if (loading) return <p>Loading...</p>;

  const filteredRestaurants = restaurant.filter(
    (r) => r.restauranttype === type,
  );
  console.log("Param:", type);
  console.log("All restaurants:", restaurant);
  return (
    <div>
      <h2>{type}</h2>

      {filteredRestaurants.length > 0 ? (
        <div className="restaurant-grid">
          {filteredRestaurants.map((r) => (
            <RestaurantCard key={r.id} restaurant={r} />
          ))}
        </div>
      ) : (
        <p>No restaurants found</p>
      )}
    </div>
  );
};

export default CuisineDetail;
