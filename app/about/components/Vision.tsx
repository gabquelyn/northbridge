"use client";

import React from "react";
import { motion } from "motion/react";

const content = [
  {
    title: "Canadian Academic Framework",
    text: `
Ontario curriculum, Canadian academic oversight and structured assessment`,
    highlight: false,
  },
  {
    title: "University-Oriented Learning",
    text: `
Academic writing, research, independent study, critical thinking and subject mastery.`,
    highlight: true,
  },
  {
    title: "Individual Academic Guidance",
    text: `
Student progress monitoring, academic advising, pathway planning and university preparation.`,
    highlight: false,
  },
  {
    title: " Broader Intellectual Development",
    text: `Leadership, responsibility, communication, informed decision-making and personal growth.`,
    highlight: true,
  },
  // {
  //   title: "Guidance for the Next Stage",
  //   text: `Families have access to licensed Canadian immigration guidance to support informed, compliant planning, for study permit application.`,
  //   highlight: true,
  // },
  // {
  //   title: "A Clear Path Forward",
  //   text: `If the goal is Canada, the preparation should be Canadian`,
  //   highlight: true,
  // },
];

export default function Vision() {
  return (
    <section className="bg-[#479DA5] px-[5%] md:px-[20%] py-20 text-gray-50">
      <div className="grid grid-cols-1 md:grid-cols-[30%_70%] gap-15 items-start">
        {/* Left title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="text-[#F9CA52] font-medium title">
            The Northbridge Difference
          </p>
        </motion.div>

        {/* Right content */}
        <motion.div
          className="flex flex-col gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.18,
              },
            },
          }}
        >
          {content.map((item, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: {
                  opacity: 0,
                  y: 30,
                },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.6,
                    ease: "easeOut",
                  },
                },
              }}
              className="flex flex-col gap-2"
            >
              <p
                className={`${item.highlight ? "text-[#F9CA52]" : ""} font-semibold`}
              >
                {item.title}:
              </p>
              <p className={item.highlight ? "text-[#F9CA52]" : ""}>
                {item.text}
              </p>
              <hr className="border-[#68b2b9] mt-5" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
