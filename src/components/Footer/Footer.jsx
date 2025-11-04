import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-gray-700 py-8 border-t border-gray-300">
      <div className="w-full sm:w-11/12 lg:w-4/5 max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6 text-right font-vazir">
        {/* Column 1: Quick Links */}
        <div className="flex flex-col items-center sm:items-start leading-7">
          <h3 className="text-lg font-semibold mb-2">لینک‌های سریع</h3>
          <ul className="text-sm space-y-1 text-center sm:text-right">
            {[
              "صفحه اصلی",
              "باشگاه مشتریان",
              "سوالات متداول",
              "بلاگ",
              "شرایط و قوانین",
              "ارتباط با ما",
              "تماس با ما",
              "ورود / ثبت‌نام",
            ].map((link, i) => (
              <li key={i}>
                <a href="#" className="hover:text-blue-600">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 2: About */}
        <div className="text-center md:text-right">
          <h1 className="text-xl sm:text-lg font-bold mb-2">
            فروشگاه اینترنتی دسترسی
          </h1>
          <p className="text-[14px] sm:text-sm font-light leading-6">
            فروشگاه دسترسی فعالیت خود را از سال 1389 به صورت فروش فیزیکی کالا در
            حوزه لوازم جانبی کامپیوتر و موبایل در تهران شروع کرد و از سال 1398
            از طریق پیج اینستاگرام وارد فروش آنلاین شد و به خاطر ارائه کالای
            اصلی و مشاوره های دقیق در بازه بسیار کوتاهی توانست اعتماد بسیاری از
            مشتریانش را جلب کند و سرانجام در سال 1399 فروش از طریق سایت را هم به
            فعالیت های خود اضافه کرد تا اینکه بتواند با بررسی دقیق کالاها انتخاب
            صحیح شما را به ارمغان آورد. و امروز دسترسی فعالیت خود را در زمینه
            آداپتور موبایل، کابل شارژ، پاوربانک، ساعت هوشمند، هندزفری و هدست،
            لوازم گیمینگ، باتری و شارژر، لوازم شبکه، تجهیزات ذخیره سازی، گیرنده
            دیجیتال و هزاران گجت جذاب ادامه میدهد.
          </p>
        </div>

        {/* Column 3: Contact Info */}
        <div className="flex flex-col justify-center gap-4 items-center md:items-end">
          <div>
            <img
              className="w-40 h-20 sm:w-48 sm:h-24"
              src="/src/asset/header/logo.png"
              alt="Logo"
            />
          </div>
          <div className="flex items-center gap-2">
            <h3 className="text-[16px] sm:text-[18px] font-medium">
              با ما در ارتباط باشید:
            </h3>
            <a href="https://www.instagram.com/armantjew/">
              <img
                className="w-6 h-6 sm:w-8 sm:h-8"
                src="/src/asset/footer/instagram.png"
                alt="Instagram"
              />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-8 text-center text-xs sm:text-sm text-gray-500">
        © {new Date().getFullYear()} بست آموز. تمامی حقوق محفوظ است.
      </div>
    </footer>
  );
};

export default Footer;
