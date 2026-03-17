import { Link } from "react-router-dom";
import { type Album } from "../types/types";

type Props = {
  albums: Album[];
  artistId: number;
};

const AlbumsList = ({ albums, artistId }: Props) => {
  return (
    <div className="albums-container">
      {albums.map((album) => (
        <Link
          key={album.albumId}
          to={`/artist/${artistId}/album/${album.albumId}`}
          className="album-link"
        >
          <img
            src={`/images/albums/${album.cover}.jpg`}
            alt={album.title}
            className="album-image"
          />
        </Link>
      ))}
    </div>
  );
};

export default AlbumsList;
