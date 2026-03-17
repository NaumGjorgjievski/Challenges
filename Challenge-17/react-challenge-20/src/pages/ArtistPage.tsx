import { useParams } from "react-router-dom";
import artists from "../data/db";
import AlbumsList from "../components/AlbumsList";
import { type Artist } from "../types/types";

const ArtistPage = () => {
  const { artistId } = useParams<{ artistId: string }>();

  const artist: Artist | undefined = artists.find(
    (a) => a.id === Number(artistId),
  );

  if (!artist) {
    return <h2>Artist not found</h2>;
  }

  return (
    <div className="artist-page">
      <div className="artist-info">
        <img
          className="artist-page-img"
          src={`/images/covers/${artist.cover}.jpg`}
          alt={artist.name}
        />

        <h2>{artist.name}</h2>

        <p>{artist.bio}</p>
      </div>
      <div className="artist-albums">
        <AlbumsList albums={artist.albums} artistId={artist.id} />
      </div>
    </div>
  );
};

export default ArtistPage;
