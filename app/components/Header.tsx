'use client'
import Image from "next/image";
import { ChevronDown, SquareArrowUpRight } from "lucide-react";
import rockstart_logo from "@/images/rockstart_logo.png";
import list from "@/images/list.png";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useCurrentHash } from "@/hooks/useCurrentHash";
import Link from "next/link";

const links = [
    { name: "Games", href: "/games", icon: ChevronDown },
    { name: "Home", href: "/" },
    { name: "Videos", href: "/videos" },
    { name: "APK Download", href: "/apk-download" },
    { name: "Store", href: "/store", icon: SquareArrowUpRight },
    { name: "Support", href: "/support", icon: SquareArrowUpRight },
];

export default function Header() {
    const { currentHash } = useCurrentHash();
    const [isShowHeaderMobile, setIsShowHeaderMobile] = useState(false)

    return (
        <header className="flex justify-between items-center sm:py-3 p-1 py-2 text-white z-[9999] bg-black lg:pr-5 relative">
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
                                href={item.name.toLowerCase() === 'support' ? 'mailto:google.com' : '#' + item.href}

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
            <Button className="border-solid border-2 border-[#7A3084] bg-transparent py-5 pl-6 pr-4 text-[#F9F9F9] font-semibold text-[17px] rounded-sm lg:hidden max-[500px]:text-xs ">
                {/* For APK */}
                <a href="#" download={'./file.svg'}>
                    Download GTA 6 APK
                </a>
            </Button>
            <section className="flex gap-2 items-center">
                <Button className="border-solid border-2 border-[#7A3084] py-5 bg-transparent pl-6 pr-4 text-[#F9F9F9] font-semibold text-[17px] rounded-sm max-lg:hidden">
                    {/* For APK */}
                    <a href="#" download={'./file.svg'}>
                        Download GTA 6 APK
                    </a>
                </Button>
                <Image
                    className="sm:hidden"
                    onClick={() => setIsShowHeaderMobile(!isShowHeaderMobile)}
                    src={list}
                    width={70}
                    height={70}
                    alt="list icon"
                />
            </section>
            {isShowHeaderMobile ?
                <div className="fixed bg-black w-[97%] top-21 left-1/2 -translate-x-1/2 z-999999999999 p-4 border-2  m-1 border-[#A33BA5] ">
                    {links.map((item) => {
                        const Icon = item.icon;
                        return (
                            <a
                                key={item.href}
                                href={item.name.toLowerCase() === 'support' ? 'mailto:google.com' : '#' + item.href}
                                onClick={() => setIsShowHeaderMobile(!isShowHeaderMobile)}

                                className={`flex items-center gap-1 hover:text-gray-400 mb-1 ${currentHash === item.href.split('/').filter(Boolean).pop() ? 'text-purple-500' : 'text-white'
                                    }`}
                            >
                                {item.name.toUpperCase()}
                                {Icon && <Icon size={16} />}
                            </a>
                        );
                    })}
                </div>
                : null}
        </header>
    );
}
