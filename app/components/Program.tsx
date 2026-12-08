"use client";
import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import Link from "next/link";
import Marquee from "react-fast-marquee";
import ProgramCard from "./ProgramCard";
export default function Program() {
  const [hoveredCard, setHoveredCard] = React.useState<number | null>(null);
  const [activeCard, setActiveCard] = React.useState<number | null>(null);

  const cards = [
    {
      title: "Canadian Academic Alignment Program (CAAP)",
      desc: "A Structured Transition into Canadian Education. Supports students who are preparing for further education within the Canadian academic framework.",
      image: "/asset/grop.jpg",
      cta: "/caap",
    },
    {
      title: "Grade 11",
      desc: "Begin the Ontario academic pathway with a structured programme designed to build subject knowledge, academic discipline and readiness for senior secondary studies.",
      image: "/asset/flowergirl.jpg",
      cta: "/grade11",
    },
    {
      title: "Grade 12",
      desc: "Complete Ontario Grade 12 coursework while developing the academic skills and university prerequisites needed for post-secondary progression",

      image: "/asset/afro.jpg",
      cta: "/grade12",
    },
    {
      title: "Grade 12 Advantage Year (AY12)",
      desc: "Go beyond credit completion through advanced academic writing, research, independent learning and structured university-oriented enrichment.",
      image: "/asset/boy.jpg",
      cta: "/ay12",
    },
    {
      title: "Direct Entry Pathway",
      desc: "A guided university transition pathway for eligible students who have completed secondary education and are preparing for their next academic step.",
      image: "/asset/company.jpeg",
      cta: "/online-learners",
    },
  ];

  return (
    <div className="py-20 flex flex-col items-center justify-center overflow-hidden">
      <p className="title text-center">
        A Canadian Secondary School Qualification.
        <br />A Foundation for Any{" "}
        <span className="text-[#479DA5]">University Across the Globe.</span>
      </p>

      <p className="md:max-w-200 max-w-[90%] text-center my-2">
        The Ontario Secondary School Diploma is a Canadian secondary school
        qualification considered by universities and post-secondary institutions
        in Canada and internationally. At Northbridge, students pursue the OSSD
        while developing subject knowledge, academic discipline and independent
        learning skills relevant to their next stage of education.
      </p>

      {/* Cards */}
      <motion.div
        className="flex items-center justify-center flex-wrap gap-7 mt-9"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.15,
            },
          },
        }}
      >
        {cards.map((card, i) => {
          const isVisible = hoveredCard === i || activeCard === i;

          return (
            <ProgramCard
              key={card.title}
              onMouseEnter={() => setHoveredCard(i)}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => setActiveCard(activeCard === i ? null : i)}
              isVisible={isVisible}
              card={card}
            />
          );
        })}
      </motion.div>

      <div className="flex flex-col gap-3 items-center text-center mt-30">
        <p className="title">
          The Next Stage of Your Education Deserves <br />
          <span className="text-[#479DA5]">Careful Preparation.</span>
        </p>
        <p className="max-w-80 md:max-w-150">
          Discover an academic environment designed to challenge, guide and
          prepare students for the opportunities and responsibilities of higher
          learning.
        </p>
        <div className="mb-3">
          <Link href="/right-program">
            <motion.button className="cursor-pointer underline">
              Explore Northbridge Collegiate
            </motion.button>
          </Link>
        </div>
        <div className="bg-gray-50">
          <Marquee pauseOnHover speed={50} gradient={false} className="mt-5">
            {Array.from({ length: 21 }, (_, i) => i + 1).map((i) => (
              <div key={i} className="mx-8 flex items-center justify-center">
                <Image
                  src={`/asset/schools/${i}.png`}
                  width={100}
                  height={220}
                  alt={`logo-${i}`}
                  className="opacity-80 hover:opacity-100 transition-opacity grayscale-100 hover:grayscale-0"
                />
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </div>
  );
}
