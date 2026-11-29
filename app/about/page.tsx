"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EmailLink from "@/components/EmailLink";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import {ScrollTrigger, SplitText} from "gsap/all";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger, SplitText);
import EventCalendar from "@/components/EventCalendar";
import Image from "next/image";

export default function About() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white">
        {/* HERO */}

        <section className="relative isolate flex min-h-[75vh] items-center justify-center overflow-hidden bg-dark-navy py-28">
          <div className="absolute inset-0 -z-20 bg-gradient-to-br from-dark-navy via-light-navy to-dark-navy" />

          <div
            className="absolute inset-0 -z-10 opacity-[0.08]"
            style={{
              backgroundImage:
                "linear-gradient(gold 1px, transparent 1px), linear-gradient(90deg,gold 1px, transparent 1px)",
              backgroundSize: "55px 55px",
            }}
          />
          <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
            <h1 className="font-heading text-5xl font-bold uppercase leading-[1.1] tracking-wide text-gold sm:text-6xl md:text-8xl">
              About Us
            </h1>
            <div className="mx-auto my-8 h-1 w-20 rounded-full bg-gold" />
            <p className="mt-6 font-display text-xs uppercase tracking-[0.25em] text-slate-400">
              Queen's Solar Design Team
            </p>
          </div>
        </section>

        {/* Our Team, Who We Are */}
        <section className="bg-white py-20">
          <div className="container mx-auto max-w-6xl px-6">
            <div className="grid items-center gap-12 md:grid-cols-2">
              <div>
                <p
                  className="mb-3 text-sm font-bold uppercase tracking-[0.2em] 
                r-green"
                >
                  Our Team
                </p>

                <h2 className="mb-6 text-4xl font-bold text-dark-navy md:text-5xl">
                  Who We Are
                </h2>

                <p className="mb-6 text-lg leading-relaxed text-gray-700">
                  The Queen's University Solar Design Team (QSDT) is a
                  student-led organization dedicated to advancing solar energy
                  technology and promoting renewable energy awareness. Founded
                  in 2016, we have grown into a dynamic team of passionate
                  engineers, designers, and advocates.
                </p>

                <p className="text-lg leading-relaxed text-gray-700">
                  Our team combines expertise from multiple engineering
                  disciplines including mechanical, electrical, and software
                  engineering to tackle complex solar challenges and compete in
                  international competitions.
                </p>
              </div>

              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl shadow-xl">
                <Image
                  src="/images/qsec.jpg"
                  alt="Queen's Solar Design Team"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </section>

        {/*HISTORY */}
        <section className="bg-gradient-to-br from-off-white to-white py-20">
          <div className="container mx-auto max-w-6xl px-6">
            <div className="mb-12 text-center">
              <h2 className="text-4xl font-bold text-dark-navy md:text-5xl">
                Our History
              </h2>
            </div>

            <div className="grid items-center gap-10 md:grid-cols-2">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl shadow-xl">
                <Image
                  src="/images/qsec.jpg"
                  alt="Queen's Solar Design Team"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              <div>
                <p className="mb-5 text-lg leading-relaxed text-gray-700">
                  The Queen's University Solar Design Team was formerly the{" "}
                  <strong className="text-dark-navy">
                    Queen's Solar Vehicle Team (QSVT)
                  </strong>
                  . One of the original Canadian solar vehicle teams, QSVT began
                  in <strong className="text-dark-navy">1988</strong> and
                  designed and built{" "}
                  <strong className="text-dark-navy">11 solar vehicles</strong>,
                  setting numerous records and acquiring many accolades.
                </p>

                <p className="mb-5 text-lg leading-relaxed text-gray-700">
                  In addition to technical innovation and increasing awareness
                  of the benefits of solar power, QSVT created{" "}
                  <strong className="text-dark-navy">Solar Quest</strong>, an
                  educational initiative for local schools that had elementary
                  and high school students design and build their own solar
                  cars.
                </p>

                <p className="text-lg leading-relaxed text-gray-700">
                  The Solar Design Team's new mission is to build a net zero,
                  solar home as part of the U.S. Department of Energy's{" "}
                  <strong className="text-solar-dark-green">
                    Solar Decathlon
                  </strong>{" "}
                  in Washington, D.C.
                </p>
                <p className="text-lg text-gray-700 mb-4 h-auto">
                  Today, we've evolved to focus on broader
                  solar energy applications, including the construction of fully
                  autonomous homes like the Queen's Solar Education Center and
                  various solar-powered projects. While our focus has expanded,
                  our commitment to pushing the limits of solar technology and
                  achieving excellence remains unchanged.
                </p>
              </div>
            </div>

            {/* ACHIEVEMENTS*/}
            <div className="mt-20">
              <h3 className="mb-10 text-center text-3xl font-bold text-dark-navy md:text-4xl">
                Major Achievements
              </h3>

              <div className="grid gap-6 md:grid-cols-3">
                <div className="rounded-xl border-l-4 border-gold bg-white p-7 shadow-lg transition hover:-translate-y-1 hover:shadow-xl">
                  <p className="mb-3 text-4xl font-bold text-navy">2000</p>
                  <h4 className="mb-3 text-xl font-bold text-dark-navy">
                    Guinness World Record
                  </h4>
                  <p className="leading-relaxed text-gray-600">
                    Set the Guinness World Record for the longest journey in a
                    solar vehicle.
                  </p>
                </div>

                <div className="rounded-xl border-l-4 border-navy bg-white p-7 shadow-lg transition hover:-translate-y-1 hover:shadow-xl">
                  <p className="mb-3 text-4xl font-bold text-navy">2003</p>
                  <h4 className="mb-3 text-xl font-bold text-dark-navy">
                    International Competition
                  </h4>
                  <p className="leading-relaxed text-gray-600">
                    Placed first in both the North American Solar Challenge and
                    the World Solar Challenge for two-seater vehicles.
                  </p>
                </div>

                <div className="rounded-xl border-l-4 border-light-navy bg-white p-7 shadow-lg transition hover:-translate-y-1 hover:shadow-xl">
                  <p className="mb-3 text-4xl font-bold text-navy">2010</p>
                  <h4 className="mb-3 text-xl font-bold text-dark-navy">
                    Autonomous Home
                  </h4>
                  <p className="leading-relaxed text-gray-600">
                    Built a fully autonomous home currently operating on West
                    Campus.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* QSEC */}
        <section className="bg-white py-20">
          <div className="container mx-auto max-w-6xl px-6">
            <div className="mb-12 grid items-center gap-10 md:grid-cols-2">
              <div>
                <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-navy">
                  Our Mission Today
                </p>

                <h2 className="mb-6 text-4xl font-bold text-dark-navy md:text-5xl">
                  Queen's Solar Education Center
                </h2>

                <p className="mb-5 text-lg leading-relaxed text-gray-700">
                  We are currently constructing a{" "}
                  <strong className="text-dark-navy">
                    fully autonomous home
                  </strong>{" "}
                  at Queen's University - the{" "}
                  <strong className="text-dark-navy">
                    Queen's Solar Education Center (QSEC)
                  </strong>
                  . While we have previously made net-zero and net-positive
                  energy homes, the QSEC functions completely off-the-grid
                  through the use of a wide array of advanced technologies.
                </p>

                <p className="text-lg leading-relaxed text-gray-700">
                  This remarkable facility relies only on{" "}
                  <strong className="text-dark-navy">
                    sunshine and rainwater
                  </strong>{" "}
                  to meet all its needs, representing the ultimate achievement
                  in sustainable living. Many of our projects directly support
                  and enhance the Solar Education Center, making it a
                  cornerstone of renewable energy education and innovation at
                  Queen's University.
                </p>
              </div>

              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl shadow-xl">
                <Image
                  src="/images/qsec.jpg"
                  alt="Queen's Solar Design Team"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>

            {/* KEY FEATURES */}
            <div className="mt-16">
              <h3 className="mb-10 text-center text-3xl font-bold text-dark-navy md:text-4xl">
                Key Features
              </h3>

              <div className="grid gap-6 md:grid-cols-2">
                {[
                  {
                    title: "Fully Autonomous",
                    description:
                      "Completely off-the-grid with zero grid dependency.",
                    color: "border-navy",
                  },
                  {
                    title: "Sunshine and Rainwater",
                    description:
                      "Relies on renewable solar energy and collected rainwater to meet its needs.",
                    color: "border-gold",
                  },
                  {
                    title: "Advanced Technologies",
                    description:
                      "State-of-the-art systems for energy and water management.",
                    color: "border-light-navy",
                  },
                  {
                    title: "Beyond Net-Zero",
                    description:
                      "Going further than previous net-zero and net-positive homes.",
                    color: "border-navy",
                  },
                ].map((feature) => (
                  <div
                    key={feature.title}
                    className={`rounded-lg border-l-4 ${feature.color} bg-white p-7 shadow-lg transition hover:shadow-xl`}
                  >
                    <h4 className="mb-3 text-xl font-bold text-dark-navy">
                      {feature.title}
                    </h4>
                    <p className="leading-relaxed text-gray-700">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-xl from-off-white to-white px-6 py-20 md:px-10 md:py-14">
          <h2 className="text-2xl font-bold text-navy-blue mb-4">
            Get Involved
          </h2>
          <p className="text-lg text-gray-700 mb-4">
            Are you a Queen's student interested in solar energy? We're always
            looking for new members! Join us to gain hands-on experience,
            network with industry professionals, and make a difference in
            renewable energy.
          </p>
          <p className="text-lg text-gray-700">
            Contact us at{" "}
            <a
              href="mailto:director.qsdt@engsoc.queensu.ca"
              className="text-navy hover:text-dark-na hover:underline font-semibold"
            >
              director.qsdt@engsoc.queensu.ca
            </a>{" "}
            or visit our team page to learn more.
          </p>
        </section>
      </main>

      <EventCalendar />

      <Footer />
    </>
  );
}
