import React from "react";
import Image from "next/image";
import { GrInstagram, GrLinkedin } from "react-icons/gr";
import { LuPhone } from "react-icons/lu";
import { LuFacebook } from "react-icons/lu";
import Link from "next/link";
import { TbMail } from "react-icons/tb";
import { MdLocationPin } from "react-icons/md";
export default function Footer() {
  return (
    <footer className="bg-darkBlue text-white px-5 py-20">
      {/* Top horizontal divider */}
      <hr className="border-[#151e2f] mb-10" />

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-10">
        {/* Column 1 */}
        <div className="flex flex-col gap-5 md:w-1/3">
          <div className="bg-white p-3 rounded-sm w-fit">
            <Link href="/">
              <Image
                src="/asset/logo1.jpeg"
                height={160}
                width={150}
                alt="logo"
              />
            </Link>
          </div>
          <div className=" leading-relaxed space-y-2">
            <p>Northbridge Collegiate</p>
            <p>Canadian University Preparation</p>
            <p>Ontario Secondary School Diploma (OSSD).</p>
            <p>
              Northbridge Collegiate is authorized by the Ontario Ministry of
              Education.
            </p>
          </div>
          <div className="flex gap-6 items-center">
            <Link
              href={
                "https://www.instagram.com/northbridgecollegiate?igsh=NDhiZTFiMTljeWlk"
              }
            >
              <GrInstagram />
            </Link>
            <Link href="https://www.facebook.com/share/1CZy6LLMmz/?mibextid=wwXIfr">
              <LuFacebook />
            </Link>
            <Link href="https://www.linkedin.com/company/northbridge-collegiate/">
              <GrLinkedin />
            </Link>
          </div>
        </div>

        {/* Vertical Divider */}
        <div className="hidden md:block w-px bg-[#151e2f]" />

        {/* Column 2 */}
        <div className="md:w-1/3">
          <p className="font-semibold mb-5">Quick links</p>
          <div className="flex flex-col gap-2 ">
            <Link href="/caap">CAAP</Link>
            <Link href="/grade11">Grade 11</Link>
            <Link href="/grade12">Grade 12</Link>
            <Link href="/ay12">AY12</Link>
            <Link href="/online-learners">Direct Entry Pathway</Link>
            <Link href="/right-program">Which program is right for me?</Link>
            {/* <Link href="https://study.northbridgec.ca/login/">Study</Link> */}
            <Link href="/about">About Northbridge Collegiate</Link>
            <Link href="/join">Join our team</Link>
            <Link href="/insights">Blog and insights</Link>
          </div>
        </div>

        {/* Vertical Divider */}
        <div className="hidden md:block w-px bg-[#151e2f]" />

        {/* Column 3 */}
        <div className="md:w-1/3">
          <p className="font-semibold mb-5">Contact Us</p>
          <div className="flex flex-col items-start gap-3 ">
            <Link href="mailto:contact@northbridgec.ca">
              <div className="flex gap-3 items-center">
                <TbMail className="text-[#17757E]" />
                <p>contact@northbridgec.ca</p>
              </div>
            </Link>
            <Link href="tel:+2347047002406">
              <div className="flex gap-3 items-start">
                <LuPhone className="text-[#17757E]" />
                <div>
                  <p>+234-706-869-2584</p>
                  <p>+234-901-562-3620</p>
                  <p>+1-416-800-0451</p>
                </div>
              </div>
            </Link>
            <div className="flex items-start gap-3 justify-center">
              <div>
                <MdLocationPin className="text-[#17757E]" />
              </div>
              <div>
                <div className="flex gap-2 items-start">
                  <div className="shrink-0 mt-1">
                    <Image
                      src="/asset/nigeria.png"
                      height={20}
                      width={20}
                      alt=""
                    />
                  </div>

                  <p>
                    Plot 5, Abayomi Shonuga Street, Lekki Peninsula, Scheme 1,
                    Lagos, Nigeria.
                  </p>
                </div>
                <div className="flex gap-2 items-start mt-2">
                  <div className="shrink-0">
                    <Image
                      src="/asset/flag.png"
                      height={25}
                      width={25}
                      alt=""
                    />
                  </div>

                  <p>2349 Fairview Street, Burlington, Ontario, L7R 2E3.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom horizontal divider */}
      <hr className="border-[#151e2f] my-10" />

      <p className="text-center text-xs text-gray-400">
        © {new Date().getFullYear()} Northbridge Collegiate. All rights
        reserved.
      </p>
    </footer>
  );
}
