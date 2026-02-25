export default function Footer() {
    return (
        <footer className="bg-gray-950 text-gray-300 py-20">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="md:col-span-1">
                    <h3 className="text-3xl font-black text-white mb-4 tracking-tight">Smoodh by Parlé Agro</h3>
                    <p className="text-base text-gray-400 leading-relaxed max-w-sm">
                        Smooth sips, bold flavors. Crafted with passion for the ultimate refreshment experience.
                    </p>
                </div>
                <div>
                    <h4 className="text-white font-bold uppercase tracking-wider text-sm mb-6">Shop</h4>
                    <ul className="space-y-4 text-base font-medium">
                        <li><a href="#" className="hover:text-pink-400 transition-colors">Smoodh Lassi</a></li>
                        <li><a href="#" className="hover:text-pink-400 transition-colors">Smoodh Chocolate</a></li>
                        <li><a href="#" className="hover:text-pink-400 transition-colors">Chocolate Hazelnut</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-white font-bold uppercase tracking-wider text-sm mb-6">Support</h4>
                    <ul className="space-y-4 text-base font-medium">
                        <li><a href="#" className="hover:text-pink-400 transition-colors">FAQ</a></li>
                        <li><a href="#" className="hover:text-pink-400 transition-colors">Shipping Info</a></li>
                        <li><a href="#" className="hover:text-pink-400 transition-colors">Returns</a></li>
                        <li><a href="#" className="hover:text-pink-400 transition-colors">Contact Us</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-white font-bold uppercase tracking-wider text-sm mb-6">Stay Fresh</h4>
                    <p className="text-sm text-gray-400 mb-4">Subscribe to our newsletter for the latest drops and exclusive offers.</p>
                    <div className="flex">
                        <input
                            type="email"
                            placeholder="Your email address"
                            className="px-4 py-3 bg-gray-900 border border-gray-800 text-white rounded-l-md focus:outline-none focus:border-pink-500 w-full transition-colors"
                        />
                        <button className="bg-pink-500 font-bold tracking-wide uppercase text-xs text-white px-6 py-3 rounded-r-md hover:bg-pink-600 transition-colors">
                            Join
                        </button>
                    </div>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-gray-900 text-sm font-medium text-gray-500 flex flex-col md:flex-row justify-between items-center">
                <p>© {new Date().getFullYear()} Parlé Agro. All rights reserved.</p>
                <div className="flex space-x-6 mt-4 md:mt-0">
                    <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                </div>
            </div>
        </footer>
    );
}
