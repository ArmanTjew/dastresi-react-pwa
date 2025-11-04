import { Provider } from "react-redux";
import Header from "../Header/Header";
import Slider from "../Slider/Slider";
import store from "../../Redux/store";
import DailyDiscount from "../DailyDiscount/DailyDiscount";
import SelectedCategories from "../SelectedCategories/SelectedCategories";
import WhyChoose from "../WhyChoose/WhyChoose";
import BestSelling from "../BestSellingSlice/BestSelling";
import Papular from "../Papular/Papular";
import Footer from "../Footer/Footer";

const App = () => {
  return (
    <>
      <div className="min-h-screen bg-white text-black ">
        <Header />
        <Slider />
        <DailyDiscount />
        <SelectedCategories />
        <WhyChoose />
        <BestSelling />
        <Papular />
        <Footer />
      </div>
    </>
  );
};

export default App;
