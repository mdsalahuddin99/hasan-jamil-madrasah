
export default function Enroll() {
    return (
        <section className="text-gray-600 body-font py-16 sm:py-24 bg-gray-50">
            <div className=" px-4 sm:px-6 lg:px-8 mx-auto max-w-4xl  ">

                <div className="flex flex-col text-center w-full mb-12">
                    <h1 className="text-3xl sm:text-3xl font-extrabold title-font text-gray-900 border-b-4 border-primary pb-2 inline-block mx-auto px-4">
                        ভর্তি প্রক্রিয়ার ধাপসমূহ
                    </h1>
                    <p className="lg:w-2/3 mx-auto leading-relaxed text-base text-gray-600 mt-4">
                        জামিয়ায় নতুন শিক্ষার্থীর ভর্তি প্রক্রিয়া এই চারটি সহজ ধাপে সম্পন্ন হয়।
                    </p>

                </div>

                <div className="flex flex-wrap">

                    <div className="flex relative pt-10 pb-20 sm:items-center md:w-2/3 mx-auto">
                        <div className="h-full w-6 absolute inset-0 flex items-center justify-center">
                            <div className="h-full w-1 bg-primary pointer-events-none"></div>
                        </div>
                        <div className="shrink-0 w-6 h-6 rounded-full mt-10 sm:mt-0 inline-flex items-center justify-center bg-primary text-white relative z-10 title-font font-medium text-sm">১</div>

                        <div className="grow md:pl-8 pl-6 flex sm:items-center items-start flex-col sm:flex-row">
                            <div className="shrink-0 w-20 h-20 bg-sky-100 text-primary rounded-full inline-flex items-center justify-center shadow-lg">
                                <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-10 h-10" viewBox="0 0 24 24">
                                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                                </svg>
                            </div>
                            <div className="grow sm:pl-6 mt-4 sm:mt-0">
                                <h2 className="font-bold title-font text-gray-900 mb-1 text-xl">যোগ্যতা নির্ধারণ</h2>
                                <p className="leading-relaxed text-gray-700">শিক্ষার্থীর বয়স, পূর্ববর্তী শিক্ষা প্রতিষ্ঠানের সনদ ও চারিত্রিক সনদ যাচাই করা হয়। ইসলামিক অনুশাসন পালনে আগ্রহ একটি প্রধান শর্ত।</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex relative pb-20 sm:items-center md:w-2/3 mx-auto">
                        <div className="h-full w-6 absolute inset-0 flex items-center justify-center">
                            <div className="h-full w-1 bg-primary pointer-events-none"></div>
                        </div>
                        <div className="shrink-0 w-6 h-6 rounded-full mt-10 sm:mt-0 inline-flex items-center justify-center bg-primary text-white relative z-10 title-font font-medium text-sm">২</div>

                        <div className="grow md:pl-8 pl-6 flex sm:items-center items-start flex-col sm:flex-row">
                            <div className="shrink-0 w-20 h-20 bg-sky-100 text-primary rounded-full inline-flex items-center justify-center shadow-lg">
                                <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-10 h-10" viewBox="0 0 24 24">
                                    <path d="M13 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V9z"></path>
                                    <polyline points="13 2 13 9 20 9"></polyline>
                                </svg>
                            </div>
                            <div className="grow sm:pl-6 mt-4 sm:mt-0">
                                <h2 className="font-bold title-font text-gray-900 mb-1 text-xl">কাগজপত্র জমা</h2>
                                <p className="leading-relaxed text-gray-700">অভিভাবকের জাতীয় পরিচয়পত্র, জন্মনিবন্ধন সনদ, ও রঙিন ছবিসহ সকল প্রয়োজনীয় কাগজপত্র নির্ধারিত সময়ের মধ্যে জমা দিতে হবে।</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex relative pb-20 sm:items-center md:w-2/3 mx-auto">
                        <div className="h-full w-6 absolute inset-0 flex items-center justify-center">
                            <div className="h-full w-1 bg-primary pointer-events-none"></div>
                        </div>
                        <div className="shrink-0 w-6 h-6 rounded-full mt-10 sm:mt-0 inline-flex items-center justify-center bg-primary text-white relative z-10 title-font font-medium text-sm">৩</div>

                        <div className="grow md:pl-8 pl-6 flex sm:items-center items-start flex-col sm:flex-row">
                            <div className="shrink-0 w-20 h-20 bg-sky-100 text-primary rounded-full inline-flex items-center justify-center shadow-lg">
                                <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-10 h-10" viewBox="0 0 24 24">
                                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
                                </svg>

                            </div>
                            <div className="grow sm:pl-6 mt-4 sm:mt-0">
                                <h2 className="font-bold title-font text-gray-900 mb-1 text-xl">পরীক্ষায় অংশগ্রহণ</h2>
                                <p className="leading-relaxed text-gray-700">লিখিত ও মৌখিক উভয় পরীক্ষায় অংশগ্রহণ বাধ্যতামূলক। পরীক্ষার সময়সূচী: **১৫ই শাওয়াল**, সকাল ৯টা।</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex relative pb-10 sm:items-center md:w-2/3 mx-auto">
                        <div className="h-full w-6 absolute inset-0 flex items-center justify-center">
                            <div className="h-full w-1 bg-primary pointer-events-none"></div>
                        </div>
                        <div className="shrink-0 w-6 h-6 rounded-full mt-10 sm:mt-0 inline-flex items-center justify-center bg-primary text-white relative z-10 title-font font-medium text-sm">৪</div>

                        <div className="grow md:pl-8 pl-6 flex sm:items-center items-start flex-col sm:flex-row">
                            <div className="shrink-0 w-20 h-20 bg-sky-100 text-primary rounded-full inline-flex items-center justify-center shadow-lg">
                                <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-10 h-10" viewBox="0 0 24 24">
                                    <path d="M22 11.08V12a10 10 0 11-5.93-9.14"></path>
                                    <path d="M22 4L12 14.01l-3-3"></path>
                                </svg>
                            </div>
                            <div className="grow sm:pl-6 mt-4 sm:mt-0">
                                <h2 className="font-bold title-font text-gray-900 mb-1 text-xl">চূড়ান্ত ভর্তি ও ক্লাস শুরু</h2>
                                <p className="leading-relaxed text-gray-700">পরীক্ষার ফলাফল প্রকাশের পর (২০শে শাওয়াল) নির্বাচিত ছাত্ররা **১লা জিলকদ** থেকে **১০ই জিলকদ** এর মধ্যে চূড়ান্ত ভর্তি সম্পন্ন করবে।</p>
                            </div>
                        </div>
                    </div>
                    <div
                        className="mt-8 p-4 rounded-xl bg-sky-100 border border-sky-300 max-w-full mx-auto flex items-start">
                        <svg className="w-5 h-5 mr-3 text-primary shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd"
                                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                                clipRule="evenodd"></path>
                        </svg>
                        <p className="text-xs sm:text-sm font-medium text-primary">
                            <span className="font-bold">গুরুত্বপূর্ণ নোটিশ:</span> যেকোনো তথ্যের জন্য সরাসরি জামিয়া কার্যালয়ে
                            যোগাযোগ করুন।
                        </p>
                    </div>
                </div>
            </div >
        </section >
    )
}
