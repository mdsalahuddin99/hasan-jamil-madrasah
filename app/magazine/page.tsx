import SlideIn from "@/components/animation/SlideIn";
import ZoomIn from "@/components/animation/ZoomIn";
import { Button } from "@/components/ui/button";
import { ChevronRight, Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function MagazinePage() {
    return (
        <section className="py-0">

            <div className="text-center mb-12 p-6   bg-linear-to-br from-primary/80 via-primary/90 to-primary shadow-xl">
                <h1 className="text-3xl sm:text-5xl   text-white mb-2 tracking-tight">
                    ইসলামিক সাময়িকী: আল-হিদায়া
                </h1>
                <p className="text-2xl lg:text-md text-white ">বর্ষ: ২৫, সংখ্যা: ০৩</p>
                <p className="text-md text-white">জমাদিউল আউয়াল ১৪৪৬ | নভেম্বর ২০২৪</p>
            </div>
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">


                <h2 className="text-2xl font-bold text-gray-900 mb-8 border-b-2 border-primary pb-1 inline-block">
                    নির্বাচিত বিশেষ প্রবন্ধ
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">


                    <ZoomIn className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl border-l-4 border-primary/70">
                        <span className="text-sm font-bold text-primary mb-2 block uppercase">মাসআলা ও ফিকহ</span>
                        <Link href="#" className="block text-xl font-extrabold text-gray-900 hover:text-primary transition leading-snug">
                            তালাকের পর ইদ্দতকালীন খোরপোষের বিধান কী?
                        </Link>
                        <p className="text-sm text-gray-600 mt-3 line-clamp-3">
                            ফিকাহশাস্ত্রের আলোকে আমরা এই প্রবন্ধে তালাকপ্রাপ্ত নারীর ইদ্দতকালীন খোরপোষ এবং বাসস্থান নিয়ে বিস্তারিত আলোচনা করেছি।
                        </p>

                    </ZoomIn>



                    <ZoomIn className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl border-l-4 border-primary/70">
                        <span className="text-sm font-bold text-primary mb-2 block uppercase">তাফসীর ও হাদীস</span>
                        <Link href="#" className="block text-xl font-extrabold text-gray-900 hover:text-primary transition leading-snug">
                            সূরা নূরের আলোকে পর্দার গুরুত্ব ও তাৎপর্য
                        </Link>
                        <p className="text-sm text-gray-600 mt-3 line-clamp-3">
                            বর্তমান সমাজে পর্দার বিষয়ে নানা ভুল ধারণা রয়েছে। এই প্রবন্ধে কুরআন-হাদীসের আলোকে পর্দার সঠিক তাৎপর্য তুলে ধরা হয়েছে।
                        </p>

                    </ZoomIn>


                    <ZoomIn className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl border-l-4 border-primary/70">
                        <span className="text-sm font-bold text-primary mb-2 block uppercase">ইসলামের ইতিহাস</span>
                        <Link href="#" className="block text-xl font-extrabold text-gray-900 hover:text-primary transition leading-snug">
                            ইসলামের প্রথম সামরিক অভিযান: বদর যুদ্ধ
                        </Link>
                        <p className="text-sm text-gray-600 mt-3 line-clamp-3">
                            বদরের যুদ্ধ ছিল মুসলিম উম্মাহর জন্য একটি গুরুত্বপূর্ণ মোড়। এই প্রবন্ধে যুদ্ধের কারণ, ফলাফল ও শিক্ষা নিয়ে আলোচনা করা হয়েছে।
                        </p>

                    </ZoomIn>
                </div>


                <h3 className="text-2xl font-bold text-gray-900 mb-6 border-b-2 border-gray-400 pb-1">
                    চলতি মাসের অন্যান্য প্রবন্ধ
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">

                    <div className="space-y-6">
                        <SlideIn direction="up" className="pb-4 border-b border-dashed border-gray-300 hover:bg-white p-3 -mx-3 rounded-md">
                            <span className="text-xs font-semibold text-primary">শিক্ষা ও দাওয়াহ</span>
                            <a href="#" className="block text-lg font-bold text-gray-800 hover:text-primary transition mt-1">
                                আধুনিক শিক্ষাব্যবস্থায় মাদ্রাসার ছাত্রদের ভূমিকা
                            </a>
                            <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                                আমাদের সমাজের সামগ্রিক উন্নয়নে মাদ্রাসার শিক্ষার্থীদের অবদান অনস্বীকার্য।
                            </p>
                        </SlideIn>

                        <SlideIn direction="up" className="pb-4 border-b border-dashed border-gray-300 hover:bg-white p-3 -mx-3 rounded-md">
                            <span className="text-xs font-semibold text-primary">সাম্প্রতিক বিষয়</span>
                            <a href="#" className="block text-lg font-bold text-gray-800 hover:text-primary transition mt-1">
                                {`'আর্টিফিশিয়াল ইন্টেলিজেন্স' ও শরীয়তের দৃষ্টিভঙ্গি`}
                            </a>
                            <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                                প্রযুক্তির এই যুগে এআই (AI) এর ব্যবহার নিয়ে মুসলিম সমাজে নানা প্রশ্ন উঠেছে।
                            </p>
                        </SlideIn>

                        <SlideIn direction="up" className="pb-4 border-b border-dashed border-gray-300 hover:bg-white p-3 -mx-3 rounded-md">
                            <span className="text-xs font-semibold text-primary">স্বাস্থ্য ও শরীয়াহ</span>
                            <a href="#" className="block text-lg font-bold text-gray-800 hover:text-primary transition mt-1">
                                ইসলামের দৃষ্টিতে পরিষ্কার-পরিচ্ছন্নতা
                            </a>
                            <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                                পরিষ্কার-পরিচ্ছন্নতা ঈমানের অঙ্গ—এই মূলনীতিকে সামনে রেখে স্বাস্থ্যবিধি আলোচনা।
                            </p>
                        </SlideIn>
                        <SlideIn direction="up" className="pb-4 border-b border-dashed border-gray-300 hover:bg-white p-3 -mx-3 rounded-md">
                            <span className="text-xs font-semibold text-primary">স্বাস্থ্য ও শরীয়াহ</span>
                            <a href="#" className="block text-lg font-bold text-gray-800 hover:text-primary transition mt-1">
                                ইসলামের দৃষ্টিতে পরিষ্কার-পরিচ্ছন্নতা
                            </a>
                            <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                                পরিষ্কার-পরিচ্ছন্নতা ঈমানের অঙ্গ—এই মূলনীতিকে সামনে রেখে স্বাস্থ্যবিধি আলোচনা।
                            </p>
                        </SlideIn>

                        <SlideIn direction="up" className="pb-4 border-b border-dashed border-gray-300 hover:bg-white p-3 -mx-3 rounded-md">
                            <span className="text-xs font-semibold text-primary">জীবনযাপন</span>
                            <a href="#" className="block text-lg font-bold text-gray-800 hover:text-primary transition mt-1">
                                সালাতের মাধ্যমে মানসিক প্রশান্তি লাভের উপায়
                            </a>
                            <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                                দৈনন্দিন জীবনে আল্লাহর সাথে সংযোগ স্থাপনই পারে মানুষকে দুশ্চিন্তা থেকে মুক্তি দিতে।
                            </p>
                        </SlideIn>
                    </div>


                    <div className="space-y-6 mb-12 pb-12">
                        <SlideIn direction="up" className="pb-4 border-b border-dashed border-gray-300 hover:bg-white p-3 -mx-3 rounded-md">
                            <span className="text-xs font-semibold text-primary">নারী ও পরিবার</span>
                            <a href="#" className="block text-lg font-bold text-gray-800 hover:text-primary transition mt-1">
                                সন্তান প্রতিপালনে মায়ের করণীয়
                            </a>
                            <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                                সবচেয়ে বড় নেয়ামত হলো নেক সন্তান। তাদের সঠিকভাবে গড়ে তোলার জন্য মায়ের ভূমিকা মুখ্য।
                            </p>
                        </SlideIn>
                        <SlideIn direction="up" className="pb-4 border-b border-dashed border-gray-300 hover:bg-white p-3 -mx-3 rounded-md">
                            <span className="text-xs font-semibold text-primary">স্বাস্থ্য ও শরীয়াহ</span>
                            <a href="#" className="block text-lg font-bold text-gray-800 hover:text-primary transition mt-1">
                                ইসলামের দৃষ্টিতে পরিষ্কার-পরিচ্ছন্নতা
                            </a>
                            <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                                পরিষ্কার-পরিচ্ছন্নতা ঈমানের অঙ্গ—এই মূলনীতিকে সামনে রেখে স্বাস্থ্যবিধি আলোচনা।
                            </p>
                        </SlideIn>

                        <SlideIn direction="up" className="pb-4 border-b border-dashed border-gray-300 hover:bg-white p-3 -mx-3 rounded-md">
                            <span className="text-xs font-semibold text-primary">স্বাস্থ্য ও শরীয়াহ</span>
                            <a href="#" className="block text-lg font-bold text-gray-800 hover:text-primary transition mt-1">
                                ইসলামের দৃষ্টিতে পরিষ্কার-পরিচ্ছন্নতা
                            </a>
                            <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                                পরিষ্কার-পরিচ্ছন্নতা ঈমানের অঙ্গ—এই মূলনীতিকে সামনে রেখে স্বাস্থ্যবিধি আলোচনা।
                            </p>
                        </SlideIn>
                        <SlideIn direction="up" className="pb-4 border-b border-dashed border-gray-300 hover:bg-white p-3 -mx-3 rounded-md">
                            <span className="text-xs font-semibold text-primary">স্বাস্থ্য ও শরীয়াহ</span>
                            <a href="#" className="block text-lg font-bold text-gray-800 hover:text-primary transition mt-1">
                                ইসলামের দৃষ্টিতে পরিষ্কার-পরিচ্ছন্নতা
                            </a>
                            <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                                পরিষ্কার-পরিচ্ছন্নতা ঈমানের অঙ্গ—এই মূলনীতিকে সামনে রেখে স্বাস্থ্যবিধি আলোচনা।
                            </p>
                        </SlideIn>

                        <SlideIn direction="up" className="pb-4 border-b border-dashed border-gray-300 hover:bg-white p-3 -mx-3 rounded-md">
                            <span className="text-xs font-semibold text-primary">মুদ্রণ ও প্রকাশনা</span>
                            <a href="#" className="block text-lg font-bold text-gray-800 hover:text-primary transition mt-1">
                                ইসলামি বইয়ের মান ও প্রয়োজনীয়তা
                            </a>
                            <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                                আমাদের সমাজে ইসলামিক সাহিত্যের গুণগত মান ধরে রাখতে যা যা করণীয়।
                            </p>
                        </SlideIn>




                    </div>


                    <aside className="space-y-6 lg:border-l-3 lg:border-gray-300 ">

                        <div className="bg-white   p-6 text-center  ">
                            <h3 className="text-xl font-bold text-gray-900 mb-4">সংখ্যাটির প্রচ্ছদ</h3>
                            <div className="w-full max-w-xs mx-auto bg-gray-100 rounded-lg overflow-hidden border border-gray-300 shadow-md">
                                <Image
                                    src="/pdf/pdf01.jpg"
                                    alt="আল-হিদায়া প্রচ্ছদ"
                                    className="w-full h-auto object-cover rounded-md"
                                    width={0}
                                    height={0}
                                    sizes="100vw"
                                    loading="eager"
                                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                />
                            </div>
                            <div className="mt-4">
                                <Button
                                    className="inline-flex cursor-pointer items-center bg-primary text-white font-semibold py-2 px-4 rounded-md text-sm transition duration-300">
                                    <Download />
                                    PDF ডাউনলোড
                                </Button>
                            </div>
                        </div>


                        <div className="bg-white    mt-5 p-6    ">
                            <h3 className="text-xl font-bold text-gray-900 mb-4  border-b pb-2 flex justify-between items-center">
                                প্রসঙ্গসমূহ
                                <ChevronRight />
                            </h3>
                            <div className="flex flex-col-4 flex-wrap gap-2">
                                <a href="#" className="tag bg-gray-100 text-black text-sm font-medium px-3 py-2 rounded-[5px] hover:bg-primary/70 hover:text-white cursor-pointer transition">সীরাত</a>
                                <a href="#" className="tag bg-gray-100 text-black text-sm font-medium px-3 py-2 rounded-[5px] hover:bg-primary/70 hover:text-white cursor-pointer transition">ইসলামী অর্থনীতি</a>
                                <a href="#" className="tag bg-gray-100 text-black text-sm font-medium px-3 py-2 rounded-[5px] hover:bg-primary/70 hover:text-white cursor-pointer transition">নারী অধিকার</a>
                                <a href="#" className="tag bg-gray-100 text-black text-sm font-medium px-3 py-2 rounded-[5px] hover:bg-primary/70 hover:text-white cursor-pointer transition">দাওয়াত ও তাবলীগ</a>
                                <a href="#" className="tag bg-gray-100 text-black text-sm font-medium px-3 py-2 rounded-[5px] hover:bg-primary/70 hover:text-white cursor-pointer transition">সীরাত</a>
                                <a href="#" className="tag bg-gray-100 text-black text-sm font-medium px-3 py-2 rounded-[5px] hover:bg-primary/70 hover:text-white cursor-pointer transition">ইসলামী অর্থনীতি</a>
                                <a href="#" className="tag bg-gray-100 text-black text-sm font-medium px-3 py-2 rounded-[5px] hover:bg-primary/70 hover:text-white cursor-pointer transition">নারী অধিকার</a>
                                <a href="#" className="tag bg-gray-100 text-black text-sm font-medium px-3 py-2 rounded-[5px] hover:bg-primary/70 hover:text-white cursor-pointer transition">দাওয়াত ও তাবলীগ</a>

                            </div>

                        </div>


                        <div className="bg-white    p-6 ">
                            <h3 className="text-xl font-bold text-gray-900 mb-4 border-b pb-2 flex justify-between items-center">
                                সাম্প্রতিক সংখ্যা
                                <ChevronRight />
                            </h3>
                            <div className="grid grid-cols-3 gap-2">
                                <Link href="#" className="block hover:opacity-75 transition duration-300">
                                    <Image
                                        src="/pdf/pdf01.jpg"
                                        alt="image"
                                        width={0}
                                        height={0}
                                        sizes="100vw"
                                        loading="eager"
                                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                        className="w-full h-auto rounded-md shadow"
                                    />
                                </Link>
                                <Link href="#" className="block hover:opacity-75 transition duration-300">
                                    <Image
                                        src="/pdf/pdf01.jpg"
                                        alt="image"
                                        width={0}
                                        height={0}
                                        sizes="100vw"
                                        loading="eager"
                                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                        className="w-full h-auto rounded-md shadow"
                                    />
                                </Link>
                                <Link href="#" className="block hover:opacity-75 transition duration-300">
                                    <Image
                                        src="/pdf/pdf01.jpg"
                                        alt="image"
                                        width={0}
                                        height={0}
                                        sizes="100vw"
                                        loading="eager"
                                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                        className="w-full h-auto rounded-md shadow"
                                    />
                                </Link>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </section>
    )
}
