"use client";
import ZoomIn from "@/components/animation/ZoomIn";
import { CopySlash, GraduationCap, UserCheck, Users } from "lucide-react";



export default function Success() {
    return (
        <section className="text-gray-600 body-font bg-white py-8 sm:py-10">
            <div className="px-4 mx-auto max-w-6xl">

                <div className="flex flex-col text-center w-full mb-8">
                    <h1
                        className="sm:text-3xl text-2xl font-bold title-font mb-2 text-primary border-b-2 border-primary pb-1 inline-block mx-auto px-4">
                        জামিয়ার সাফল্য এক নজরে
                    </h1>
                    <p className=" mx-auto leading-relaxed text-gray-700 mt-2">গুরুত্বপূর্ণ পরিসংখ্যান এবং অর্জন এখানে তুলে ধরা হলো।</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 justify-center text-center">

                    <div className="col-span-1">
                        <ZoomIn

                            className="p-4 rounded-lg bg-gray-50 shadow-md hover:shadow-lg border-primary/30 border">
                            <Users className="mx-auto w-10 h-10 text-primary mb-2 mt-3" />
                            <h2 className="title-font font-extrabold text-2xl sm:text-3xl text-gray-900">২,২৩+</h2>
                            <p className="leading-relaxed text-gray-700 text-sm sm:text-base font-medium mt-1">ছাত্র সংখ্যা</p>
                        </ZoomIn>
                    </div>

                    <div className="col-span-1">
                        <ZoomIn

                            className="p-4 rounded-lg bg-gray-50 shadow-md hover:shadow-lg border-primary/30 border">
                            <GraduationCap className="mx-auto w-10 h-10 text-primary mb-2 mt-3" />
                            <h2 className="title-font font-extrabold text-2xl sm:text-3xl text-gray-900">১৩০+</h2>
                            <p className="leading-relaxed text-gray-700 text-sm sm:text-base font-medium mt-1">শিক্ষক</p>
                        </ZoomIn>
                    </div>

                    <div className="col-span-1">
                        <ZoomIn

                            className="p-4 rounded-lg bg-gray-50 shadow-md hover:shadow-lg border-primary/30 border">
                            <UserCheck className="mx-auto w-10 h-10 text-primary mb-2 mt-3" />
                            <h2 className="title-font font-extrabold text-2xl sm:text-3xl text-gray-900">৭,০০০+</h2>
                            <p className="leading-relaxed text-gray-700 text-sm sm:text-base font-medium mt-1">উত্তীর্ণ ছাত্র</p>
                        </ZoomIn>
                    </div>

                    <div className="col-span-1">
                        <ZoomIn

                            className="p-4 rounded-lg bg-gray-50 shadow-md hover:shadow-lg border-primary/30 border">
                            <CopySlash className="mx-auto w-10 h-10 text-primary mb-2 mt-3" />
                            <h2 className="title-font font-extrabold text-2xl sm:text-3xl text-gray-900">৮+</h2>
                            <p className="leading-relaxed text-gray-700 text-sm sm:text-base font-medium mt-1">বিভাগ</p>
                        </ZoomIn>
                    </div>

                </div>
            </div>
        </section>
    )
}
