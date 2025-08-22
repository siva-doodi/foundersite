"use client";
import React from "react";
import Image from "next/image";

const organizations = [
  {
    name: "Health Care",
    description:
      "Providing free medical camps, treatments, and medicines to underprivileged communities.",
    img: "https://images.unsplash.com/photo-1588776814546-73a5b1a2f3b3",
  },
  {
    name: "Education Support",
    description:
      "Scholarships, free books, and online learning resources for poor children.",
    img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b",
  },
  {
    name: "Food Distribution",
    description:
      "Delivering nutritious meals to homeless and needy families every day.",
    img: "https://images.unsplash.com/photo-1498837167922-ddd27525d352",
  },
];
const ListServices=()=>{
    return(
        <>
            <section className="w-full py-20 bg-gray-100">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
          Our Organizations
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {organizations.map((org, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden"
            >
              <Image
                src={org.img}
                alt={org.name}
                width={500}
                height={300}
                className="w-full h-56 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-gray-700 mb-3">
                  {org.name}
                </h3>
                <p className="text-gray-600 text-sm">{org.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
        </>
    )
}
export default ListServices