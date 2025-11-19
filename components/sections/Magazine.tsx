import SlideIn from "@/components/animation/SlideIn";
import SectionTitle from "@/components/blocks/SectionTitle";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function Magazine() {
  return (
    <section className="text-gray-700 body-font bg-gray-50 py-5 sm:py-10">
      <div className="container px-5 mx-auto md:max-w-6xl">

        <SectionTitle title="জামিয়ার ম্যাগাজিন " href="/" />


        <div className="flex flex-wrap -m-4">

          {[1, 2, 3].map(i => (
            <div key={i} className="p-4 w-full md:w-1/3">
              <SlideIn
                direction="up"
                className="h-full group bg-white border-2 border-sky-200 border-opacity-60 rounded-lg overflow-hidden shadow-lg ">
                <Image
                  alt="pdf file"
                  src="/pdf/pdf01.jpg"
                  className="lg:h-64 md:h-52 w-full object-cover object-center group-hover:scale-105 transition duration-300"
                  width={0}
                  height={0}
                  sizes="100vw"
                  loading="eager"
                  style={{ width: "100%", objectFit: "cover" }}
                />
                <div className="p-6 text-center" >
                  <h2 className="tracking-widest text-sm title-font font-medium text-primary mb-1">মাসিক প্রকাশনা</h2>
                  <h1 className="title-font text-xl font-bold text-gray-900 mb-4">আল-হাদী ম্যাগাজিন (শাওয়াল সংখ্যা)</h1>

                  <Button className="cursor-pointer">
                    <Link href={'/'}>বিস্তারিত দেখুন</Link>
                  </Button>

                </div>

              </SlideIn>
            </div>
          ))}

        </div>

      </div>
    </section>
  )
}
