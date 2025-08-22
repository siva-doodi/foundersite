"use client";

import { useState } from "react";
import Image from "next/image";

const mediaItems = [
    { id: 1, year: 2022, url: "https://via.placeholder.com/300x200", title: "Event 1" },
    { id: 2, year: 2022, url: "https://via.placeholder.com/300x200", title: "Event 1" },
    { id: 3, year: 2022, url: "https://via.placeholder.com/300x200", title: "Event 1" },
    { id: 4, year: 2022, url: "https://via.placeholder.com/300x200", title: "Event 1" },
    { id: 5, year: 2024, url: "https://via.placeholder.com/300x200", title: "Event 5" },
    { id: 6, year: 2022, url: "https://via.placeholder.com/300x200", title: "Event 6" },
    { id: 7, year: 2023, url: "https://via.placeholder.com/300x200", title: "Event 2" },
    { id: 8, year: 2023, url: "https://via.placeholder.com/300x200", title: "Event 3" },
    { id: 9, year: 2024, url: "https://via.placeholder.com/300x200", title: "Event 4" },
];

export default function MediaPage() {
    const [filter, setFilter] = useState("all");

    // Extract unique years for filter buttons
    const years = [...new Set(mediaItems.map((item) => item.year))];

    // Filter logic
    const filteredMedia =
        filter === "all" ? mediaItems : mediaItems.filter((item) => item.year === filter);

    return (
        <div className="min-h-screen bg-primary-bg pt-24 px-6">
            <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">Media Showcase</h1>

            {/* Filter Buttons */}
            <div className="flex justify-center gap-4 mb-10">
                <button
                    className="px-[16px] py-[8px] rounded-[9999px] text-white font-semibold bg-[#3b82f6]"
                >
                    Year
                </button>
                {years.map((year) => (
                    <button
                        key={year}
                        onClick={() => setFilter(year)}
                        className={`px-[16px] py-[8px] rounded-[9999px] text-white font-semibold transition ${filter === year ? "bg-[#3b82f6]" : "bg-gray-500 hover:bg-gray-700"
                            }`}
                    >
                        {year}
                    </button>
                ))}
            </div>

            {/* Media Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                {filteredMedia.map((item) => (
                    <div
                        key={item.id}
                        className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-lg transition"
                    >
                        <Image
                            src="/images/gallery.jpg"
                            alt={item.title}
                            width={400}
                            height={250}
                            className="w-full h-56 object-cover"
                        />
                        <div className="p-4">
                            <h3 className="text-lg font-bold text-gray-700">{item.title}</h3>
                            <p className="text-sm text-gray-500">Year: {item.year}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
