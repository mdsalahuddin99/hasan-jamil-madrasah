import Link from 'next/link';

export default function SectionTitle({ title, href }: { title: string; href?: string }) {
    return (
        <div className="flex flex-wrap w-full sm:mb-10  justify-between items-center">
            <h1
                className="sm:text-3xl mb-4 md:mb-0 font-extrabold title-font text-primary  border-l-3 border-primary pl-3">
                {title}
            </h1>

            {href &&
                <button type="button" className="text-white bg-linear-to-r from-primary/80 to-primary hover:bg-linear-to-b font-medium rounded-lg text-sm px-3 py-1.5 md:px-5 md:py-2.5 text-center me-2 mb-2 text-[16px] cursor-pointer">
                    <Link href={href}>আরো দেখুন</Link>
                </button>

            }

        </div>
    )
}
