import DivisionItem from "@/components/blocks/DivisionItem";
import IntroLeft from "@/components/blocks/IntroLeft";

type IDivision = {
    id: string;
    title: string;
    description: string;
}

const divisionsData: IDivision[] = [
    {
        id: "1",
        title: "মক্তব বিভাগ",
        description: "এ বিভাগে তাজবীদসহ কুরআন শিক্ষা, বাংলা, ইংরেজি, গণিত সহ প্রয়োজনীয় শিক্ষা দেওয়া হয়।"
    },
    {
        id: "2",
        title: "হিফজ বিভাগ",
        description: "হিফজুল কুরআন বিভাগ: মানসম্মত শিক্ষকদের মাধ্যমে ছাত্রদের মানসম্পন্ন হাফেজে কুরআন হিসেবে গড়ে তোলা হয়।"
    },
    {
        id: "3",
        title: "কিতাব বিভাগ",
        description: "এই বিভাগে প্রাথমিক (ইবতিদাইয়্যাহ) থেকে স্নাতকোত্তর (তাকমিল) পর্যন্ত ফিকহ, হাদীস, তাফসীরের উচ্চতর জ্ঞান দেওয়া হয়।"
    },
    {
        id: "4",
        title: "উচ্চতর গবেষণা বিভাগ",
        description: "এ বিভোগে ফিকহ ও বিভিন্ন মাসআলা মাসায়েল সম্পর্কে উচ্চতর গবেষনা করা হয়। এবং গবেষণা বিষয়ক বিভিন্ন কারিকুলাম শিক্ষা দেয়া হয়।"
    }
]

export default function Introduction() {
    return (
        <section className="text-gray-700 body-font bg-gray-50 py-5 sm:py-10">

            <div className="w-full py-4 px-4 md:max-w-6xl md:mx-auto md:px-0">

                <div className="flex flex-wrap">

                    <IntroLeft>
                        <h2 className="text-20 sm:text-3xl font-extrabold mb-3 border-b-4 border-sky pb-2 text-left">
                            জামিয়া ইসলামিয়া দারুল উলূম রূপগঞ্জ
                        </h2>
                        <p className="text-base leading-relaxed font-light mb-4 text-left">
                            **জামিয়া ইসলামিয়া দারুল উলূম রূপগঞ্জ** দেশের দ্বীনি শিক্ষাঙ্গনে একটি সুপরিচিত এবং অত্যন্ত নির্ভরযোগ্য
                            প্রতিষ্ঠান। এটি একটি ঐতিহ্যবাহী দ্বীনি শিক্ষা প্রতিষ্ঠান যা সুদীর্ঘ সময় ধরে জাতিকে সহীহ দ্বীনের পথে
                            দিশা দিচ্ছে এবং ইসলামী মূল্যবোধ রক্ষায় বলিষ্ঠ নেতৃত্ব প্রদানে বদ্ধপরিকর। **দারুল উলূম দেওবন্দের
                            সিলসিলাভুক্ত** আদর্শিক কেন্দ্র হিসেবে, জামিয়া সর্বদা আহলে সুন্নাত ওয়াল জামাআতের শিক্ষাকে অগ্রাধিকার
                            দেয়। প্রতিষ্ঠানটি তার শিক্ষাদান পদ্ধতি, কঠোর মানহাজ এবং নৈতিক প্রশিক্ষণের জন্য সর্বমহলে প্রশংসিত।।
                        </p>

                        <p className="text-base leading-relaxed font-light mb-4 text-left border-b pb-4">
                            জামিয়া তার সূচনা লগ্ন থেকেই বিশ্ববিখ্যাত মাদারে ইলমি **দারুল উলুম দেওবন্দের** নীতি ও আদর্শ অনুসরণ করে
                            আসছে। কুরআন ও সুন্নাহর সঠিক শিক্ষাদান এবং ইসলামী সংস্কৃতি সংরক্ষণ করাই এর প্রধান কাজ। এখানে
                            শিক্ষার্থীদের জাগতিক ও আধ্যাত্মিক উন্নতির জন্য বিশেষ যত্ন নেওয়া হয়।
                        </p>

                        <div className="mt-4 text-left">
                            <h3 className="text-xl font-bold mb-2">আমাদের লক্ষ্য ও উদ্দেশ্য:</h3>
                            <ul className="list-disc list-inside text-sm space-y-1">
                                <li>**ইলমে দ্বীনের হেফাজত:** আহকামে খোদাঈয়াদী ও সুন্নাতে নববি প্রতিষ্ঠার জন্য হক্কানি আলেম তৈরি করা।
                                </li>
                                <li>**আকাঈদের সংরক্ষণ:** আহলে সুন্নাত ওয়াল জামাআত ও ফিকহে হানাফীর সংরক্ষণ করা।</li>
                                <li>**আদর্শ নেতৃত্ব তৈরি:** ইসলামবিদ্বেষী ষড়যন্ত্রকারীদের মোকাবিলার জন্য যোগ্য আলেম ও দক্ষ সমাজ
                                    সংস্কারক তৈরি করা।</li>
                                <li>**শিক্ষা ও গবেষণা: ইসলামী শিক্ষা ও গবেষণার মান উন্নয়ন করা।</li>
                            </ul>
                        </div>
                        <button type="button"
                            className="text-white w-full bg-linear-to-r bg-primary/70 hover:bg-accent/60 hover:text-black transition cursor-pointer hover:bg-linear-to-br focus:ring-4 focus:outline-none focus:ring-sky-300 dark:focus:ring-sky-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 my-4"><a
                                href="/about">বিস্তারিত জানুন</a></button>
                    </IntroLeft>

                    <div className="flex flex-col flex-wrap lg:py-6 -mb-10 lg:w-1/2 lg:pl-12 lg:text-left text-center">

                        <h2 className="text-2xl sm:text-3xl font-extrabold title-font mb-6 text-primary lg:text-left text-center">
                            শিক্ষাক্রম ও বিভাগসমূহ
                        </h2>

                        {divisionsData.map(division => (

                            <DivisionItem key={division.id} division={division} />

                        ))}



                    </div>

                </div>
            </div>
        </section>
    )
}
