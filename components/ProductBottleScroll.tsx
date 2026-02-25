"use client";
import { useEffect, useRef, useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";
import { Product } from "@/data/products";
import ProductTextOverlays from "./ProductTextOverlays";

interface Props {
    product: Product;
}

export default function ProductBottleScroll({ product }: Props) {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const frameCount = 120;

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Preload images
    useEffect(() => {
        let isCancelled = false;
        const loadedImages: HTMLImageElement[] = [];
        let loadedCount = 0;

        for (let i = 0; i < frameCount; i++) {
            const img = new window.Image();
            const paddedIndex = i.toString().padStart(3, "0");
            img.src = `${product.folderPath}/frame_${paddedIndex}_delay-0.067s.webp`;
            img.onload = () => {
                if (isCancelled) return;
                loadedCount++;
                if (loadedCount === frameCount) {
                    setImages(loadedImages);
                }
            };
            img.onerror = () => {
                console.warn(`Failed to load image: ${img.src}`);
                if (isCancelled) return;
                loadedCount++; // Avoid breaking the whole sequence if one frame fails
                if (loadedCount === frameCount) {
                    setImages(loadedImages);
                }
            }
            loadedImages.push(img);
        }

        // Cleanup if product changes
        return () => {
            isCancelled = true;
            setImages([]);
        };
    }, [product.folderPath]);

    // Handle canvas drawing
    const renderFrame = (index: number) => {
        if (!canvasRef.current || images.length !== frameCount) return;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = images[index];
        if (!img || !img.complete || img.naturalHeight === 0) {
            // Clear if invalid image
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            return;
        }

        // Responsive Canvas Resizing
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        // Image scaling logic: we want it to cover a good portion of the screen horizontally.
        // If we want it to fit the screen horizontally, we can base the scale on width.
        // Let's use a cover-like approach or width-based scale, but ensure we don't zoom in so much that the top/bottom is cut off terribly if they want to see the whole bottle.
        // The user requested: "it should fit the screen size horizontally"

        // Calculate scale to make the image width fit the canvas width
        const scale = canvas.width / img.width;

        // Center the image vertically and horizontally
        const x = 0; // Since scale = canvas.width / img.width, x will be 0 to fit exactly
        const y = (canvas.height / 2) - (img.height / 2) * scale;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        // ctx.imageSmoothingEnabled = true;
        // ctx.imageSmoothingQuality = "high";
        ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
    };

    // Redraw when scroll progress changes
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (images.length === frameCount) {
            const frameIndex = Math.min(
                frameCount - 1,
                Math.floor(latest * frameCount)
            );
            requestAnimationFrame(() => renderFrame(frameIndex));
        }
    });

    // Draw initial frame once loaded
    useEffect(() => {
        if (images.length === frameCount) {
            renderFrame(0);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [images]);

    // Handle Resize
    useEffect(() => {
        const handleResize = () => {
            const latest = scrollYProgress.get();
            const frameIndex = Math.min(
                frameCount - 1,
                Math.floor(latest * frameCount)
            );
            requestAnimationFrame(() => renderFrame(frameIndex));
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [images, scrollYProgress]);

    return (
        <div ref={containerRef} className="relative h-[500vh] w-full">
            <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center bg-transparent">
                <canvas
                    ref={canvasRef}
                    className="absolute inset-0 w-full h-full object-contain pointer-events-none drop-shadow-2xl"
                />
                <ProductTextOverlays product={product} progress={scrollYProgress} />
            </div>
        </div>
    );
}
