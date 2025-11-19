import SlideIn from "@/components/animation/SlideIn";
import SectionTitle from "@/components/blocks/SectionTitle";

export default function page() {
    return (
        <div>
            <section className="text-gray-700 body-font bg-gray-50 py-5 sm:py-5">
                <div className="w-full py-4 px-4 md:max-w-6xl md:mx-auto md:px-0 flex flex-wrap">


                    <SectionTitle title="জামিয়ার ভিডিও এলবাম" />


                    <div className=" grid w-full grid-cols-1  lg:grid-cols-2 ">

                        <SlideIn className="md:p-2 p-1 w-full">
                            <iframe className="aspect-video ..." src="https://www.youtube.com/embed/K_JJ0RO_HuQ?si=7GfklzUaHMFeZAdS" allowFullScreen></iframe>
                        </SlideIn>
                        <SlideIn className="md:p-2 p-1 w-full">
                            <iframe className="aspect-video ..." src="https://www.youtube.com/embed/8V-ygqZYC1s?si=lhP3qsamI7BG0t9_" allowFullScreen></iframe>

                        </SlideIn>
                        <SlideIn className="md:p-2 p-1 w-full">
                            <iframe className="aspect-video ..." src="https://www.youtube.com/embed/hZc499hoNj8?si=zpEnrSUuKsBfBh8n" allowFullScreen></iframe>

                        </SlideIn>
                        <SlideIn className="md:p-2 p-1 w-full">
                            <iframe className="aspect-video ..." src="https://www.youtube.com/embed/WwtXHd2PpvU?si=93kJWYMJAG2Gln0c" allowFullScreen></iframe>

                        </SlideIn>

                    </div>
                </div>

            </section>

            <section className="text-gray-700 body-font bg-gray-50 py-5 sm:py-5">
                <div className="w-full py-4 px-4 md:max-w-6xl md:mx-auto md:px-0 flex flex-wrap">


                    <SectionTitle title="জামিয়ার ভিডিও এলবাম" />


                    <div className=" grid w-full grid-cols-1  lg:grid-cols-2 ">

                        <SlideIn className="md:p-2 p-1 w-full">
                            <iframe className="aspect-video ..." src="https://www.youtube.com/embed/K_JJ0RO_HuQ?si=7GfklzUaHMFeZAdS" allowFullScreen></iframe>
                        </SlideIn>
                        <SlideIn className="md:p-2 p-1 w-full">
                            <iframe className="aspect-video ..." src="https://www.youtube.com/embed/8V-ygqZYC1s?si=lhP3qsamI7BG0t9_" allowFullScreen></iframe>

                        </SlideIn>
                        <SlideIn className="md:p-2 p-1 w-full">
                            <iframe className="aspect-video ..." src="https://www.youtube.com/embed/hZc499hoNj8?si=zpEnrSUuKsBfBh8n" allowFullScreen></iframe>

                        </SlideIn>
                        <SlideIn className="md:p-2 p-1 w-full">
                            <iframe className="aspect-video ..." src="https://www.youtube.com/embed/WwtXHd2PpvU?si=93kJWYMJAG2Gln0c" allowFullScreen></iframe>

                        </SlideIn>

                    </div>
                </div>

            </section>

        </div>
    )
}
