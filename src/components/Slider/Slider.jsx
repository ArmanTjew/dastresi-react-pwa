import React, { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "./style.css";
import { useDispatch, useSelector } from "react-redux";
import { fetchSlider } from "../../Redux/Slider/SliderSlice";

export default function Slider() {
  const dispatch = useDispatch();
  const { slider, loading, error } = useSelector((state) => state.slider);

  useEffect(() => {
    dispatch(fetchSlider());
  }, [dispatch]);

  if (loading) return <p className="text-center py-10">در حال بارگذاری...</p>;
  if (error)
    return <p className="text-center py-10 text-red-500">خطا: {error}</p>;

  if (!slider || slider.length === 0)
    return <p className="text-center py-10">اسلایدی برای نمایش وجود ندارد.</p>;

  return (
    <div className="w-[60%] mx-auto mt-8 max-[768px]:w-[90%] max-[480px]:w-[95%]">
      <Swiper
        modules={[Pagination, Autoplay, Navigation]}
        pagination={{ dynamicBullets: true, clickable: true }}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        navigation
        loop={true}
        spaceBetween={10}
        slidesPerView={1}
        className="mySwiper rounded-xl shadow-md"
      >
        {slider.map((item, index) => (
          <SwiperSlide key={item.id || index}>
            <img
              src={item.img}
              alt={item.alt || `slide-${index}`}
              className="w-full h-auto object-cover rounded-xl"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
