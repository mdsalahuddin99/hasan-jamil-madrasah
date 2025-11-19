

import SlideIn from "@/components/animation/SlideIn";
import { ReactNode } from "react";

export default function IntroLeft({ children }: { children: ReactNode }) {
    return (
        <SlideIn className="lg:w-1/2 w-full mb-10 lg:mb-0 relative rounded-xl overflow-hidden shadow-2xl px-2">

            <div className="absolute inset-0 bg-linear-to-br from-primary/80 to-primary">
            </div>

            <div className="relative z-10 flex flex-col justify-between h-full p-6 sm:p-10">
                <div className="text-white w-full">

                    {children}
                </div>

            </div>

        </SlideIn>
    )
}
