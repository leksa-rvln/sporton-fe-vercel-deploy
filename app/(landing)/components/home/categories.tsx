import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

const CategoryList = [
  {
    name: "Running",
    imgUrl: "running.svg",
  },
  {
    name: "Tennis",
    imgUrl: "tennis.svg",
  },
  {
    name: "Basketball",
    imgUrl: "basketball.svg",
  },
  {
    name: "Football",
    imgUrl: "football.svg",
  },
  {
    name: "Badminton",
    imgUrl: "badminton.svg",
  },
  {
    name: "Swimming",
    imgUrl: "swimming.svg",
  },
];

const CategoriesSection = () => {
  return (
    <section
      id="category-section"
      className="container mx-auto px-30 mt-50"
    >
      <div className="flex justify-between items-center">
        <h1 className="font-bold text-2xl leading-none">
          Browse By Categories
        </h1>

        <Link
          href="#"
          className="flex gap-2 text-primary font-medium items-center"
        >
          See All Categories
          <FiArrowRight />
        </Link>
      </div>

      <div className="grid grid-cols-6 gap-12 mt-10">
        {CategoryList.map((category, index) => (
          <div
            key={index}
            className="rounded-lg bg-gradient-to-r from-[#F1F1F1] to-[#F7F7F7] w-full aspect-square flex flex-col items-center justify-center"
          >
            <img
              src={`/images/categories/${category.imgUrl}`}
              width={86}
              height={86}
              alt={category.name}
            />

            <div className="text-primary font-medium text-xl">
              {category.name}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CategoriesSection;