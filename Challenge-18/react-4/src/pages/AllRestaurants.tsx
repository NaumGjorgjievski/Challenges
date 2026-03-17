import { useRestaurant } from "../context/RestaurantContext";
import RestaurantCard from "../components/RestaurantCard";

const AllRestaurants = () => {
  const { restaurant, loading } = useRestaurant();

  if (loading) return <p>Loading...</p>;
  return (
    <div className="all-restaurants">
      <div>
        <h2>All Restaurants</h2>
      </div>
      <div className="all-restaurants-cards">
        {restaurant.map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} />
        ))}
      </div>
    </div>
  );
};

export default AllRestaurants;
