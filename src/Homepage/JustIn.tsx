import React from "react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping } from "@fortawesome/free-solid-svg-icons";

const products = [
    {
        name: "Baby Romper - Blue",
        price: "₦12,000.00",
        image: "assets/1.jpg",
    },
    {
        name: "Toddler Dress - Pink",
        price: "₦15,000.00",
        image: "assets/2.jpg",
    },
    {
        name: "Infant Set - Yellow",
        price: "₦10,500.00",
        image: "assets/3.jpg",
    },
    {
        name: "Baby Hoodie - Grey",
        price: "₦13,000.00",
        image: "assets/4.jpg",
    },
    {
        name: "Newborn Onesie - White",
        price: "₦9,500.00",
        image: "assets/5.jpg",
    },
    {
        name: "Baby Shoes - Red",
        price: "₦8,000.00",
        image: "assets/6.jpg",
    },
];

const JustIn: React.FC = () => {
    return (
        <section className="px-6 md:px-12 py-16 bg-gray-50">
            {/* Section Title */}
            <h2 className="text-3xl md:text-4xl font-extrabold text-justify mb-12">
                JUST IN
            </h2>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                {products.map((item, i) => (
                    <div
                        key={i}
                        className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden group border border-gray-100"
                    >
                        <div className="relative h-72 overflow-hidden">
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
                        <div className="p-4 text-center">
                            <h3 className="text-lg font-semibold text-gray-800 truncate">
                                {item.name}
                            </h3>
                            <p className="text-red-600 font-bold mt-2">{item.price}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Promo Banner */}
            <div className="mt-10 text-center">
                <span className="inline-block bg-black text-white px-6 py-2 rounded-md text-sm font-semibold">
                    GET 10% OFF
                </span>
            </div>
        </section>
    );
};

export default JustIn;
