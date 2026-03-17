import { useRestaurant } from "../context/RestaurantContext";
import RestaurantCard from "./RestaurantCard";

const PopularRestaurant = () => {
  const { restaurant, loading } = useRestaurant();

  if (loading) return <p>Loading...</p>;

  const sortedRestaurants = [...restaurant]

    .sort((a, b) => {
      return (b.reviewsList?.length || 0) - (a.reviewsList?.length || 0);
    })
    .slice(0, 10);

  return (
    <div>
      <h2>Most Popular Restaurant</h2>

      <div className="popular-restaurants">
        {sortedRestaurants.map((r) => (
          <RestaurantCard key={r.id} restaurant={r} />
        ))}
      </div>
    </div>
  );
};

export default PopularRestaurant;
