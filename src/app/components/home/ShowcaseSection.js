'use client';

import Image from 'next/image';

export default function ShowcaseSection() {
    return (
        <>
            <section className="w-full">
                <div className="grid grid-cols-1 md:grid-cols-3">
                    <div className="bg-black text-white p-10 flex flex-col justify-center">
                        <h2 className="text-3xl font-bold mb-4">About Last Chance</h2>
                        <p className="mb-6">
                            I'm a paragraph. Click here to add your own text and edit me.
                            It’s easy. Just click “Edit Text” or double click me to add your
                            own content.
                        </p>
                        <button className="border border-white px-5 py-2 hover:bg-white hover:text-black transition">
                            Learn More
                        </button>
                    </div>

                    {/* Image */}
                    <div className="relative w-full h-[400px] md:h-full">
                        <Image
                            src="/images/img1.jpg" // Replace with your image path
                            alt="Meerkat"
                            fill
                            className="object-cover"
                        />
                    </div>

                    {/* Right Text Card */}
                    <div className="bg-secondary-bg text-white p-10 flex flex-col justify-center">
                        <h2 className="text-3xl font-bold mb-4">Upcoming Projects to Fund</h2>
                        <p className="mb-6">
                            I'm a paragraph. Click here to add your own text and edit me.
                            It’s easy. Just click “Edit Text” or double click me to add your
                            own content.
                        </p>
                        <button className="border border-white px-5 py-2 hover:bg-white hover:text-blue-400 transition">
                            Support Us
                        </button>
                    </div>

                </div>
            </section>
            <section className="flex w-full min-h-[400px] md:min-h-[500px] lg:min-h-[400px]">

                {/* Left Image */}
                <div className="relative w-[40%]">
                    <Image
                        src="/images/img1.jpg"
                        alt="Lions"
                        fill
                        className="object-cover"
                        priority
                    />
                </div>

                {/* Right Content */}
                <div className="w-[60%] flex flex-col justify-center px-8 md:px-16 lg:px-20 py-12 bg-pink-600 text-white">
                    <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
                        HOW YOU <br /> CAN HELP
                    </h2>
                    <div className='flex gap-2 justify-between items-center w-[70%]'>
                        <p className="mt-6 mb-8  md:text-sm lg:w-[60%]">
                        I'm a paragraph. Click here to add your own text and edit me. Click
                        “Edit Text” or double click me.
                    </p>
                   <div>
                         <button className="border border-white px-2 py-2 text-sm font-medium hover:bg-white hover:text-orange-500 transition">
                        Act Now
                    </button>
                   </div>
                    </div>
                </div>
            </section>
        </>

    );
}
