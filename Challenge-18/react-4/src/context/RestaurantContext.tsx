import React, { createContext, useContext, useEffect, useState } from "react";
import { type Restaurant } from "../types/types";

interface RestaurantContextType {
  restaurant: Restaurant[];
  loading: boolean;
  setRestaurant: React.Dispatch<React.SetStateAction<Restaurant[]>>;
}

const RestaurantContext = createContext<RestaurantContextType | undefined>(
  undefined,
);

export const RestaurantProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [restaurant, setRestaurant] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5001/restaurants")
      .then((res) => res.json())
      .then((data) => {
        console.log("fetched data:", data);
        setRestaurant(data);
        setLoading(false);
      });
  }, []);

  return (
    <RestaurantContext.Provider value={{ restaurant, loading, setRestaurant }}>
      {children}
    </RestaurantContext.Provider>
  );
};

export const useRestaurant = () => {
  const context = useContext(RestaurantContext);
  if (!context) {
    throw new Error("useRestaurants must be used inside RestaurantsProvider");
  }
  return context;
};
