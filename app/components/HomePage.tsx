import { Button } from '@/components/ui/button'
import gta_logo from '@/images/20260623_010548.png'
import Image, { StaticImageData } from 'next/image'
import andriod from '@/images/android.png'
import windows from '@/images/b2738e40d6c7dfa7204979d101fbea54f6e6090a.png'
import icon1 from '@/images/ChatGPT Image Jun 19, 2026, 03_22_50 PM.png'
import t1 from '@/images/trailer1.png'
import t2 from '@/images/trailer2.png'
import t3 from '@/images/trailer3.png'
import t4 from '@/images/trailer4.png'
import arrow from "@/images/arrow.png"
import phone from '@/images/ChatGPT Image Jun 19, 2026, 03_23_31 PM.png'
import car from '@/images/ChatGPT Image Jun 19, 2026, 03_22_37 PM.png'
import game from '@/images/ChatGPT Image Jun 19, 2026, 03_22_43 PM.png'
import { ChevronRight } from 'lucide-react'
import { useCurrentHash } from '@/hooks/useCurrentHash'
import PopupWrapper from './PopupWrapper'
import { Dialog, DialogContent, DialogOverlay, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { useState } from 'react'
import rp from "@/images/d957c027260bdd68f7b4a9ed0bac25a28d0d5310.png"
const HomePage = () => {
    const { currentHash } = useCurrentHash()
    console.log(currentHash);
    return (
        <section className='relative bg-white z-99'>
            <div className='sm:px-10 px-3 text-white absolute w-full top-0 z-9999 '>
                <div className="flex flex-col gap-2">
                    <Image
                        src={gta_logo}
                        width={220}
                        height={130}
                        alt="gta6 Logo"
                        className="max-sm:w-62.5 relative -left-5 object-contain"
                    />
                    {['videos', "#", "", 'games'].includes(currentHash) ? <HomeContent /> : currentHash === 'apk-download' ? <>
                        {/* @ts-ignore */}
                        <PopupWrapper classname='text-[#F9F9F9] opacity-90 max-sm:w-[95%] max-sm:top-70 max-sm:overflow-y-scroll max-sm:h-[70vh] max-sm:text-sm'>
                            <h3 className='text-center font-semibold text-lg mb-3 sm:text-[21px]'>GTA 6 Android APK Download For Android & PC</h3>
                            <p>Looking for the latest GTA 6 Android APK download? Welcome to the ultimate destination for GTA 6 Android APK enthusiasts. Here you can discover everything about GTA 6 APK, including gameplay features, graphics, installation guides, and Android compatibility.</p>
                            <section>
                                <h2>Download GTA 6 Android APK</h2>
                                <p>GTA 6 Android APK brings players into a massive open-world environment inspired by Vice City. With stunning visuals, immersive missions, and next-generation gameplay mechanics, GTA 6 APK delivers an exciting gaming experience for Android and PC users.</p>
                            </section>
                            <section>
                                <h2>GTA 6 APK Features</h2>
                                <ul className='my-2'>
                                    <li className='list-disc ml-8'>Open World Vice City Exploration</li>
                                    <li className='list-disc ml-8'>High-Quality HD Graphics</li>
                                    <li className='list-disc ml-8'>Smooth Android Performance</li>
                                    <li className='list-disc ml-8'>Immersive Story Missions</li>
                                    <li className='list-disc ml-8'>Realistic Vehicles and Environments</li>
                                    <li className='list-disc ml-8'>Optimized Gameplay for Mobile Devices</li>
                                </ul>
                            </section>

                            <section>
                                <h2>How To Install GTA 6 APK</h2>
                                <p>Downloading and installing GTA 6 Android APK is simple. After downloading the APK file, enable installation from unknown sources on your Android device, complete the installation process, and launch the game to begin your adventure.</p>
                            </section>

                            <section>
                                <h2>Why Choose GTA 6 Android APK?</h2>
                                <p>GTA 6 Android APK offers an exciting open-world experience with improved graphics, dynamic gameplay, and enhanced performance. Whether you enjoy exploration, missions, vehicles, or action-packed gameplay, GTA 6 APK provides endless entertainment.</p>
                            </section>

                            <section>
                                <h2>GTA 6 Mobile System Requirements</h2>
                                <p>To enjoy GTA 6 Android APK smoothly, it is recommended to use a modern Android device with sufficient storage space, updated software, and stable performance capabilities.</p>
                            </section>

                            <section>
                                <h2>Final Words</h2>
                                <p>GTA 6 Android APK continues to attract players worldwide thanks to its immersive gameplay, detailed world design, and exciting missions. Download GTA 6 Android APK today and experience one of the most anticipated open-world gaming adventures available for Android and PC users.</p>
                            </section>
                        </PopupWrapper>
                    </> : currentHash === 'store'
                        ?
                        // @ts-ignore
                        <PopupWrapper classname='text-[#F9F9F9] opacity-90 max-sm:w-[95%] max-sm:top-70 max-sm:overflow-y-scroll max-sm:h-[70vh] max-sm:text-sm'>
                            <h3 className='text-center font-semibold text-lg mb-3 sm:text-[21px]'>GTA 6 Android APK</h3>

                            <p>GTA 6 Android APK is one of the most searched gaming topics among mobile players worldwide. Fans are eager to experience the next generation of open-world gameplay inspired by Vice City, advanced graphics, and immersive missions directly on Android devices and PC.</p>

                            <section>
                                <h2 className='font-semibold text-base my-2 sm:text-lg'>What Is GTA 6 Android APK?</h2>
                                <p>GTA 6 Android APK refers to the Android version associated with GTA 6 content, guides, updates, and mobile gaming experiences inspired by the Grand Theft Auto universe. Players are constantly searching for GTA 6 APK download options, installation guides, and gameplay information for Android and PC platforms.</p>
                            </section>

                            <section>
                                <h2 className='font-semibold text-base my-2 sm:text-lg'>GTA 6 APK Features</h2>
                                <p>GTA 6 Android APK is popular because players are looking for:</p>
                                <ul className='my-2'>
                                    <li className='list-disc ml-8'>Open World Exploration</li>
                                    <li className='list-disc ml-8'>Vice City Inspired Environment</li>
                                    <li className='list-disc ml-8'>Realistic Vehicles</li>
                                    <li className='list-disc ml-8'>HD Graphics</li>
                                    <li className='list-disc ml-8'>Dynamic Missions</li>
                                    <li className='list-disc ml-8'>Mobile-Friendly Gameplay</li>
                                    <li className='list-disc ml-8'>Fast Performance</li>
                                    <li className='list-disc ml-8'>Android & PC Compatibility</li>
                                </ul>
                            </section>

                            <section>
                                <h2 className='font-semibold text-base my-2 sm:text-lg'>Why Players Search For GTA 6 Android APK</h2>
                                <p>The popularity of GTA 6 Android APK continues to grow because users want a mobile gaming experience that delivers action, freedom, and a detailed open world. Search interest for GTA 6 APK, GTA 6 Mobile, and GTA 6 Android Download remains high among fans of open-world games.</p>
                            </section>

                            <section>
                                <h2 className='font-semibold text-base my-2 sm:text-lg'>GTA 6 Android APK Installation Guide</h2>
                                <p>Installing GTA 6 Android APK is simple. Users typically download the APK package, enable installation permissions on Android devices, complete the setup process, and enjoy a smooth gaming experience.</p>
                            </section>

                            <section>
                                <h2 className='font-semibold text-base my-2 sm:text-lg'>GTA 6 Mobile System Requirements</h2>
                                <p>For the best experience, players should use a modern Android smartphone with sufficient RAM, storage space, and updated software to ensure smooth gameplay and improved graphics performance.</p>
                            </section>

                            <section>
                                <h2 className='font-semibold text-base my-2 sm:text-lg'>Final Thoughts</h2>
                                <p>GTA 6 Android APK remains one of the most popular search terms among gaming enthusiasts. Whether you are looking for GTA 6 APK information, gameplay details, Android compatibility, or installation guidance, staying updated with the latest GTA 6 Android APK news helps you enjoy the best possible gaming experience.</p>
                            </section>
                        </PopupWrapper> : null
                    }

                </div>
            </div>
        </section>
    )
}

export default HomePage


interface Props {
    title: string;
    icon: StaticImageData;
    desc: string;
}
export function GameInfo({ desc, icon, title }: Props) {
    return (
        <div className='flex gap-2 items-center relative -left-9'>
            <Image
                src={icon.src}
                width={100}
                height={100}
                alt="gta6 Logo"
                className='object-cover '
            />
            <div className="flex flex-col gap-1 relative -left-7 items-center">
                <h5 className='font-semibold text-[12px]'> {title} </h5>
                <p className='font-semibold text-[10px] text-[#F9F9F9] opacity-50'> {desc} </p>
            </div>
        </div>
    )
}

export function HomeContent() {
    const [currentTrailer, setCurrentTrailer] = useState(0)
    return <>
        <small className='text-[#A33BA5] text-sm'>ANDROID & PC</small>
        <h2 className='text-3xl font-bold whitespace-nowrap leading-9' >GTA 6 ANDROID APK
            <br />
            DOWNLOAD FOR
            <br />
            ANDROID & PC</h2>
        <h4 className='text-sm sm:text-[19px] my-1 sm:mt-3 '>Welcome to Leonida.</h4>
        <p className='text-[#F9F9F9] text-sm sm:text-[19px] sm:mt-5 opacity-50'>Download GTA 6 Android APK latest version for Android and PC. <br />
            Experience open world gameplay, next-gen graphics,
            <br />
            Vice City exploration and immersive missions.</p>
        <div className="flex max-sm:flex-col max-sm:gap-2 gap-5 sm:items-center mt-5 w-fit">
            <a
                href="#" download={'./file.svg'}>

                <Button
                    className="w-full bg-linear-to-r from-[#8C2D97] to-[#F87810] text-white border-0 hover:opacity-90 flex gap-5 sm:w-fit sm:pr-8.75 py-6 font-bold text-sm rounded-sm"
                >
                    <Image
                        src={andriod.src}
                        width={60}
                        height={75}
                        alt="gta6 Logo"
                    />

                    DOWNLOAD GTA 6 APK
                    <Image
                        src={arrow.src}
                        width={40}
                        height={75}
                        alt="gta6 Logo"
                        className='rotate-270 sm:hidden relative max-sm:-left-3'
                    />
                </Button>

            </a>
            <a
                href="#" download={'./vercel.svg'}>

                <Button
                    className="w-full border-[#8C2D97] border-2 text-white hover:opacity-90 flex gap-2 sm:w-fit pr-8.75 py-6 font-bold text-sm rounded-sm bg-transparent"
                >
                    <Image
                        src={windows.src}
                        width={60}
                        height={75}
                        className='relative max-sm:-left-4'
                        alt="gta6 Logo"
                    />
                    DOWNLOAD GTA 6 PC
                    <Image
                        src={arrow.src}
                        width={40}
                        height={75}
                        alt="gta6 Logo"
                        className='rotate-270 sm:hidden relative max-sm:left-3'
                    />
                </Button>
            </a>

        </div>
        <div className="flex sm:gap-2 items-center max-sm:flex-wrap">
            {[
                { title: 'mObiLe & pc', img: phone, desc: "AVAILABLE" },
                { title: 'OPEN WORLD', img: icon1, desc: "EXPLORATION" },
                { title: 'NEXT GEN', img: car, desc: "GRAPHICS" },
                { title: 'IMMERSIVE', img: game, desc: "EXPLORATION" },
            ].map(el => (
                <GameInfo title={el.title.toUpperCase()} desc={el.desc} icon={el.img} />
            ))}
        </div>
        <section className='sm:hidden flex items-center justify-between h-fit'>
            <h3>Explore Vice City</h3>

            <span className='flex uppercase text-[#A33BA5]'>view all
                <ChevronRight />
            </span>

        </section>

        <section
            id="videos"
            className="flex gap-4 mt-4 max-lg:overflow-x-scroll"
        >
            {[t1, t2, t3, t4].map((el, index) => (
                <Dialog key={index} >
                    <DialogTrigger>
                        <Image
                            src={el.src}
                            alt={`preview-${index}`}
                            width={280}
                            height={160}
                            className="cursor-pointer min-w-70 rounded-xl transition-all duration-300 sm:hover:scale-105 hover:shadow-[0_0_25px_#A33BA5]"
                        />
                    </DialogTrigger>
                    <DialogOverlay />
                    <DialogContent className={'fixed z-99999 bg-black text-white top-100'}>
                        <DialogTitle className='h-fit'> Trailer #{++index} </DialogTitle>
                        <section>
                            {/* @ts-ignore */}
                            <iframe width="220" height="270" className='w-full' src={['https://www.youtube.com/embed/QdBZY2fkU-0?si=uaFIyeClAw-p8dZu', 'https://www.youtube.com/embed/VQRLujxTm3c?si=F7QGoXs0kPFINGwZ'][currentTrailer]} title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                            <h3 className='text-lg'>Watch more</h3>
                            <div className="flex gap-2 mt-4">
                                {[t1, t2, t3].filter(item => item.src !== el.src).map((img, i) => (
                                    <Image
                                        onClick={() => setCurrentTrailer(i)}
                                        src={img.src}
                                        alt={`preview-${index}`}
                                        width={100}
                                        height={45}
                                        className="cursor-pointer rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_#A33BA5]"
                                    />
                                ))}
                            </div>
                        </section>
                    </DialogContent>
                </Dialog>
            ))}
        </section>
        <div className="flex gap-2 mt-5">
            <Image width={100} height={200} alt='rp_logo' src={rp.src} className='max-[500px]:w-15' />
            <h4 className='text-[#F9F9F9] opacity-50 max-w-90 font-semibold max-sm:text-xs text-sm mt-5'>
                © 2026 GTA 6 ANDROID APK.
                GTA 6 ANDROID APK DOWNLOAD FOR ANDROID,
                PC AND MOBILE DEVICES. EXPLORE VICE CITY,
                ENJOY NEXT-GEN GRAPHICS, OPEN WORLD MISSIONS
                AND THE LATEST GTA 6 APK VERSION.
            </h4>
        </div>
    </>
}