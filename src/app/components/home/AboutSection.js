import React from "react";
import Image from 'next/image';
import Text from "../ui/Text";
const AboutSection = () => {
    return (
        <>
            <section className="px-20 py-28 ">
                <div className="flex gap-6">
                    <div className="w-full ">
                        <span className="text-[#09cc7f] text-[18px] font-[700] ">About our foundetion</span>
                        <h2 className="w-[90%]  text-[48px] text-[#072366] font-[800] p-0">
                            We Are In A Mission To Help Helpless
                        </h2>
                        <Text variant="p">
                                Lorem ipvsum dolor sit amext, consectetur adipisicing elit, smod tempor incididunt ut labore et dolore.
                        </Text>
                        <button className="py-4 px-12 bg-[#09cc7f] text-white font-[500] mt-2">About Us</button>
                    </div>
                    <div className="w-full">
                        <Image
                            src="/images/Heroimg.png"
                            alt="Animation"
                            width={400}
                            height={400}
                            className="w-full max-w-md rounded-3xl"
                        />
                    </div>
                </div>
            </section>
        </>
    )
}

export default AboutSection;