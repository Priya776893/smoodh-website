"use client";
import { motion, MotionValue, useTransform } from "framer-motion";
import { Product } from "@/data/products";

export default function ProductTextOverlays({
    product,
    progress
}: {
    product: Product;
    progress: MotionValue<number>;
}) {
    const s1Opacity = useTransform(progress, [0.0, 0.05, 0.15, 0.2], [0, 1, 1, 0]);
    const s2Opacity = useTransform(progress, [0.25, 0.3, 0.4, 0.45], [0, 1, 1, 0]);
    const s3Opacity = useTransform(progress, [0.5, 0.55, 0.65, 0.7], [0, 1, 1, 0]);
    const s4Opacity = useTransform(progress, [0.75, 0.8, 0.9, 0.95], [0, 1, 1, 0]);

    const s1Y = useTransform(progress, [0.0, 0.2], [50, -50]);
    const s2Y = useTransform(progress, [0.25, 0.45], [50, -50]);
    const s3Y = useTransform(progress, [0.5, 0.7], [50, -50]);
    const s4Y = useTransform(progress, [0.75, 0.95], [50, -50]);

    return (
        <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center text-center px-6">

            {/* Section 1 */}
            <motion.div style={{ opacity: s1Opacity, y: s1Y }} className="absolute max-w-5xl z-10 mix-blend-difference dark:mix-blend-normal">
                <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-4 tracking-tighter text-white drop-shadow-2xl">
                    {product.section1.title}
                </h1>
                <p className="text-2xl md:text-4xl lg:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-300 to-white drop-shadow-md">
                    {product.section1.subtitle}
                </p>
            </motion.div>

            {/* Section 2 */}
            <motion.div style={{ opacity: s2Opacity, y: s2Y }} className="absolute max-w-5xl z-10 mix-blend-difference dark:mix-blend-normal">
                <h2 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tighter text-white drop-shadow-2xl">
                    {product.section2.title}
                </h2>
                <p className="text-xl md:text-3xl lg:text-4xl font-semibold text-gray-200 drop-shadow-lg leading-tight">
                    {product.section2.subtitle}
                </p>
            </motion.div>

            {/* Section 3 */}
            <motion.div style={{ opacity: s3Opacity, y: s3Y }} className="absolute max-w-5xl z-10 mix-blend-difference dark:mix-blend-normal">
                <h2 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tighter text-white drop-shadow-2xl">
                    {product.section3.title}
                </h2>
                <p className="text-xl md:text-3xl lg:text-4xl font-semibold text-gray-200 drop-shadow-lg leading-tight">
                    {product.section3.subtitle}
                </p>
            </motion.div>

            {/* Section 4 */}
            <motion.div style={{ opacity: s4Opacity, y: s4Y }} className="absolute max-w-5xl z-10 mix-blend-difference dark:mix-blend-normal">
                <h2 className="text-6xl md:text-8xl lg:text-9xl font-black mb-4 tracking-tighter text-white drop-shadow-2xl">
                    {product.section4.title}
                </h2>
                <p className="text-2xl md:text-4xl lg:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-300 to-white drop-shadow-md">
                    {product.section4.subtitle}
                </p>
            </motion.div>

        </div>
    );
}
