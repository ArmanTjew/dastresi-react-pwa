import React from "react";
import { useSelector } from "react-redux";
import { SlBasket } from "react-icons/sl";

const Header = () => {
  const { brandName } = useSelector((state) => state.header);

  return (
    <header className="bg-white shadow-sm">
      {/* Top Navbar */}
      <div className="w-[60%] sm:w-11/12 md:w-4/5 mx-auto flex flex-col md:flex-row items-center justify-between py-2 gap-4 md:gap-0">
        {/* Left: Brand & Basket */}
        <div className="flex w-full md:w-[60%] items-center gap-3 flex-wrap justify-center md:justify-start">
          <a
            href="/"
            className="btn bg-blue-700 text-white text-[14px] sm:text-[16px] p-2 rounded-2xl"
          >
            {brandName}
          </a>
          <button className="btn w-10 sm:w-12 p-2 rounded-2xl bg-gray-400 flex items-center justify-center">
            <a href="/">
              <SlBasket className="text-red-500" size={18} />
            </a>
          </button>
        </div>

        {/* Right: Links, Search, Logo */}
        <div className="flex flex-wrap sm:flex-row items-center gap-2 sm:gap-6 w-full md:w-auto justify-center md:justify-end">
          <nav className="flex flex-wrap justify-center md:justify-start gap-4 text-gray-500 font-bold text-sm sm:text-base">
            <a href="#">باشگاه مشتریان</a>
            <a href="#">بلاگ</a>
            <a href="#">ارتباط با ما</a>
            <a href="#">درباره ما</a>
          </nav>

          <input
            type="text"
            placeholder="Search"
            className="input input-bordered bg-gray-200 w-full sm:w-auto px-2 py-1 rounded"
          />

          <a href="/" className="self-center">
            <img
              alt="User avatar"
              src="src/asset/header/logo.png"
              className="w-20 sm:w-24 h-auto"
            />
          </a>
        </div>
      </div>

      {/* Sub Navbar */}
      <div className="w-full flex justify-center flex-wrap items-center gap-4 py-4 text-[14px] sm:text-[16px] overflow-x-auto md:overflow-visible">
        {[
          {
            title: "کنسول بازی و لوازم جانبی",
            links: ["باتری و شارژر", "آنتن رو میزی", "ایکس باکس"],
          },
          {
            title: "کیف و کنسول بازی",
            links: ["کیف", "کنسول", "دسته بازی"],
          },
          {
            title: "لوازم شبکه",
            links: ["مودم-روتر", "هاب شبکه", "مودم همراه", "لوازم جانبی"],
          },
          {
            title: "لوازم تولید محتوا",
            links: ["میکروفن", "رینگ لایت"],
          },
          {
            title: "کابل - مبدل - رابط",
            links: ["کابل پرینتر", "کابل لن", "اداپتور"],
          },
          {
            title: "لوازم جانبی موبایل و کامپیوتر",
            links: ["ماوس", "کیبورد", "لپتاپ"],
          },
          {
            title: "خانه",
            links: [],
          },
        ].map((item, index) => (
          <div key={index} className="relative group flex-shrink-0">
            <button className="mx-2 font-bold text-gray-500 whitespace-nowrap">
              {item.title}
            </button>
            {item.links.length > 0 && (
              <div className="absolute hidden group-hover:block bg-white shadow-md rounded-md mt-2 z-10 text-right min-w-[150px]">
                <ul className="py-2 px-4">
                  {item.links.map((link, idx) => (
                    <li key={idx}>
                      <a
                        href="#"
                        className="block py-1 text-gray-700 hover:text-blue-600"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </header>
  );
};

export default Header;
