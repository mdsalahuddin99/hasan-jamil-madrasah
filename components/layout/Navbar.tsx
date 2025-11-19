"use client";

import { Button } from "@/components/ui/button";
import { ChevronDown, Facebook, Menu, X, Youtube } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

type IMenu = {
    title: string;
    href: string;
    submenu?: IMenu[];
}

const mainMenu: IMenu[] = [
    {
        title: "মূল পাতা",
        href: "/"
    },
    {
        title: "আমাদের পরিচিতি",
        href: "/about",
    },
    {
        title: "ফটো গ্যালারি",
        href: "/photo-gallery"
    },
    {
        title: "ভিডিও গ্যালারি",
        href: "/video-gallery"
    },
    {
        title: "মাসিক পত্রিকা",
        href: "/magazine"
    },
    {
        title: "যোগাযোগ",
        href: "/"
    },
];

export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <>
            <div className="bg-primary py-3 hidden md:flex justify-center">
                <ul className="flex gap-x-3">
                    {mainMenu.map((item, index) => (
                        <li
                            key={index}
                            className="text-white relative group"
                        >
                            <Link
                                className="group-hover:bg-white/80 group-hover:text-primary px-3 py-1.5 rounded-md font-semibold flex"
                                href={item.href}
                            >
                                {item.title}
                                {item.submenu && item.submenu.length > 0 &&
                                    <ChevronDown className="block w-4 ml-1" />
                                }
                            </Link>

                            {item.submenu && item.submenu.length > 0 && (
                                <ul
                                    className="flex gap-x-5 flex-col bg-primary rounded-lg overflow-hidden absolute z-999 left-0 top-full min-w-40 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300"
                                >
                                    {item.submenu.map((item2, index2) => (
                                        <li key={index2}>
                                            <Link
                                                className="text-white px-4 py-3 hover:bg-white/20 block font-semibold"
                                                href={item2.href}
                                            >
                                                {item2.title}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="bg-primary py-3 md:hidden">
                <div className="flex justify-center flex-wrap items-center container px-6 mx-auto">
                    <div onClick={() => setOpen(!open)}>
                        {open ?
                            <X className="w-7 h-7 text-white" />
                            :
                            <Menu className="w-7 h-7 text-white" />
                        }
                    </div>
                    <div className="ml-auto flex gap-x-2">
                        <Button variant="outline" className="w-8 h-8 rounded flex justify-center items-center bg-transparent cursor-pointer">
                            <Facebook className="w-6 text-white" />
                        </Button>
                        <Button variant="outline" className="w-8 h-8 rounded flex justify-center items-center bg-transparent cursor-pointer">
                            <Youtube className="w-6 text-white" />
                        </Button>
                    </div>
                    {open &&
                        <ul className="flex gap-x-3 w-full flex-col bg-[#0069a8] p-4 my-4">
                            {mainMenu.map((item, index) => (
                                <li
                                    key={index}
                                    className="text-white group"
                                >
                                    <Link
                                        className="py-1.5 rounded-md text-lg font-medium flex justify-between"
                                        href={item.href}
                                    >
                                        {item.title}
                                        {item.submenu && item.submenu.length > 0 &&
                                            <ChevronDown className="block w-4 ml-1 mr-2" />
                                        }
                                    </Link>

                                    {item.submenu && item.submenu.length > 0 && (
                                        <ul
                                            className="flex gap-x-5 mb-2 flex-col bg-primary overflow-hidden transition-all duration-300"
                                        >
                                            {item.submenu.map((item2, index2) => (
                                                <li key={index2}>
                                                    <Link
                                                        className="text-white px-4 py-3 block font-semibold"
                                                        href={item2.href}
                                                    >
                                                        {item2.title}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </li>
                            ))}
                        </ul>
                    }
                </div>
            </div>
        </>
    )
}
