import SurpriseRestaurant from "../components/SurpriseRestaurant";
import PopularRestaurant from "../components/PopularRestaurants";
import Cuisines from "../components/Cuisines";
import AllRestaurants from "./AllRestaurants";

const HomePage = () => {
  return (
    <div className="home-page">
      <SurpriseRestaurant />
      <PopularRestaurant />
      <Cuisines />
      <AllRestaurants />
    </div>
  );
};

export default HomePage;
