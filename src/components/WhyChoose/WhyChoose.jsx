import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchWhyChoose } from "../../Redux/WhyChoose/WhyChooseSlice";

const WhyChoose = () => {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.whyChoose);

  useEffect(() => {
    dispatch(fetchWhyChoose());
  }, [dispatch]);

  if (loading) return <p className="text-center py-10">Loading...</p>;
  if (error)
    return <p className="text-center py-10 text-red-500">Error: {error}</p>;

  return (
    <div className="w-[60%] mx-auto mt-[70px] max-[768px]:w-[90%] max-[480px]:w-[95%]">
      {/* --- Section Title --- */}
      <div className="w-full text-center mb-6">
        <h1 className="category_text text-[28px] font-bold">
          چرا دسترسی رو برای خرید انتخاب کنیم؟
        </h1>
      </div>

      {/* --- Items --- */}
      <div className="flex flex-wrap justify-between items-center max-[768px]:justify-center gap-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="contentr text-center w-[200px] mb-4 max-[480px]:w-[45%] max-[360px]:w-[90%]"
          >
            <a href="/">
              <img src={item.img} alt={item.alt} className="mx-auto mb-2" />
              <h4 className="font-semibold">{item.name}</h4>
              <p className="text-sm text-gray-600">{item.caption}</p>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WhyChoose;
