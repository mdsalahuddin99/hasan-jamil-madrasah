"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export default function ZoomIn({ className, children }: { className?: string; children: ReactNode }) {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
        >
            {children}
        </motion.div>
    )
}
