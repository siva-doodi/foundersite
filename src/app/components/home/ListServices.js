"use client";
import React from "react";
import Image from "next/image";
import Text from "../ui/Text";
const cards = [
  {
    title: "Healthcare",
    icon: "fa-heart-pulse",
    content:
      "Providing essential medical support and health services to communities in need, ensuring everyone has access to quality care.",
    grad: "linear-gradient(to right, #EF4444, #F59E0B)", // red to orange gradient
  },
  {
    title: "Education",
    icon: "fa-book-open",
    content:
      "Empowering children and adults through education, scholarships, and learning resources to build a brighter future.",
    grad: "linear-gradient(to right, #3B82F6, #06B6D4)", // blue to teal gradient
  },
  {
    title: "Food Distribution",
    icon: "fa-bowl-rice",
    content:
      "Delivering nutritious food and meals to those in need, fighting hunger and improving the well-being of vulnerable populations.",
    grad: "linear-gradient(to right, #10B981, #FBBF24)", // green to yellow gradient
  },
];
const ListServices = () => {
  return (
    <>
      <section className="w-full py-20 bg-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center">
            <Text variant="h2">
              Our Organizations
            </Text>
          </div>

          <div className="max-w-7xl mx-auto p-8 grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {cards.map((card, index) => (
              <div
                key={index}
                className="p-10 rounded-[2rem] shadow-[inset_-2px_2px_rgba(255,255,255,1),_-20px_20px_40px_rgba(0,0,0,0.25)] grid gap-6"
                style={{
                  gridTemplateAreas: `'title icon' 'content content' 'bar bar'`,
                  gridTemplateColumns: "1fr auto",
                  gridTemplateRows: "auto auto auto",
                  backgroundImage: "linear-gradient(to bottom left, #e0e4e5, #f2f6f9)",
                }}
              >
                {/* Title */}
                <div
                  style={{ gridArea: "title" }}
                  className="text-2xl font-medium uppercase text-gray-700 self-end break-words"
                >
                  {card.title}
                </div>

                {/* Icon */}
                <div style={{ gridArea: "icon", fontSize: "3rem" }}>
                  <i
                    className={`fa-thin ${card.icon}`}
                    style={{
                      color: "transparent",
                      backgroundImage: card.grad,
                      WebkitBackgroundClip: "text",
                      backgroundClip: "text",
                    }}
                  ></i>
                </div>

                {/* Content */}
                <div style={{ gridArea: "content" }} className="text-gray-600">
                  <p className="m-0">{card.content}</p>
                </div>

                {/* Bottom Gradient Bar */}
                <div
                  style={{
                    gridArea: "bar",
                    height: "2px",
                    backgroundImage: card.grad,
                  }}
                ></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
export default ListServices