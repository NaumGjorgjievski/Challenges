import artists from "../data/db";
import ArtistItem from "./ArtistItem";

const ArtistsList = () => {
  return (
    <div className="artists-list">
      <h2>Browse the artists</h2>
      {artists.map((artist) => (
        <ArtistItem key={artist.id} artist={artist} />
      ))}
    </div>
  );
};

export default ArtistsList;
