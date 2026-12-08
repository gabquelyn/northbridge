"use client";
import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import Link from "next/link";

export default function ModelPreview() {
  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 40,
      scale: 0.95,
    },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        stiffness: 120,
        damping: 14,
      },
    },
  };

  return (
    <div className="py-20 px-[6%] md:px-[14%]">
      <div className="flex flex-col lg:flex-row gap-10 md:gap-30 items-center">
        {/* LEFT CONTENT */}
        <div className="flex flex-col text-center lg:text-left max-w-110 gap-4">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="title"
          >
            The Northbridge
            <br />
            <span className="text-[#479DA5]">Academic Experience</span>
          </motion.p>

          <p className="text-center md:text-left">
            A structured academic experience combining the Ontario curriculum,
            university-oriented learning and purposeful preparation for life
            beyond secondary school.
          </p>
          <div>
            <Link href="/northbridge-model">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                <p>Learn More</p>
              </motion.button>
            </Link>
          </div>
        </div>

        {/* RIGHT GRID */}
        <motion.div
          className="grid grid-cols-1 xl:grid-cols-2 gap-3 text-gray-700 leading-relaxed"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div
            variants={cardVariants}
            className="rounded-3xl bg-[#479DA5] flex items-center justify-between p-7 h-45"
            whileHover={{ scale: 1.03 }}
          >
            <p className="text-white">
              <span className="font-bold">An Academic Environment</span>{" "}
              Designed for Learning with Purpose for a World Beyond Borders.
            </p>
            {/* <Image src="/asset/cap.png" alt="" height={50} width={50} /> */}
          </motion.div>

          <motion.div
            variants={cardVariants}
            className="rounded-3xl bg-[#479DA533] flex items-center justify-between p-7 h-45"
            whileHover={{ scale: 1.02 }}
          >
            <p>
              <span className="font-bold">
                Canadian academic leadership and oversight
              </span>{" "}
              guide curriculum delivery, assessment and academic standards.
            </p>
          </motion.div>

          <motion.div
            variants={cardVariants}
            className="rounded-3xl bg-[#479DA533] flex items-center justify-between p-7 h-45"
            whileHover={{ scale: 1.02 }}
          >
            <p>
              <span className="font-bold">Ontario curriculum</span> delivered
              through structured classroom learning and also available online.
            </p>
          </motion.div>

          <motion.div
            variants={cardVariants}
            className="rounded-3xl bg-[#479DA5] text-white flex items-center justify-between p-7 h-45"
            whileHover={{ scale: 1.02 }}
          >
            <p>
              Rigorous instruction,{" "}
              <span className="font-bold">
                continuous assessment and academic guidance
              </span>{" "}
              throughout the Ontario Secondary School Diploma pathway.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
