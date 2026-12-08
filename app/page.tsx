import AboutPreview from "./components/AboutPreview";
import ModelPreview from "./components/ModelPreview";
import Footer from "./components/Footer";
import Program from "./components/Program";
import Application from "./components/Application";
import Blog from "./components/Blog";
import NorthbridgeAcademicNav from "./components/StickyNav";
import StickyHero from "./components/atoms/StickyHero";

export const metadata = {
  title:
    "Northbridge Collegiate | Premium Pre-University Education in Lagos",

  description:
    "Discover Northbridge Collegiate, a Canadian pre-university institution offering Ontario curriculum-based Grade 11 and Grade 12 education, academic guidance and university preparation in Lagos and online",

  alternates: {
    canonical: "https://northbridgec.ca/",
  },
};

export default function Home() {
  return (
    <div>
      <NorthbridgeAcademicNav />
      <StickyHero
        text={
          <>
            Preparation for
            <br />
          </>
        }
        image="bg-[url('/asset/girll.jpg')] scale-x-[-1]"
        typewrite="What comes next"
        transparent
        programs
        description={
          <p>
            A pre-university education designed to develop academic maturity,
            intellectual independence and personal agency, with a distinctive
            focus on preparing young people during one of the most defining
            stages of their lives: the transition from secondary education to
            independent adulthood and higher learning
          </p>
        }
      />
      <AboutPreview />
      <ModelPreview />
      <Program />
      <Application />
      <Footer />
    </div>
  );
}
