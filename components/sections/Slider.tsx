
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import Image from "next/image"

export function Slider() {
    return (
        <div className="container mx-auto">
            <Carousel className="w-full">
                <CarouselContent>
                    {Array.from({ length: 5 }).map((_, index) => (
                        <CarouselItem key={index}>
                            <div className="p-1 relative overflow-hidden">
                                <Image
                                    src="/slider/01.jpg"
                                    alt=""
                                    width={0}
                                    height={0}
                                    sizes="100vw"
                                    loading="eager"
                                    style={{ width: "100%", height: "520px", objectFit: "cover" }}
                                />
                                <div className="absolute left-5 bottom-4 bg-primary rounded-lg px-8 py-3">
                                    <p className="text-white font-semibold text-2xl ">জামিয়ার মাদরাসা ভবন</p>
                                </div>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious className="absolute left-0 ml-6" />
                <CarouselNext className="absolute right-0 mr-6" />
            </Carousel>
        </div>
    )
}
