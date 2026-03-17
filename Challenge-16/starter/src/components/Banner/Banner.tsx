import "./Banner.css";

const Banner: React.FC = () => {
  return (
    <header className="banner">
      <div className="banner-content">
        <span className="banner-subtitle">SUMMER VACATION</span>
        <h1>Nomad nation</h1>
        <button>READ MORE</button>
      </div>
    </header>
  );
};

export default Banner;
