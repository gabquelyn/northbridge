import React from "react";
import { Metadata } from "next";
import ProgramOverview from "./components/ProgramOverview";
import Footer from "../components/Footer";
import NorthbridgeAcademicNav from "../components/StickyNav";
import StickyHero from "../components/atoms/StickyHero";
export const metadata: Metadata = {
  title:
    " Which Program Is Right for My Child? | How to Get Into a Canadian University from Nigeria",

  description:
    "Compare CAAP, Grade 11, Grade 12, and CAAP to find the right Canadian education pathway for your child — from sixth form alternatives and premium secondary options in Lagos to a clear, structured route into Canadian university.",

  alternates: {
    canonical: "https://northbridgec.ac/right-program",
  },
};
export default function SelectingPrograms() {
  return (
    <div>
      <NorthbridgeAcademicNav />
      <StickyHero
        text={
          <>
            Find the Right
            <br />
          </>
        }
        typewrite="Academic Pathway"
        transparent
        description={
          <p>
            Northbridge offers distinct academic pathways for students at
            different stages of their educational journey. Our admissions team
            can help assess prior qualifications and identify the most
            appropriate programme.
          </p>
        }
        image="bg-[url('/asset/guiding.jpg')] scale-x-[-1]"
      />
      <ProgramOverview />
      <Footer />
    </div>
  );
}
