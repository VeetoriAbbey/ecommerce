import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTruckFast, faDollarSign, faMedal } from "@fortawesome/free-solid-svg-icons";

const Features: React.FC = () => {
    return (
        <section className="px-10 py-20 bg-gray-50">
            <div className="w-2 h-6 bg-red-500 mx-auto mb-6 rounded-full"></div>
            <h2 className="text-small text-center font-bold mb-10">Why Choose Us?</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 text-center gap-10">
                {/* Fast Delivery */}
                <div className="p-6 rounded-lg shadow hover:shadow-lg transition">
                    <FontAwesomeIcon icon={faTruckFast} className="text-red-500 text-4xl" />
                    <h3 className="font-bold text-lg mt-4">Fast Delivery</h3>
                    <p className="text-sm text-gray-600 mt-2">
                        Get your products delivered quickly and reliably.
                    </p>
                </div>

                {/* Cheap Price */}
                <div className="p-6 rounded-lg shadow hover:shadow-lg transition">
                    <FontAwesomeIcon icon={faDollarSign} className="text-red-500 text-4xl" />
                    <h3 className="font-bold text-lg mt-4">Affordable Prices</h3>
                    <p className="text-sm text-gray-600 mt-2">
                        Shop quality items at budget-friendly rates.
                    </p>
                </div>

                {/* Premium Quality */}
                <div className="p-6 rounded-lg shadow hover:shadow-lg transition">
                    <FontAwesomeIcon icon={faMedal} className="text-red-500 text-4xl" />
                    <h3 className="font-bold text-lg mt-4">Premium Quality</h3>
                    <p className="text-sm text-gray-600 mt-2">
                        Only the best materials for your devices.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Features;
