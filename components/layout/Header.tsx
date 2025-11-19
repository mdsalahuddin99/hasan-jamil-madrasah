import HeadTitle from "@/components/HeadTitle";
import Navbar from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Facebook, Mail, Phone, Youtube } from "lucide-react";
import Image from "next/image";

export default function Header() {
    return (
        <>
            {/* TopBar */}
            <div className="bg-primary text-white py-2 relative z-40 hidden md:block">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex w-full justify-center md:justify-between items-center text-sm">
                    <div className="flex w-full items-center flex-wrap justify-center md:justify-start">
                        <a
                            href="tel:+8801309095631"
                            className="flex items-center hover:opacity-80 transition duration-150 py-1 text-center md:w-auto"
                        >
                            <Phone className="w-4 mr-2" />
                            <span className="font-english">+88 01309095631</span>{" "}
                        </a>

                        <a
                            href="mailto:rahmania.official1986@gmail.com"
                            className="flex items-center group hover:opacity-80 transition duration-150 py-1 text-center md:w-auto md:border-l md:border-white/30 md:pl-6 md:ml-6"
                        >
                            <Mail className="w-4 mr-2" />
                            <span className="font-english">official1986@gmail.com</span>
                        </a>

                        <div className="ml-auto flex gap-x-2">
                            <Button variant="outline" className="w-8 h-8 rounded flex justify-center items-center bg-transparent cursor-pointer">
                                <Facebook className="w-6" />
                            </Button>
                            <Button variant="outline" className="w-8 h-8 rounded flex justify-center items-center bg-transparent cursor-pointer">
                                <Youtube className="w-6" />
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
            {/* Navbar */}

            <section className="w-full py-4 px-2 md:max-w-6xl md:mx-auto md:px-0">
                <HeadTitle title="শায়খ হাসান জামিল হাফিঃ কর্তৃক প্রতিষ্ঠিত ও পরিচালিত" />
                <Image
                    src="/hero-photo.png"
                    alt=""
                    width={0}
                    height={0}
                    sizes="100vw"
                    loading="eager"
                    style={{ width: "100%", height: "auto" }}
                />
            </section>

            <Navbar />
        </>
    );
}
