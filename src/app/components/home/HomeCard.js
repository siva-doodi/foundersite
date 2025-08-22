import React from "react";

const HomeCard=()=>{
    return(
        <>
            <section className="px-20 py-28 bg-[#f8fcff]">
                <p className="text-center font-bold text-lg">What We Are Doing</p>
                <div>
                    <h2 className="text-[42px] text-[#072366] block font-[800] text-center">We Are In A Mission To </h2>
                    <h2 className="text-[42px] text-[#072366] block font-[800] text-center">Help The Helpless</h2>
                </div>
                <div className="flex justify-center items-center gap-6 pt-6">
                    <div className="bg-white flex flex-col justify-center gap-6 items-center py-[85px] px-[22px] hover:bg-[#2C98A0] group">
                        <div className="flex  justify-center items-center bg-[#2C98A0] group-hover:bg-white w-[90px] h-[90px] rounded-[50%] text-white group-hover:text-[#57667e]">
                            HI
                        </div>
                        <h5 className="text-xl font-[700] group-hover:text-white">Clean Water</h5>
                        <p className="text-center text-[#57667e] text-base leading-[30px] group-hover:text-white">The sea freight service has grown conside rably in recent years. We spend timetting to know your processes to.</p>
                    </div>
                     <div className="bg-[#2C98A0] text-white flex flex-col justify-center gap-6 items-center py-[85px] px-[22px]  group">
                        <div className="flex justify-center items-center bg-white group-hover:bg-white w-[90px] h-[90px] rounded-[50%] text-[#57667e]">
                            HI
                        </div>
                        <h5 className="text-xl font-[700] text-white">Clean Water</h5>
                        <p className="text-center  text-base leading-[30px] text-white">The sea freight service has grown conside rably in recent years. We spend timetting to know your processes to.</p>
                    </div>
                     <div className="bg-white flex flex-col justify-center gap-6 items-center py-[85px] px-[22px] hover:bg-[#2C98A0] group">
                        <div className="flex justify-center items-center bg-[#2C98A0] group-hover:bg-white w-[90px] h-[90px] rounded-[50%] text-white group-hover:text-[#57667e]">
                            HI
                        </div>
                        <h5 className="text-xl font-[700] group-hover:text-white">Clean Water</h5>
                        <p className="text-center text-[#57667e] text-base leading-[30px] group-hover:text-white">The sea freight service has grown conside rably in recent years. We spend timetting to know your processes to.</p>
                    </div>
                </div>
            </section>
        </>
    )
}

export default HomeCard