import "./App.css";
import Navbar from "./Components/Navbar";
import Landding from "./Components/Landding";
import Content from "./Components/Content";
import TourismServices from "./Components/TourismٍServices";
import ImgRotate from "./Components/ImgRotate";
import Reals from "./Components/Reals";
import Trend from "./Components/Trend";
import Trips from "./Components/Trips";
import Contact from "./Components/Contact";
import Adventures from "./Components/Adventures";
function App() {
  return (
    <div>
      <Navbar />
      <Landding />
      <Content />
      <TourismServices />
      <ImgRotate />
      <Trips />
      <Trend />
      <Reals />
      <Adventures />
      <Contact />
    </div>
  );
}

export default App;
