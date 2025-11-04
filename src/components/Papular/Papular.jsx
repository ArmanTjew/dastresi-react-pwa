import React, { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "./style.css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "../../components/SelectedCategories/style.css";
import { Pagination, Navigation, FreeMode, Autoplay } from "swiper/modules";
import { useDispatch, useSelector } from "react-redux";
import { fetchpapular } from "../../Redux/Papular/PapularSlice";

export default function Papular() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.papular);

  useEffect(() => {
    dispatch(fetchpapular());
  }, [dispatch]);

  if (loading) return <p className="text-center mt-4">در حال بارگذاری...</p>;
  if (error)
    return <p className="text-center mt-4 text-red-500">خطا: {error}</p>;

  return (
    <div className="w-[60%] mx-auto mt-8 py-4 mb-10 max-[768px]:w-[90%] max-[480px]:w-[95%]">
      <div className="flex justify-center mb-4">
        <h1 className="category_text text-[28px] font-bold">
          محبوب ترین برندها
        </h1>
      </div>
      <Swiper
        slidesPerView={6} // Desktop
        spaceBetween={10}
        loop={items?.length > 6}
        autoplay={{ delay: 2500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation
        modules={[Pagination, Navigation, FreeMode, Autoplay]}
        className="mySwiper"
        breakpoints={{
          320: { slidesPerView: 2, spaceBetween: 10 }, // small phones
          480: { slidesPerView: 3, spaceBetween: 12 },
          768: { slidesPerView: 4, spaceBetween: 15 },
          1024: { slidesPerView: 6, spaceBetween: 20 }, // desktop
        }}
      >
        {items?.map((item, index) => (
          <SwiperSlide key={item.id || index}>
            <div className="flex flex-col items-center">
              <div className="circle shadow-2xl shadow-slate-500 w-[200px] h-[120px] flex items-center justify-center bg-transparent hover:scale-105 hover:shadow-lg transition-transform duration-300 max-[480px]:w-[120px] max-[480px]:h-[80px]">
                <img
                  src={item.img}
                  alt={item.alt || `slide-${index}`}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
