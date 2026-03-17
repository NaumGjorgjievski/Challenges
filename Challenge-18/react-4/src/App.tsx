import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import RestaurantDetaisl from "./pages/RestaurantDetail";
import PopularRestaurants from "./components/PopularRestaurants";
import Favorites from "./pages/Favorites";
import CuisineDetail from "./pages/CuisineDetail";
import HomePage from "./pages/HomePage";

function App() {
  return (
    <div className="app-div">
      <>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/restaurant/:id" element={<RestaurantDetaisl />} />
          <Route path="/popular" element={<PopularRestaurants />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/cuisines/:type" element={<CuisineDetail />} />
        </Routes>

        <Footer />
      </>
    </div>
  );
}

export default App;
