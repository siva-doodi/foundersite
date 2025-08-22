import React from "react";

const CardCategories=()=>{
    return(
        <>
            <section className="px-20 py-28 bg-[#f8fcff]">
                <p className="text-center font-bold text-lg">What We Are Doing</p>
                <div>
                    <h2 className="text-[42px] text-[#072366] block font-[800] text-center">Explore our latest causes  </h2>
                    <h2 className="text-[42px] text-[#072366] block font-[800] text-center">that we works</h2>
                </div>
                <div className="flex justify-content-center gap-6 items-center pt-4">
                    <div className="w-full    bg-white overflow-hidden  transition duration-300">
                        <img
                            src="https://images.pexels.com/photos/2343157/pexels-photo-2343157.jpeg?auto=compress&cs=tinysrgb&h=3500" // 👉 Replace with your image in public folder
                            alt="Card Image"
                            className="w-full h-48 object-cover"
                        />

                        <div className="px-4 space-y-2 pt-6 ">
                            <h3 className="text-lg font-semibold text-gray-800">
                                Providing Healthy Food For The Children
                            </h3>
                            <div className="flex justify-between items-center pb-8">
                                <p className="  text-[11px]">Raised:<span className="text-sm text-[400] text-gray-500">July 30, 2025</span></p>
                                <p className="text-sky-700 font-bold text-base ">Goal:<span className="text-sm text-[400] text-gray-500">₹ 1,500</span></p>
                            </div>
                        </div>
                    </div>
                    <div className="w-full    bg-white overflow-hidden  transition duration-300">
                        <img
                            src="https://images.pexels.com/photos/2343157/pexels-photo-2343157.jpeg?auto=compress&cs=tinysrgb&h=3500" // 👉 Replace with your image in public folder
                            alt="Card Image"
                            className="w-full h-48 object-cover"
                        />

                        <div className="px-4 space-y-2 pt-6 ">
                            <h3 className="text-lg font-semibold text-gray-800">
                                Providing Healthy Food For The Children
                            </h3>
                            <div className="flex justify-between items-center pb-8">
                                <p className="  text-[11px]">Raised:<span className="text-sm text-[400] text-gray-500">July 30, 2025</span></p>
                                <p className="text-sky-700 font-bold text-base ">Goal:<span className="text-sm text-[400] text-gray-500">₹ 1,500</span></p>
                            </div>
                        </div>
                    </div>
                    <div className="w-full    bg-white overflow-hidden  transition duration-300">
                        <img
                            src="https://images.pexels.com/photos/2343157/pexels-photo-2343157.jpeg?auto=compress&cs=tinysrgb&h=3500" // 👉 Replace with your image in public folder
                            alt="Card Image"
                            className="w-full h-48 object-cover"
                        />

                        <div className="px-4 space-y-2 pt-6 ">
                            <h3 className="text-lg font-semibold text-gray-800">
                                Providing Healthy Food For The Children
                            </h3>
                            <div className="flex justify-between items-center pb-8">
                                <p className="  text-[11px]">Raised:<span className="text-sm text-[400] text-gray-500">July 30, 2025</span></p>
                                <p className="text-sky-700 font-bold text-base ">Goal:<span className="text-sm text-[400] text-gray-500">₹ 1,500</span></p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
export default CardCategories