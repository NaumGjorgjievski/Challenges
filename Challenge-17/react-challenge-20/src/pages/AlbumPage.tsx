import { useParams } from "react-router-dom";
import artists from "../data/db";
import { type Artist, type Album } from "../types/types";

const AlbumPage = () => {
  const { artistId, albumId } = useParams<{
    artistId: string;
    albumId: string;
  }>();

  const artist: Artist | undefined = artists.find(
    (a) => a.id === Number(artistId),
  );

  const album: Album | undefined = artist?.albums.find(
    (a) => a.albumId === albumId,
  );

  if (!artist || !album) {
    return <h2>Album not found</h2>;
  }

  return (
    <div className="album-details">
      <img src={`/images/albums/${album.cover}.jpg`} alt={album.title} />

      <p>
        <span className="bolding">Title:</span> {album.title}
      </p>
      <p>
        <span className="bolding">Year:</span> {album.year}
      </p>
      <p>
        <span className="bolding">Price:</span> ${album.price}
      </p>
    </div>
  );
};

export default AlbumPage;
