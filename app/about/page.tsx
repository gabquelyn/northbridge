import React from "react";
import School from "./components/School";
import Vision from "./components/Vision";
import Footer from "../components/Footer";
import FounderMessage from "./components/FounderMessage";
import { Metadata } from "next";
import StickyHero from "../components/atoms/StickyHero";
import NorthbridgeAcademicNav from "../components/StickyNav";
export const metadata: Metadata = {
  title:
    "About Northbridge Collegiate | Canadian Academic Education & University Preparation",
  description:
    "Learn how Northbridge Collegiate became one of Lagos's leading international schools — a premium Canadian secondary institution preparing students for university success in Canada and beyond.",
  alternates: {
    canonical: "https://northbridgec.ca/about",
  },
};

export default function About() {
  return (
    <div>
      <NorthbridgeAcademicNav />
      <StickyHero
        text={
          <>
            A Different Approach to
            <br />
          </>
        }
        typewrite="Pre-University Education"
        description={
          <p>
            Northbridge Collegiate is a Canadian pre-university institution focused on the academic, intellectual and personal development of students during the important transition from secondary education to higher learning. Through Ontario curriculum-based education, structured academic guidance and university-oriented learning, we prepare students to approach higher education with greater independence, confidence and purpose.
          </p>
        }
        transparent
        image="bg-[url('/asset/student.jpg')] scale-x-[-1]"
      />
      <School />
      <div className="bg-[url('/asset/graduads.jpg')] bg-no-repeat bg-cover bg-center py-19 p-8 text-white  text-center relative">
        <div className="absolute bg-[rgba(0,0,0,0.55)] inset-0"></div>
        <div className="relative flex flex-col items-center justify-center min-h-100 z-10">
          <div className="max-w-200">
            <p className="title">
              The <span className="text-[#479DA5]">Northbridge </span>{" "}
              Academic Framework
            </p>
            <p>
              Northbridge Collegiate is a Canadian educational institution
              inspected and authorized by the Ontario Ministry of Education to
              deliver Ontario Secondary School Diploma (OSSD) programs in
              accordance with provincial requirements.
            </p>
            <p>
              Northbridge combines Ontario curriculum-based academics with
              university readiness and a structured Canadian transition
              experience. We offer academic pathways through classroom
              instruction, online learning or a blend of both. Our Canadian
              university prep model is designed to prepare students for
              successful entry into Canadian universities. Our pathways are
              intentionally designed to bridge the gap between secondary school
              and university, helping students transition to Canada with greater
              confidence, preparation, and support.
            </p>
          </div>
        </div>
      </div>
      <Vision />
      <FounderMessage />
      <Footer />
    </div>
  );
}
