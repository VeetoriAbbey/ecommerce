import React from "react";

const About: React.FC = () => {
    return (
        <section className="text-center px-6 md:px-10 py-20 bg-gray-50">
            {/* Accent bar */}
            <div className="w-2 h-12 bg-red-500 mx-auto mb-6 rounded-full"></div>

            {/* Heading */}
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 max-w-2xl mx-auto leading-snug">
                Premium Quality Clothing & Essentials for Your Little Ones
            </h2>

            {/* Subtext */}
            <p className="mt-6 text-gray-600 max-w-3xl mx-auto text-base md:text-lg">
                Dress your baby in style and comfort. Our collections combine softness, quality, and adorable designs
                to give your child the very best. Whether it’s cozy sweatshirts or modern registry essentials,
                we’ve got you covered.
            </p>

            {/* Call to Action */}
            <div className="mt-8">
                <a
                    href="/shop"
                    className="inline-block bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-full shadow transition"
                >
                    Shop Now
                </a>
            </div>
        </section>
    );
};

export default About;
