"use client";

import { motion } from "framer-motion";

interface SlideProps {
    children: React.ReactNode;
    direction?: "left" | "right" | "up" | "down";
    distance?: number;
    className?: string;
}

export default function SlideIn({
    children,
    direction = "left",
    distance = 100,
    className,
}: SlideProps) {
    const getOffset = () => {
        switch (direction) {
            case "right":
                return { x: distance };
            case "up":
                return { y: distance };
            case "down":
                return { y: -distance };
            default:
                return { x: -distance };
        }
    };

    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, ...getOffset() }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
        >
            {children}
        </motion.div>
    );
}
