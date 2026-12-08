import React from "react";
import Navigation from "../components/Navigation";
import Hero from "../components/atoms/Hero";
import Explanation from "./components/Explanation";
import ComparisonTable from "../grade12/components/ComparisonTable";
import Graduands from "../caap/components/Graduands";
import Footer from "../components/Footer";
import { Metadata } from "next";
import NorthbridgeAcademicNav from "../components/StickyNav";
import StickyHero from "../components/atoms/StickyHero";

export const metadata: Metadata = {
  title:
    "Grade 12 University Preparation Programme | AY12",

  description:
    "The AY12 is an enrichment program designed for Grade 12 students preparing for success in Canadian universities by placing strong emphasis on system awareness, academic strengthening and personal formation.",

  alternates: {
    canonical: "https://northbridgec.ca/ay12",
  },
};

export default function AY12() {
  return (
    <div>
      {/* <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "EducationalOccupationalProgram",
            name: "Grade 12 Advantage Year (AY12)",
            description:
              "A structured Grade 12 pathway designed to prepare students for Canadian university success.",
            provider: {
              "@type": "EducationalOrganization",
              name: "Northbridge Collegiate",
              url: "https://northbridgec.ac",
            },
            educationalCredentialAwarded: "University Preparation",
            timeToComplete: "P6M",
            url: "https://northbridgec.ac/caap",
          }),
        }}
      /> */}
      <NorthbridgeAcademicNav />
      <StickyHero
        image="bg-[url('/asset/graduate.jpg')]"
        text={
          <>
            Beyond the Diploma.
            <br />
          </>
        }
        typewrite="Prepared for University"
        transparent
        description={
          <p>
            AY12 is designed for students who understand that university
            readiness extends beyond meeting admission requirements. It provides
            additional academic enrichment and structured preparation alongside
            Grade 12, helping students develop the discipline, independence and
            intellectual confidence required for university-level study.
          </p>
        }
      />
      <Explanation />
      <ComparisonTable />
      <Graduands />
      <Footer />
    </div>
  );
}
