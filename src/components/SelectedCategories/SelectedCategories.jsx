import React, { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "../../components/SelectedCategories/style.css";
import { Pagination, Navigation, FreeMode, Autoplay } from "swiper/modules";
import { useDispatch, useSelector } from "react-redux";
import { fetchSelectedCategories } from "../../Redux/SelectedCategories/SelectedCategoriesSlice";

export default function SelectedCategories() {
  const dispatch = useDispatch();
  const { SelectedCategories, loading, error } = useSelector(
    (state) => state.SelectedCategories
  );

  useEffect(() => {
    dispatch(fetchSelectedCategories());
  }, [dispatch]);

  if (loading) return <p className="text-center py-10">در حال بارگذاری...</p>;
  if (error)
    return <p className="text-center py-10 text-red-500">خطا: {error}</p>;

  return (
    <div className="w-[60%] mx-auto mt-8 max-[768px]:w-[90%] max-[480px]:w-[95%]">
      {/* Title */}
      <div className="flex justify-center mb-4">
        <h1 className="category_text text-[28px] font-bold">دسته بندی منتخب</h1>
      </div>

      {/* Swiper */}
      <Swiper
        slidesPerView={6} // Desktop
        spaceBetween={20}
        loop={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        navigation={true}
        modules={[Pagination, Navigation, FreeMode, Autoplay]}
        className="mySwiper bg-transparent"
        breakpoints={{
          320: { slidesPerView: 2, spaceBetween: 10 }, // small phones
          480: { slidesPerView: 3, spaceBetween: 12 },
          768: { slidesPerView: 4, spaceBetween: 15 },
          1024: { slidesPerView: 6, spaceBetween: 20 }, // desktop
        }}
      >
        {SelectedCategories?.map((item, index) => (
          <SwiperSlide key={item.id || index}>
            <div className="flex flex-col items-center">
              <div className="w-[120px] h-[120px] flex items-center justify-center overflow-hidden bg-transparent max-[480px]:w-[90px] max-[480px]:h-[90px]">
                <img
                  src={item.img}
                  alt={item.alt || `slide-${index}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-sm mt-2 text-center max-[480px]:text-xs">
                {item.title}
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
