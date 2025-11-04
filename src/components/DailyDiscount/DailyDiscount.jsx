import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchDailyDiscount } from "../../Redux/DailyDiscount/DailyDiscountSlice";
import { TbShoppingBagDiscount } from "react-icons/tb";

const DailyDiscount = () => {
  const dispatch = useDispatch();
  const { DailyDiscount, loading, error } = useSelector(
    (state) => state.DailyDiscountSlice
  );

  const [timeLeft, setTimeLeft] = useState("00:00:00");

  useEffect(() => {
    dispatch(fetchDailyDiscount());

    const target = new Date();
    target.setHours(23, 59, 59, 999);

    const timer = setInterval(() => {
      const now = new Date();
      const diff = target - now;

      if (diff <= 0) {
        clearInterval(timer);
        setTimeLeft("00:00:00");
        return;
      }

      const hours = String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(
        2,
        "0"
      );
      const minutes = String(Math.floor((diff / (1000 * 60)) % 60)).padStart(
        2,
        "0"
      );
      const seconds = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");

      setTimeLeft(`${hours}:${minutes}:${seconds}`);
    }, 1000);

    return () => clearInterval(timer);
  }, [dispatch]);

  if (loading) return <p className="text-center py-10">Loading...</p>;
  if (error) return <p className="text-center py-10 text-red-500">{error}</p>;

  const leftItems = DailyDiscount.slice(0, 3);
  const middleItem = DailyDiscount[3];
  const rightItem = DailyDiscount[4];

  const Card = ({ item, size }) => {
    if (size === "left") {
      return (
        <div className="bg-white p-4 border border-gray-200 shadow-sm rounded-lg flex flex-row mb-4 sm:mb-6">
          <img
            src={item.img}
            alt={item.caption}
            className="w-16 h-16 sm:w-20 sm:h-20 object-cover ml-4"
          />
          <div className="text-right flex-1">
            <p className="text-sm sm:text-base mb-2">{item.caption}</p>
            <div className="flex justify-between items-center">
              <span className="text-gray-400 line-through text-xs sm:text-sm">
                {item.lastPrice} تومان
              </span>
              <span className="text-red-500 text-xs sm:text-sm ml-2">
                {item.price_discount} تومان تخفیف
              </span>
            </div>
            <p className="text-blue-700 font-bold text-sm sm:text-base mt-1">
              {item.price_discount} تومان
            </p>
          </div>
        </div>
      );
    }

    return (
      <div className="bg-white p-4 border border-gray-200 shadow-sm rounded-lg flex flex-col justify-between h-full">
        <div className="flex-grow flex items-center justify-center">
          <img
            src={item.img}
            alt={item.caption}
            className="w-full h-40 sm:h-52 object-contain"
          />
        </div>
        <div className="text-right mt-4">
          <p className="text-sm sm:text-base mb-2">{item.caption}</p>
          <div className="flex justify-between items-center">
            <span className="text-gray-400 line-through text-xs sm:text-sm">
              {item.lastPrice} تومان
            </span>
            <span className="text-red-500 text-xs sm:text-sm ml-2">
              {item.price_discount} تومان تخفیف
            </span>
          </div>
          <p className="text-blue-700 font-bold text-sm sm:text-base mt-1">
            {item.price_discount} تومان
          </p>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full sm:w-4/5 lg:w-3/5 bg-gray-100 mt-8 p-4 sm:p-8 rounded-lg max-w-6xl mx-auto">
      {/* Header with countdown */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
        <div className="time_DailyDiscount font-bold text-2xl sm:text-3xl text-gray-500">
          {timeLeft}
        </div>
        <div className="text_DailyDiscount font-bold text-xl sm:text-2xl text-gray-500">
          <div className="flex items-center gap-2">
            تخفیف‌های روزانه دسترسی
            <TbShoppingBagDiscount className="text-red-600 text-2xl sm:text-3xl" />
          </div>
        </div>
      </div>

      {/* Main Layout */}
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-stretch">
        <div className="flex flex-col flex-1">
          {leftItems.map((item, index) => (
            <Card key={item.id || index} item={item} size="left" />
          ))}
        </div>
        {middleItem && (
          <div className="flex-1 flex">
            <Card item={middleItem} size="middle" />
          </div>
        )}
        {rightItem && (
          <div className="flex-1 flex">
            <Card item={rightItem} size="right" />
          </div>
        )}
      </div>
    </div>
  );
};

export default DailyDiscount;
