import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Welcome from "./pages/Welcome";
import Navbar from "./components/Navbar";
import AddNewWorkout from "./components/AddNewWorkout";
import AllWorkouts from "./components/AllWorkouts";

function App() {
  const { user } = useAuth();

  return (
    <>
      {user && <Navbar />}
      <Routes>
        <Route
          path="/"
          element={user ? <Navigate to="/workouts" /> : <Welcome />}
        />
        <Route
          path="/workouts"
          element={user ? <AllWorkouts /> : <Navigate to="/" />}
        />
        <Route
          path="/add"
          element={user ? <AddNewWorkout /> : <Navigate to="/" />}
        />
      </Routes>
    </>
  );
}

export default App;
