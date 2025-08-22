"use client";

import Image from "next/image";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Your message has been sent!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="pt-18 min-h-screen bg-gradient-to-br from-blue-50 to-white flex flex-col justify-center items-center px-6 py-16">
      <div className="max-w-5xl w-full grid md:grid-cols-2 gap-12 items-center bg-white rounded-2xl shadow-xl p-10">
        {/* Founder Info */}
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <Image
            src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d"
            alt="Founder"
            width={250}
            height={250}
            className="rounded-full shadow-lg border-4 border-blue-200"
          />
          <h2 className="text-3xl font-bold mt-6 text-gray-800">
            Meet Our Founder
          </h2>
          <p className="mt-4 text-gray-600">
            Our founder is dedicated to creating a positive impact. Reach out for
            support, collaboration, or assistance with our foundation’s mission.
          </p>
          <p className="mt-6 text-lg font-semibold text-blue-700">
            Email: founder@foundation.org
          </p>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col bg-blue-50 p-6 rounded-xl shadow-lg space-y-5"
        >
          <h3 className="text-2xl font-bold text-gray-800">Contact the Founder</h3>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your Name"
            className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your Email"
            className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="How can we help you?"
            rows="5"
            className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
          <button
            type="submit"
            className="bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
