'use client'
import Image from "next/image";
import { ChevronDown, SquareArrowUpRight } from "lucide-react";
import rockstart_logo from "@/images/rockstart_logo.png";
import list from "@/images/list.png";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { useCurrentHash } from "@/hooks/useCurrentHash";

const links = [
    { name: "Games", href: "/games", icon: ChevronDown },
    { name: "Home", href: "/" },
    { name: "Videos", href: "/videos" },
    { name: "APK Download", href: "/apk-download" },
    { name: "Store", href: "/store", icon: SquareArrowUpRight },
    { name: "Support", href: "/support", icon: SquareArrowUpRight },
];

export default function Header() {
    const  {currentHash}= useCurrentHash()
    return (
        <header className="flex justify-between items-center sm:py-3 p-1 py-3 text-white z-[9999] bg-black">
            <div className="flex items-center gap-5">
                <Image
                    src={rockstart_logo}
                    width={100}
                    height={100}
                    alt="Rockstar Logo"
                    className="max-[400px]:w-[70px] object-contain"
                />
         <nav className="lg:flex hidden gap-4 items-center">
            {links.map((item) => {
                const Icon = item.icon;
                return (
                    <a
                        key={item.href}
                        href={'#' + item.href}
                        className={`flex items-center gap-1 hover:text-gray-400 ${currentHash === item.href.split('/').filter(Boolean).pop() ? 'text-purple-500' : 'text-white'
                            }`}
                    >
                        {item.name.toUpperCase()}
                        {Icon && <Icon size={16} />}
                    </a>
                );
            })}
        </nav>
            </div>
            <Button className="border-solid border-2 border-[#7A3084] bg-transparent py-5 pl-6 pr-4 text-[#F9F9F9] font-semibold text-[17px] rounded-sm lg:hidden">
                Download GTA 6 APK
            </Button>
            <section className="flex gap-2 items-center">
                <Button className="border-solid border-2 border-[#7A3084] py-5 bg-transparent pl-6 pr-4 text-[#F9F9F9] font-semibold text-[17px] rounded-sm max-lg:hidden">
                    Download GTA 6 APK
                </Button>
                <Image
                    src={list}
                    width={40}
                    height={40}
                    alt="list icon"
                    className="max-[400px]:w-[50px]"
                />
            </section>
        </header>
    );
}
