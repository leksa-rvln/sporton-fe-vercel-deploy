import Link from "next/link";
import { FiPlus } from "react-icons/fi";

const ProductsList = [
    {
        name: "SportsOn Product 1",
        category: "Running",
        price: 450000,
        imgUrl: "product-1.svg"
    },
    {
        name: "SportsOn Product 2",
        category: "Running",
        price: 250000,
        imgUrl: "product-2.svg"
    },
    {
        name: "SportsOn Product 3",
        category: "Running",
        price: 230000,
        imgUrl: "product-3.svg"
    },
    {
        name: "SportsOn Product 4",
        category: "Running",
        price: 440000,
        imgUrl: "product-4.svg"
    },
    {
        name: "SportsOn Product 5",
        category: "Running",
        price: 550000,
        imgUrl: "product-5.svg"
    },
    {
        name: "SportsOn Product 6",
        category: "Running",
        price: 650000,
        imgUrl: "product-6.svg"
    },
];

const ProductsSection = () => {
  return (
    <section id="products-section" className="container mx-auto py-20 mt-32">
      <h2 className="font-bold italic text-4xl text-center">
        <span className="text-primary">OUR</span>PRODUCTS
      </h2>
      <div className="grid grid-cols-4 gap-5">
        {
            ProductsList.map((product, index) =>(
                <Link href="#" key={index} className="p-1.5 bg-white hover:drop-shadow-xl duration-300">
                    <div className="bg-primary-light aspect-square w-full flex justify-center items-center relative">
                        <img src={`/images/products/${product.imgUrl}`} alt={product.name} width={300} height={300} className="aspect-square object-contain"/>
                        <button className="w-10 h-10 flex items-center justify-center absolute right-3 top-3 bg-primary text-white">
  <FiPlus size={20}/>
</button>
                    </div>
                    <h3 className="font-medium text-lg mb-1.5 mt-4">{product.name}</h3>
                    <div className="flex justify-between mb-8">
                        <div className="text-gray-500">{product.category}
                        </div>
                        <div className="font-medium text-primary">
                            {Intl.NumberFormat("id-ID",{
                                style: "currency",
                                currency: "IDR",
                                maximumSignificantDigits: 3,
                            }). format(product.price)}
                            
                        </div>
                    </div>
                </Link>
            ))
        }
      </div>
    </section>
  );
};

export default ProductsSection;