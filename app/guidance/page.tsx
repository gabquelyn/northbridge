import React from "react";
import NorthbridgeAcademicNav from "../components/StickyNav";
import StickyHero from "../components/atoms/StickyHero";
import Footer from "../components/Footer";
import Learners from "./components/Learners";
import Structure from "./components/Structure";
import CareerEducationSection from "./components/CareerEducation";
import { Metadata } from "next";
export const metadata: Metadata = {
  title:
    "Academic Guidance & University Planning | Northbridge Collegiate",
  description:
    "Northbridge provides academic guidance and pathway planning to ensure students are prepared for Canadian senior secondary education.",

  alternates: {
    canonical: "https://northbridgec.ac/guidance",
  },
};
export default function Guidance() {
  return (
    <div>
      <NorthbridgeAcademicNav />
      <StickyHero
        image="bg-[url('/asset/c.jpg')] scale-x-[-1]"
        text={
          <>
            Academic Guidance. Individual Progress.
            <br />
          </>
        }
        typewrite="Greater Independence."
        transparent
        description={
          <p>
            Academic progress requires structure, consistency and an
            understanding of how each student learns. Our guidance approach
            supports students in setting academic goals, managing their
            workload, responding to feedback and taking greater responsibility
            for their progress.
          </p>
        }
      />
      <Learners />
      <Structure />
      <CareerEducationSection />
      <Footer />
    </div>
  );
}
