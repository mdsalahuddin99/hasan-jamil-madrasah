import { Mail, Navigation, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-primary text-white pt-10">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10">

                    <div className="md:col-span-1 text-center md:text-left">
                        <div className="mb-4 flex justify-center md:justify-start">
                            <Image
                                width={120}
                                height={120}
                                src="/logo.png" alt="জামিয়া ইসলামিয়া লোগো" className="w-auto h-15" />
                        </div>

                        <h3 className="text-2xl font-bold mb-2 text-white">জামিয়া ইসলামিয়া</h3>
                        <p className="text-white text-sm mb-4">
                            ইসলামী শিক্ষার প্রসারে আমাদের দীর্ঘ পথচলা। জ্ঞান ও প্রজ্ঞার মাধ্যমে জাতি গঠনে আমরা বদ্ধপরিকর।
                        </p>
                    </div>

                    <div className="md:col-span-1 text-center md:text-left">
                        <h4 className="text-xl font-semibold mb-4 text-white">গুরুত্বপূর্ণ লিংক</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/about" className="text-white hover:text-white/70 transition duration-200 text-sm">আমাদের পরিচিতি</Link>
                            </li>

                            <li>
                                <Link href="/magazine" className="text-white hover:text-white/70 transition duration-200 text-sm">মাসিক পত্রিকা</Link>
                            </li>
                            <li>
                                <Link href="/magazine" className="text-white hover:text-white/70 transition duration-200 text-sm">ভর্তি প্রক্রিয়া</Link>
                            </li>
                            <li>
                                <Link href="/magazine" className="text-white hover:text-white/70 transition duration-200 text-sm">যোগাযোগ</Link>
                            </li>
                        </ul>
                    </div>

                    <div className="md:col-span-1 text-center md:text-left">
                        <h4 className="text-xl font-semibold mb-4 text-white">যোগাযোগ</h4>
                        <ul className="space-y-3 text-white text-sm">
                            <li className="flex items-start justify-center md:justify-start">
                                <Navigation className="w-4 mr-3" />
                                <span className="text-left">ঠিকানা: মঙ্গলখালী, (ওয়াটা কেমিক্যাল) মুড়াপাড়া, রূপগঞ্জ, নারায়ণগঞ্জ</span>
                            </li>
                            <li className="flex items-center justify-center md:justify-start">
                                <Phone className="w-4 mr-3" />
                                ফোন: <a href="tel:+8801309095631" className="font-english pl-2">+88 01309095631</a>
                            </li>
                            <li className="flex items-center justify-center md:justify-start">
                                <Mail className="w-4 mr-3" />
                                ইমেইল: <a href="mailto:rahmania.official1986@gmail.com" className="font-english pl-2">rahmania.official1986@gmail.com</a>
                            </li>
                        </ul>
                    </div>

                </div>
            </div>

            <div className="bg-gray-800 py-4 mt-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400 text-sm">
                    &copy; <span id="current-year">2025</span> জামিয়া ইসলামিয়া দারুল উলূম রূপগঞ্জ | Web Design  : <a className="font-english text-rose-700 underline" href=" https://www.linkedin.com/in/md-salah-uddin-dev" target="_blank"> Md Salah Uddin</a>
                </div>
            </div>
        </footer>
    )
}
