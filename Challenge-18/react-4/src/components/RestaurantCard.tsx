import { Link } from "react-router-dom";
import { type Restaurant } from "../types/types";
import { useFavoritesStore } from "../store/useFavoritesStore";
import type React from "react";

interface Props {
  restaurant: Restaurant;
}

const RestaurantCard = ({ restaurant }: Props) => {
  const addFavorite = useFavoritesStore((state) => state.addFavorite);
  const removeFavorite = useFavoritesStore((state) => state.removeFavorite);

  const favorite = useFavoritesStore((state) =>
    state.favorites.includes(restaurant.id),
  );

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    favorite ? removeFavorite(restaurant.id) : addFavorite(restaurant.id);
  };

  return (
    <div className="restaurant-cards">
      <Link to={`/restaurant/${restaurant.id}`} className="restaurant-card">
        <div className="image-wrapper">
          <img src={restaurant.image} alt={restaurant.businessname} />
          <div className="card-info">
            <h3>{restaurant.businessname}</h3>

            <p className="red">{restaurant.restauranttype}</p>

            <p>Rating - {restaurant.reviews}</p>
            <p className="review-count">
              Based on {restaurant.reviewsList?.length || 0} reviews
            </p>
          </div>
          <button className="fav-button" onClick={toggleFavorite}>
            <i
              className={
                favorite
                  ? "fa-solid fa-heart fa-2x"
                  : "fa-regular fa-heart fa-2x"
              }
            ></i>
          </button>
        </div>
      </Link>
    </div>
  );
};
export default RestaurantCard;
