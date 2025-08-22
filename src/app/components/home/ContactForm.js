export default function ConatctForm() {
  return (
    <section className="bg-[#f8fcff] py-16 px-4">
      <div className="max-w-5xl mx-auto bg-[#f8fcff] rounded-xl  overflow-hidden grid md:grid-cols-2">
        
        {/* Left Content */}
        <div className="bg-[#f8fcff] text-gray p-10 flex flex-col justify-center">
          <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
          <p className="text-lg">
            Whether you're looking to donate, volunteer, or collaborate with us — we'd love to hear from you.
          </p>
          <div className="mt-6 space-y-3 text-sm ">
            <p>📍 Hyderabad, India</p>
            <p>✉️ support@foundation.org</p>
            <p>📞 +91 98765 43210</p>
          </div>
        </div>

        {/* Right Form */}
        <form className="p-8 space-y-6 ">
            <h2 className="text-xl font-semibold ">SUBMIT THE DETAILS</h2>
          <div>
            {/* <label className="block text-gray-700 font-medium mb-1">Name</label> */}
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border-b-2 border-secondary-bg bg-transparent  px-4 py-2 focus:outline-none "
            />
          </div>

          <div>
            {/* <label className="block text-gray-700 font-medium mb-1">Email</label> */}
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full border-b-2 border-secondary-bg bg-transparent  px-4 py-2 focus:outline-none "
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Message</label>
            <textarea
              rows="4"
              placeholder="Tell us how you'd like to help..."
              className="w-full border-b-2 border-secondary-bg bg-transparent  px-4 py-2 focus:outline-none "
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-sky-600 text-white py-2 rounded-md hover:bg-sky-700 transition font-semibold"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

