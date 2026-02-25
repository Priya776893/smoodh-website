"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ShoppingBag, Leaf, Droplets, CheckCircle2 } from "lucide-react";
import { products } from "@/data/products";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductBottleScroll from "@/components/ProductBottleScroll";

export default function Home() {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Scroll reset on flavor change
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "instant" });
    }, [currentIndex]);

    const handleNext = () => setCurrentIndex((prev) => (prev + 1) % products.length);
    const handlePrev = () => setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);

    const product = products[currentIndex];

    // Update CSS variable for background
    useEffect(() => {
        document.documentElement.style.setProperty("--product-gradient", product.gradient);
    }, [product]);

    return (
        <main className="min-h-screen relative selection:bg-pink-500 selection:text-white">
            <Navbar />

            {/* Fixed Navigation Arrows */}
            <div className="fixed top-1/2 -translate-y-1/2 left-4 z-40 hidden md:block">
                <button
                    onClick={handlePrev}
                    className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-gray-800 dark:text-white hover:bg-white/30 transition-all hover:scale-110 shadow-lg"
                >
                    <ChevronLeft className="w-6 h-6" />
                </button>
            </div>
            <div className="fixed top-1/2 -translate-y-1/2 right-4 z-40 hidden md:block">
                <button
                    onClick={handleNext}
                    className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-gray-800 dark:text-white hover:bg-white/30 transition-all hover:scale-110 shadow-lg"
                >
                    <ChevronRight className="w-6 h-6" />
                </button>
            </div>

            {/* Fixed Bottom Menu Pill */}
            <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40">
                <div className="bg-white/70 dark:bg-black/50 backdrop-blur-xl border border-white/20 dark:border-white/10 p-1.5 rounded-full flex shadow-2xl">
                    {products.map((p, idx) => (
                        <button
                            key={p.id}
                            onClick={() => setCurrentIndex(idx)}
                            className={`px-6 py-2 rounded-full text-sm font-bold tracking-wide transition-all ${currentIndex === idx
                                ? "bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white shadow-md scale-105"
                                : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                                }`}
                        >
                            {p.name.split(" ")[1]} {p.name.split(" ")[2] || ""}
                        </button>
                    ))}
                </div>
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, scale: 0.98, filter: "blur(10px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, scale: 1.02, filter: "blur(10px)" }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="w-full flex flex-col"
                >

                    {/* 1. Scrollytelling Section */}
                    <section className="relative w-full">
                        <ProductBottleScroll product={product} />
                    </section>

                    {/* 2. Details Section (Slide up reveal) */}
                    <motion.section
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="w-full max-w-7xl mx-auto px-6 py-32 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
                    >
                        <div>
                            <h3 className="text-4xl md:text-6xl font-black mb-6 tracking-tight text-gray-900 dark:text-white">
                                {product.detailsSection.title}
                            </h3>
                            <p className="text-xl md:text-2xl font-medium text-pink-600 mb-8">
                                {product.description}
                            </p>
                            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-8">
                                {product.detailsSection.description}
                            </p>

                            <div className="grid grid-cols-3 gap-6">
                                {product.stats.map((stat, i) => (
                                    <div key={i} className="bg-white/40 dark:bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-sm text-center">
                                        <div className="text-3xl font-black text-gray-900 dark:text-white mb-2">{stat.val}</div>
                                        <div className="text-sm font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="relative h-[600px] w-full rounded-3xl overflow-hidden bg-gradient-to-br from-white/40 to-white/10 border border-white/30 shadow-2xl flex items-center justify-center p-12">
                            <div className="absolute inset-0 bg-white/20 dark:bg-black/20 backdrop-blur-md"></div>
                            <img
                                src={product.detailsSection.aestheticImagePath}
                                alt={product.detailsSection.imageAlt}
                                className="absolute inset-0 w-full h-full object-cover rounded-3xl z-0"
                            />
                        </div>
                    </motion.section>

                    {/* Freshness Section */}
                    <motion.section
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="w-full py-24 bg-white/40 dark:bg-black/40 backdrop-blur-2xl border-y border-white/20 dark:border-white/10"
                    >
                        <div className="max-w-4xl mx-auto px-6 text-center">
                            <Leaf className="w-16 h-16 mx-auto text-green-500 mb-8" />
                            <h3 className="text-4xl md:text-5xl font-black mb-6 text-gray-900 dark:text-white tracking-tight">
                                {product.freshnessSection.title}
                            </h3>
                            <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed">
                                {product.freshnessSection.description}
                            </p>
                        </div>
                    </motion.section>

                    {/* 3. Buy Now Section */}
                    <motion.section
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="w-full max-w-7xl mx-auto px-6 py-32"
                    >
                        <div className="bg-gray-950 dark:bg-gray-900 rounded-[3rem] p-8 md:p-16 text-white grid grid-cols-1 lg:grid-cols-2 gap-12 items-center shadow-2xl relative overflow-hidden">
                            {/* Decorative background element */}
                            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-pink-500/20 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

                            <div className="relative z-10">
                                <h2 className="text-5xl md:text-7xl font-black mb-4 tracking-tighter">Experience the Smoothness.</h2>
                                <p className="text-2xl text-gray-300 mb-8 font-medium">Delivered chilled, straight to your door.</p>

                                <div className="flex items-end gap-4 mb-8">
                                    <span className="text-6xl font-black">{product.buyNowSection.price}</span>
                                    <span className="text-gray-400 font-medium mb-2">{product.buyNowSection.unit}</span>
                                </div>

                                <ul className="space-y-4 mb-10">
                                    {product.buyNowSection.processingParams.map((param, i) => (
                                        <li key={i} className="flex items-center gap-3 text-lg text-gray-200">
                                            <CheckCircle2 className="w-6 h-6 text-pink-500" />
                                            {param}
                                        </li>
                                    ))}
                                </ul>

                                <button className="w-full md:w-auto px-12 py-5 rounded-full bg-gradient-to-r from-pink-500 to-fuchsia-500 hover:from-pink-400 hover:to-fuchsia-400 text-white font-bold text-xl tracking-wide transition-all hover:scale-105 shadow-[0_0_40px_-10px_rgba(236,72,153,0.5)] flex items-center justify-center gap-3">
                                    <ShoppingBag className="w-6 h-6" />
                                    Add to Cart
                                </button>

                                <p className="mt-6 text-sm text-gray-400 flex flex-col gap-2">
                                    <span>{product.buyNowSection.deliveryPromise}</span>
                                    <span>{product.buyNowSection.returnPolicy}</span>
                                </p>
                            </div>

                            {/* Right side visual float */}
                            <div className="relative h-full min-h-[400px] w-full bg-white/5 rounded-[2rem] border border-white/10 flex items-center justify-center backdrop-blur-sm z-10 p-8">
                                <motion.img
                                    src={product.buyNowSection.bottleImagePath}
                                    alt={`${product.name} 3D Bottle`}
                                    initial={{ y: 20 }}
                                    animate={{ y: [-10, 10, -10] }}
                                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                                    className="max-h-[500px] object-contain drop-shadow-2xl"
                                />
                            </div>
                        </div>
                    </motion.section>

                    {/* 4. Next Flavor Slanted CTA */}
                    <section className="w-full pb-32 pt-16 px-6">
                        <button
                            onClick={handleNext}
                            className="w-full group rounded-[3rem] overflow-hidden relative h-[300px] flex items-center justify-center border border-white/20 shadow-xl transition-all hover:scale-[1.02]"
                        >
                            <div className="absolute inset-0 bg-gray-950 transition-colors group-hover:bg-black"></div>
                            <div className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity bg-[url('https://grainy-gradients.vercel.app/noise.svg')] blend-overlay"></div>

                            <div className="relative z-10 text-center flex flex-col items-center">
                                <span className="text-sm font-bold uppercase tracking-[0.2em] text-pink-500 mb-4">Discover Next Flavor</span>
                                <span className="text-5xl md:text-7xl font-black text-white tracking-tighter flex items-center gap-4">
                                    {products[(currentIndex + 1) % products.length].name}
                                    <ChevronRight className="w-12 h-12 text-pink-500 group-hover:translate-x-4 transition-transform" />
                                </span>
                            </div>
                        </button>
                    </section>

                    <Footer />
                </motion.div>
            </AnimatePresence>
        </main>
    );
}
