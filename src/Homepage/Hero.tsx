import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";

const Hero: React.FC = () => {
    return (
        <section className="w-full h-[85vh] grid grid-cols-1 md:grid-cols-2">

            {/* Left column slider */}
            <Swiper
                modules={[Autoplay, EffectFade]}
                autoplay={{ delay: 4000, disableOnInteraction: false }}
                loop={true}
                effect="fade"
                className="w-full h-full"
            >
                <SwiperSlide>
                    <div className="relative w-full h-full">
                        <img src="assets/slide1.jpg" alt="Girl fashion" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white">
                            <h1 className="text-5xl font-extrabold mb-4">GIRLS' COLLECTION</h1>
                            <a
                                href="/shop/girls"
                                className="border border-white px-6 py-2 rounded-md hover:bg-white hover:text-black transition"
                            >
                                SHOP
                            </a>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <img src="assets/slide2.jpg" alt="Boys fashion" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white">
                        <h1 className="text-5xl font-extrabold mb-4">BOYS' COLLECTION</h1>
                        <a
                            href="/shop/boys"
                            className="border border-white px-6 py-2 rounded-md hover:bg-white hover:text-black transition"
                        >
                            SHOP
                        </a>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <img src="assets/slide3.jpg" alt="Girls fashion" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white">
                        <h1 className="text-5xl font-extrabold mb-4">GIRLS' COLLECTION</h1>
                        <a
                            href="/shop/girls"
                            className="border border-white px-6 py-2 rounded-md hover:bg-white hover:text-black transition"
                        >
                            SHOP
                        </a>
                    </div>
                </SwiperSlide>
            </Swiper>

            {/* Right column slider */}
            <Swiper
                modules={[Autoplay, EffectFade]}
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                loop={true}
                effect="fade"
                className="w-full h-full"
            >
                <SwiperSlide>
                    <div className="relative w-full h-full">
                        <img src="assets/slide4.jpg" alt="Unisex fashion" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white">
                            <h1 className="text-5xl font-extrabold mb-4">UNISEX</h1>
                            <a
                                href="/shop/unisex"
                                className="border border-white px-6 py-2 rounded-md hover:bg-white hover:text-black transition"
                            >
                                SHOP
                            </a>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <img src="assets/slide5.jpg" alt="Unisex fashion" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white">
                        <h1 className="text-5xl font-extrabold mb-4">UNISEX</h1>
                        <a
                            href="/shop/unisex"
                            className="border border-white px-6 py-2 rounded-md hover:bg-white hover:text-black transition"
                        >
                            SHOP
                        </a>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <img src="assets/slide6.jpg" alt="Girls fashion" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white">
                        <h1 className="text-5xl font-extrabold mb-4">GIRLS' COLLECTION</h1>
                        <a
                            href="/shop/girls"
                            className="border border-white px-6 py-2 rounded-md hover:bg-white hover:text-black transition"
                        >
                            SHOP
                        </a>
                    </div>
                </SwiperSlide>
            </Swiper>
        </section>
    );
};

export default Hero;
