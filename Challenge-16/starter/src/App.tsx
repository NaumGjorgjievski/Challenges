import Banner from "./components/Banner/Banner";
import DetailsBlock from "./components/DetailsBlock/DetailsBlock";
import PlacesContainer from "./components/Places/PlacesContainer";
import Footer from "./components/Footer/Footer";
import adventureImage from "./img/circle.jpg";
import adventureImage2 from "./img/circle2.jpg";
import "./App.css";

function App() {
  return (
    <>
      <Banner />

      <DetailsBlock
        smallTitle="ABOUT"
        title="Stories of Adventure"
        text="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Facere ratione nostrum ea obcaecati suscipit quia magnam!Lorem ipsum dolor sit amet, consectetur adipisicing elit. Facere ratione nostrum ea obcaecati suscipit quia magnam!"
        imageUrl={adventureImage}
        imagePosition="right"
      />

      <PlacesContainer />

      <DetailsBlock
        smallTitle="ABOUT"
        title="Popular Adventures"
        text="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Facere ratione nostrum ea obcaecati suscipit quia magnam!Lorem ipsum dolor sit amet, consectetur adipisicing elit. Facere ratione nostrum ea obcaecati suscipit quia magnam!"
        imageUrl={adventureImage2}
        imagePosition="right"
      />

      <Footer />
    </>
  );
}

export default App;
