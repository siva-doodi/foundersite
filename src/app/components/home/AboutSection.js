import React from "react";
import Image from 'next/image';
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
                        <p className=" text-[#57667e] text-base leading-[30px] group-hover:text-white mt-2">Lorem ipsum dolor sit amet, consectetur adipisicing elit,mod tempor incididunt ut labore et dolore magna aliqua.
                            Utnixm, quis nostrud exercitation ullamc. <br /><br />
                            Lorem ipvsum dolor sit amext, consectetur adipisicing elit, smod tempor incididunt ut labore et dolore.
                        </p>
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