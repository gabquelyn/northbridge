import React from "react";
import Purpose from "./components/Purpose";
import Standard from "./components/Standard";
import Graduands from "../caap/components/Graduands";
import AdmissionRequirements from "./components/AdmissionRequirements";
import Footer from "../components/Footer";
import NorthbridgeAcademicNav from "../components/StickyNav";
import StickyHero from "../components/atoms/StickyHero";
import { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Grade 11 OSSD in Lagos | Northbridge Collegiate",

  description:
    "A Grade 11 Canadian high school program in Lagos is an alternative to IGCSE for ambitious and high-performing students, building the academic foundations, critical thinking, and readiness needed for Grade 12 and university study in Canada.",

  alternates: {
    canonical: "https://northbridgec.ac/grade11",
  },
};

export default function Grade11Page() {
  return (
    <div>
      <NorthbridgeAcademicNav />
      <StickyHero
        text={
          <>
            Grade 11 OSSD:
            <br />
          </>
        }
        typewrite="Building the Foundation."
        description={
          <p>
            Begin the Ontario academic pathway with a structured programme
            designed to build subject knowledge, academic discipline and
            readiness for senior secondary studies.
          </p>
        }
        image="bg-[url('/asset/meeting.jpg')] scale-x-[-1]"
      />
      <Purpose />
      <Standard />
      <Graduands />
      <AdmissionRequirements />
      <Footer />
    </div>
  );
}
