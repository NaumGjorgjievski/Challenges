import { useFavoritesStore } from "../store/useFavoritesStore";
import { useRestaurant } from "../context/RestaurantContext";
import RestaurantCard from "../components/RestaurantCard";

const Favorites = () => {
  const { favorites } = useFavoritesStore();
  const { restaurant } = useRestaurant();

  const favoriteRestaurants = restaurant.filter((r) =>
    favorites.includes(r.id),
  );

  return (
    <div>
      <h2>Your Favorites</h2>
      <div className="favorites-grid">
        {favoriteRestaurants.length > 0 ? (
          favoriteRestaurants.map((r) => (
            <RestaurantCard key={r.id} restaurant={r} />
          ))
        ) : (
          <p>No favorites yet</p>
        )}
      </div>
    </div>
  );
};

export default Favorites;
