import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping } from "@fortawesome/free-solid-svg-icons";
const products = [
    {
        name: " 0-3 Months Newborn Baby Girl Clothes",
        price: "N15,000",
        image: "assets/01.jpg",
    },
    {
        name: "Baby Boys' Sweatshirts",
        price: "N5,000",
        image: "assets/02.jpg",
    },
    {
        name: "Baby Girls' Sweaters",
        price: "N4,000",
        image: "assets/04.jpg",
    },
    {
        name: "Modern Baby Registry",
        price: "N20,000",
        image: "assets/06.jpg",
    },
];

const Products: React.FC = () => {
    return (
        <section className="px-10 py-12 bg-gray-50">
            <h2 className="text-2xl font-bold mb-6">Featured Products</h2>

            <Swiper
                modules={[Navigation]}
                navigation
                spaceBetween={20}
                slidesPerView={1}
                breakpoints={{
                    640: { slidesPerView: 2 },
                    1024: { slidesPerView: 4 },
                }}
                className="pb-10"
            >
                {products.map((item, i) => (
                    <SwiperSlide key={i}>
                        <div className="relative bg-white shadow-sm rounded-xl overflow-hidden group border border-gray-100 hover:shadow-xl transition-all duration-300">
                            <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full z-10 shadow-sm">
                                Sale!
                            </div>
                            
                            <div className="relative h-64 overflow-hidden">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                {/* Overlay with actions */}
                                <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                                    <button 
                                        className="bg-white text-gray-900 w-12 h-12 flex items-center justify-center rounded-full hover:bg-gray-100 transition shadow-lg transform translate-y-4 group-hover:translate-y-0 duration-300"
                                        title="Add to Cart"
                                        onClick={(e) => { e.preventDefault(); console.log("Added to cart"); }}
                                    >
                                        <FontAwesomeIcon icon={faCartShopping} />
                                    </button>
                                    <button 
                                        className="bg-black/80 backdrop-blur-sm text-white px-6 py-2.5 text-sm font-semibold rounded-full hover:bg-black transition shadow-lg transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75 w-[70%]"
                                        onClick={(e) => { e.preventDefault(); console.log("Going to Shop All"); }}
                                    >
                                        Shop All
                                    </button>
                                </div>
                            </div>
                            
                            <div className="p-5">
                                <p className="text-sm text-gray-500 font-medium mb-1 truncate">{item.name}</p>
                                <p className="text-lg font-bold text-gray-900">{item.price}</p>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
};

export default Products;