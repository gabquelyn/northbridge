import React from "react";
import Footer from "../components/Footer";
import { Metadata } from "next";
import AcademicExpectations from "./components/Expectiations";
import CAAPResidencyNotice from "./components/CAAPResidencyNotice";
import CAAPClosingSummary from "./components/Summary";
import NorthbridgeAcademicNav from "../components/StickyNav";
import StickyHero from "../components/atoms/StickyHero";

export const metadata: Metadata = {
  title:
    "Canadian Academic Alignment Program | Post-WAEC Pathway",
  description:
    "The CAAP program provides an academic foundational entry pathway for students transitioning from non-Ontario systems — a leading alternative to WAEC for students pursuing Canadian university routes from Lagos.",

  alternates: {
    canonical: "https://northbridgec.ca/caap",
  },
};

export default function CAAP() {
  return (
    <div>
      <NorthbridgeAcademicNav />
      <StickyHero
        text={
          <>
            Align Your Academic Foundation. 
            <br />
          </>
        }
        typewrite="Advance with Purpose."
        description={
          <p>
           The Canadian Academic Alignment Program is designed for students who are preparing to transition into Canadian post-secondary education. 
          </p>
        }
        image="bg-[url('/asset/toronto.jpg')]"
      />

      <AcademicExpectations />
      <CAAPClosingSummary />
      {/* <CAAPResidencyNotice /> */}
      <Footer />
    </div>
  );
}
