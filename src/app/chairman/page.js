"use client";
import Image from "next/image";

export default function ChairmanPage() {
  return (
    <>
      <section >
        <div className="font-serif pt-16 text-primary-text">
          <section className="relative  h-screen flex flex-col items-center justify-center px-6" style={{ backgroundColor: "var(--color-primary-bg)" }}>
            <Image
              src="/images/alexander.jpg"
              width={350}
              height={350}
              alt="Chairman Portrait"
              className="rounded-xl shadow-lg mb-6"
            />
            <h1 className="text-5xl font-bold mb-2" style={{ color: "var(--color-secondary-bg)" }}>Mr. Polisety Srinivas Rao</h1>
            <p className="text-lg italic max-w-xl text-center" style={{ color: "var(--color-secondary-text)" }}>
              "Serving society with compassion and vision."
            </p>
          </section>

          {/* 2. About the Chairman */}
          <section className="py-20 px-6 max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1">
              <p className="mb-4">
                Mr.  Polisety Srinivas Rao, the founder and chairman of our foundation, has dedicated his life
                to uplifting underprivileged communities. His vision is to provide education,
                healthcare, and social support to those in need.
              </p>
              <p>
                With decades of experience in social work, he leads by example, inspiring
                the team and volunteers to make a meaningful difference in society.
              </p>
            </div>
            <div className="flex-1">
              <Image
                src="/images/alexander.jpg"
                width={300}
                height={350}
                alt="Chairman"
                className="rounded-xl shadow-md"
              />
            </div>
          </section>

          {/* 3. Family Story */}
          <section className="py-20 px-6 bg-[#eff6ff] max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1 relative">
              <Image
                src="/images/family-home.jpg"
                width={400}
                height={300}
                alt="Family"
                className="rounded-xl shadow-md"
              />
            </div>
            <div className="flex-1">
              <h2 className="text-3xl font-semibold mb-4" style={{ color: "var(--color-secondary-bg)" }}>Family Story</h2>
              <p className="text-gray-700">
                The foundation is a family-driven initiative. The Chairman’s family actively supports
                and participates in projects, ensuring continuity and compassion in every initiative.
              </p>
            </div>
          </section>

          {/* 4. Chairman’s Message */}
          <section className="py-20 px-6 max-w-5xl mx-auto bg-[#2C98A0] text-white rounded-xl shadow-md">
            <h2 className="text-2xl font-semibold mb-4">Message from the Chairman</h2>
            <p className="mb-4">
              “Our mission is to empower lives and create lasting impact. Every step we take is
              guided by the values of compassion, integrity, and commitment to society.”
            </p>
            <p>— Mr.  Polisety Srinivas Rao,</p>
          </section>

          {/* 5. Life Milestones */}
          <section className="py-20 px-6 max-w-6xl mx-auto">
            <h2 className="text-3xl font-semibold text-center mb-12" style={{ color: "var(--color-tertiary-bg)" }}>Life Milestones</h2>
            <div className="space-y-10">
              {[
                { title: "Foundation Established", desc: "Started with a vision to support education and social causes." },
                { title: "Nationwide Projects", desc: "Expanded programs impacting thousands across regions." },
                { title: "Awards & Recognition", desc: "Acknowledged for contributions to society and education." }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-6">
                  <span className="flex-shrink-0 w-4 h-4 bg-[#608BC1] rounded-full mt-2"></span>
                  <div>
                    <h4 className="font-semibold">{item.title}</h4>
                    <p className="text-gray-700">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
          {/* 6. Stats / Action Section */}
          <section className="py-20 px-6 max-w-6xl mx-auto flex flex-col md:flex-row items-stretch ">
            {/* Served Over */}
            <div className="flex-1 bg-[#2C98A0] text-white p-10 flex flex-col">
              <h3 className="text-lg font-semibold mb-4">Served Over</h3>
              <p className="text-4xl font-bold mb-8">1,432,805</p>
              <p className="text-base">Children in 190 countries in the world</p>
            </div>

            {/* Donate Money */}
            <div className="flex-1 bg-[#33AFA8] text-white p-10 flex flex-col ">
              <h3 className="text-lg font-semibold mb-4">Donate Money</h3>
              <p className="text-base mb-6">
                Even the all-powerful Pointing has no control about the blind texts.
              </p>
              <div>
                <button className="px-6 py-2 bg-white text-[#33AFA8] font-semibold  shadow-lg hover:bg-gray-100 transition">
                  Donate Now
                </button>
              </div>
            </div>

            {/* Be a Volunteer */}
            <div className="flex-1 bg-[#25A094] text-white p-10 flex flex-col ">
              <h3 className="text-lg font-semibold mb-4">Be a Volunteer</h3>
              <p className="text-base mb-6">
                Even the all-powerful Pointing has no control about the blind texts.
              </p>
              <div>
                <button className="px-6 py-2 bg-white text-[#25A094] font-semibold  shadow-lg hover:bg-[#1e7f8c] transition">
                  Be A Volunteer
                </button>
              </div>
            </div>
          </section>


          {/* 6. Foundation Projects */}
          <section className="py-20 px-6 max-w-6xl mx-auto space-y-16">
            {[
              { img: "/images/happy-volunteers.jpg", desc: "Providing education for rural children, empowering the next generation.", reverse: false },
              { img: "/images/old-woman.jpg", desc: "Medical camps organized in underserved areas to provide free healthcare.", reverse: true },
            ].map((proj, idx) => (
              <div key={idx} className={`flex flex-col md:flex-row items-center gap-10 ${proj.reverse ? "md:flex-row-reverse" : ""}`}>
                <Image src={proj.img} width={400} height={300} alt={`Project ${idx + 1}`} className="rounded-xl shadow-md" />

                <div className="w-[500px]  rounded-md bg-white">
                  <div className="flex rounded-t-md justify-between bg-secondary-bg text-white px-4 py-6">
                    <h2>What kind of recipes can I find on your website?</h2>
                    <div>+</div>
                  </div>
                  <div className="bg-white p-6 border border-t-0 rounded-b-md border-gray-200">
                    <p>
                      It is a long established fact that a reader will be distracted by
                      the readable the a content of a page when looking at its layout.
                      Many desktop publishing packages and web page editors.
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* 7. People Impact */}
          <section className="py-20 px-6 max-w-5xl mx-auto bg-[#eff6ff] rounded-2xl flex flex-col md:flex-row items-center justify-around gap-10">
            {/* Students Educated */}
            <div className="flex flex-col items-center text-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-[#2C98A0]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422A12.083 12.083 0 0112 21.5 12.083 12.083 0 015.84 10.578L12 14z" />
              </svg>
              <h3 className="text-xl font-semibold text-[#1e2939]">Students Educated</h3>
              <p className="text-3xl font-bold text-[#2C98A0]">5000+</p>
            </div>

            {/* Projects Completed */}
            <div className="flex flex-col items-center text-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-[#608BC1]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m1-5a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="text-xl font-semibold text-[#1e2939]">Projects Completed</h3>
              <p className="text-3xl font-bold text-[#608BC1]">120+</p>
            </div>

            {/* Lives Impacted */}
            <div className="flex flex-col items-center text-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-[#2BA39A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 21l-7.682-7.682a4.5 4.5 0 010-6.364z" />
              </svg>
              <h3 className="text-xl font-semibold text-[#1e2939]">Lives Impacted</h3>
              <p className="text-3xl font-bold text-[#2BA39A]">20,000+</p>
            </div>
          </section>



          {/* 8. Media / Video */}
          <section className="py-20 px-6 max-w-4xl mx-auto">
            <h2 className="text-2xl font-semibold text-center mb-6" style={{ color: "var(--color-secondary-bg)" }}>Chairman’s Message Video</h2>
            <div className="relative w-full h-0 pb-[56.25%]">
              <iframe
                className="absolute top-0 left-0 w-full h-full rounded-xl shadow-md"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                title="Chairman Video"
                allowFullScreen
              ></iframe>
            </div>
          </section>

          {/* 9. Call-to-Action */}
          <section className="py-20 px-6 text-center" style={{ backgroundColor: "var(--color-tertiary-bg)", color: "white" }}>
            <h2 className="text-2xl font-semibold mb-4">Join the Mission</h2>
            <p className="mb-6">Support our initiatives and help empower more lives.</p>
            <button className="px-8 py-3 bg-[#2C98A0] rounded-full hover:bg-[#1e7f8c] transition">Donate / Volunteer</button>
          </section>

        </div>
      </section>
    </>
  );
}
