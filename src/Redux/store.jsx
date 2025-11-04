// store.js
import { configureStore } from "@reduxjs/toolkit";
import SliderReducer from "./Slider/SliderSlice";
import headerReducer from "./Header/HeaderSlice";
import DailyDiscountReducer from "./DailyDiscount/DailyDiscountSlice";
import fetchSelectedCategoriesReducer from "./SelectedCategories/SelectedCategoriesSlice";
import WhyChooseReducer from "./WhyChoose/WhyChooseSlice";
import bestSellingReducer from "./BestSellingSlice/BestSellingSlice";
import papularReducer from "./Papular/PapularSlice";

const store = configureStore({
  reducer: {
    header: headerReducer,
    slider: SliderReducer,
    DailyDiscountSlice: DailyDiscountReducer,
    SelectedCategories: fetchSelectedCategoriesReducer,
    whyChoose: WhyChooseReducer,
    bestSelling: bestSellingReducer,
    papular: papularReducer,
  },
});

export default store;
