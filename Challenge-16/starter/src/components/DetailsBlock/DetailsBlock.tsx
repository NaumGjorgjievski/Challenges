import "./DetailsBlock.css";

interface DetailsBlockProps {
  smallTitle: string;
  title: string;
  text: string;
  imageUrl: string;
  imagePosition: "left" | "right";
}

const DetailsBlock: React.FC<DetailsBlockProps> = ({
  smallTitle,
  title,
  text,
  imageUrl,
  imagePosition,
}) => {
  return (
    <section className={`details-block ${imagePosition}`}>
      <div className="details-text">
        <span className="details-small-title">{smallTitle}</span>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>

      <div className="details-image">
        <img src={imageUrl} alt={title} />
      </div>
    </section>
  );
};

export default DetailsBlock;
