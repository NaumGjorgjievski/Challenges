import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ArtistsList from "./components/ArtistsList";
import ArtistPage from "./pages/ArtistPage";
import AlbumPage from "./pages/AlbumPage";

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Navbar />

        <Routes>
          <Route path="/" element={<ArtistsList />} />
          <Route path="/artist/:artistId" element={<ArtistPage />} />
          <Route
            path="/artist/:artistId/album/:albumId"
            element={<AlbumPage />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
