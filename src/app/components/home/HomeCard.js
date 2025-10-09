import React from "react";
import Text from "../ui/Text";
const HomeCard = () => {
    return (
        <>
            <section className="px-20 py-28 bg-[#f8fcff] text-center">
                <Text variant="span">
                    What We Are Doing
                </Text>
                <div className="text-center pt-2">
                    <Text variant="h2">
                        We Are In A Mission To
                    </Text>
                    <Text variant="h2">
                        Help The Helpless
                    </Text>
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