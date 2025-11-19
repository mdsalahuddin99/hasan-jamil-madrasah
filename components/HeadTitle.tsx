"use client";

import { motion } from "motion/react";

export default function HeadTitle({ title }: { title: string }) {
    return (
        <motion.p
            initial={{ scale: 0 }}
            whileInView={{
                scale: 1, transition: {
                    default: { type: "spring" },
                    opacity: { ease: "linear" }
                }
            }}

            className="text-primary w-full font-bold md:text-2xl text-center mt-0 mb-4">{title} </motion.p>
    )
}
