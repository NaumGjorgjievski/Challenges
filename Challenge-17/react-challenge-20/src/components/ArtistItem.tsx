import { Link } from "react-router-dom";
import { type Artist } from "../types/types";

type Props = {
  artist: Artist;
};

const ArtistItem = ({ artist }: Props) => {
  return (
    <Link to={`/artist/${artist.id}`} className="artist-card">
      <div className="artist-image-wrapper">
        <img
          src={`/images/covers/${artist.cover}.jpg`}
          alt={artist.name}
          className="artist-image"
        />
        <h3 className="artist-name">{artist.name}</h3>
      </div>
    </Link>
  );
};

export default ArtistItem;
