import React from "react";

const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-900 text-gray-300">
            <div className="max-w-7xl mx-auto px-10 py-12 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">

                {/* Brand */}
                <div>
                    <h2 className="text-white font-bold text-lg mb-3">MOCOM</h2>
                    <p className="text-gray-400">
                        Quality and style for every fashion.
                    </p>
                </div>
                {/* Contact */}
                <div>
                    <h3 className="text-white font-semibold mb-3">Contact Us</h3>
                    <p>Email: <a href="mailto:info@example.com" className="hover:text-red-500">info@example.com</a></p>
                    <p>Phone: <a href="tel:+94760000000" className="hover:text-red-500">+94 760000000</a></p>
                </div>

                {/* Useful Links */}
                <div>
                    <h3 className="text-white font-semibold mb-3">Useful Links</h3>
                    <ul className="space-y-2">
                        <li><a href="/shop" className="hover:text-red-500">Shop All</a></li>
                        <li><a href="#" className="hover:text-red-500">Boys' Collections</a></li>
                        <li><a href="#" className="hover:text-red-500">Girls' Collections</a></li>
                    </ul>
                </div>

                {/* Social */}
                <div>
                    <h3 className="text-white font-semibold mb-3">Social</h3>
                    <ul className="space-y-2">
                        <li><a href="#" className="hover:text-red-500">Whatsapp</a></li>
                        <li><a href="#" className="hover:text-red-500">Facebook</a></li>
                        <li><a href="#" className="hover:text-red-500">Instagram</a></li>
                    </ul>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-gray-700 text-center py-4 text-xs text-gray-500">
                © {new Date().getFullYear()} MOCOM. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
