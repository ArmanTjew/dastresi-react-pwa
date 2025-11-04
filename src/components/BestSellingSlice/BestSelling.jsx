import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "./swiper.css";
import "swiper/css/navigation";

import { fetchBestSelling } from "../../Redux/BestSellingSlice/BestSellingSlice";

export default function BestSelling() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.bestSelling);

  useEffect(() => {
    dispatch(fetchBestSelling());
  }, [dispatch]);

  if (loading) return <p className="text-center py-10">در حال بارگذاری...</p>;
  if (error) return <p className="text-center py-10 text-red-500">{error}</p>;

  return (
    <div className="bg-[#E2E2E2] rounded-2xl py-6 px-4 sm:px-8 mt-10 mx-auto w-full sm:w-4/5 lg:w-3/5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-2 sm:gap-0">
        <h2 className="text-[16px] sm:text-[18px] font-bold text-gray-700">
          پرفروش‌ترین محصولات
        </h2>
        <a href="#" className="text-sm sm:text-base text-blue-600">
          مشاهده همه محصولات
        </a>
      </div>

      {/* Swiper Slider */}
      <Swiper
        spaceBetween={20}
        loop={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        navigation={true}
        modules={[Navigation, Autoplay]}
        className="bestSellingSwiper bg-transparent"
        breakpoints={{
          0: { slidesPerView: 1, spaceBetween: 10 }, // Mobile
          640: { slidesPerView: 2, spaceBetween: 15 }, // Small tablets
          1024: { slidesPerView: 4, spaceBetween: 20 }, // Desktop
        }}
      >
        {items.map((product) => (
          <SwiperSlide key={product.id}>
            <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-4 flex flex-col justify-between h-full">
              {/* Image */}
              <div className="w-full h-[180px] sm:h-[220px] flex justify-center mb-3">
                <img
                  src={product.img}
                  alt={product.alt}
                  className="object-contain w-[110px] sm:w-[140px] h-[110px] sm:h-[140px]"
                />
              </div>

              {/* Product Info */}
              <div className="flex flex-col text-right">
                <p className="text-xs sm:text-sm text-gray-500">
                  {product.name}
                </p>
                <p className="text-sm sm:text-base text-gray-700 font-medium mt-1 line-clamp-2">
                  {product.caption}
                </p>

                <div className="flex justify-between items-center mt-3">
                  <div>
                    <p className="text-xs sm:text-sm text-gray-400 line-through">
                      {parseInt(product.price.replace(/,/g, "")) + 300000} تومان
                    </p>
                    <p className="text-blue-600 font-bold text-sm sm:text-base">
                      {product.price} تومان
                    </p>
                  </div>
                  <span
                    className={`px-3 py-[2px] rounded-md text-xs sm:text-sm ${
                      product.id % 2 === 0
                        ? "bg-red-100 text-red-600"
                        : "bg-green-100 text-green-600"
                    }`}
                  >
                    {product.id % 2 === 0 ? "ناموجود" : "موجود"}
                  </span>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
