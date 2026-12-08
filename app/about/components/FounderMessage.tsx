import React from "react";
import Image from "next/image";

export default function FounderMessage() {
  return (
    <section className="bg-gray-50 py-20 px-[5%]">
      <div className="mx-auto max-w-5xl">
        <div className="relative overflow-hidden rounded-4xl bg-white shadow-xl p-10 md:p-14">
          {/* Accent strip */}
          <div className="absolute left-0 top-0 h-full w-2 bg-[#479DA5]" />

          {/* Header */}
          <div className="mb-8">
            <p className="text-sm uppercase tracking-wide text-[#479DA5]">
              Message from the Founder
            </p>
            <h2 className="mt-2 text-2xl md:text-3xl font-semibold text-gray-900">
              The Meaning Behind Northbridge Collegiate
            </h2>
          </div>

          {/* Content */}
          <div className="">
            {/* Message */}
            <div className="text-gray-700 leading-relaxed space-y-5">
              <div>
                Northbridge was established around a simple idea: the final
                years of secondary education should do more than prepare
                students for examinations. They should prepare them for the
                academic and personal demands of university and the
                opportunities that follow.
              </div>

              <div>
                North reflects our Canadian academic foundation. Bridge
                represents the transition between secondary education and higher
                learning. Collegiate reflects the environment we seek to create:
                one defined by higher expectations, independence, intellectual
                curiosity and purposeful preparation.
              </div>

              <p>
                In simple terms, <strong>our mission</strong> is clear:
              </p>

              <p>
                To develop academically accomplished, intellectually curious and
                self-directed young people, equipped with sound judgment to
                navigate the defining transition into higher learning and
                independent adulthood, where decisions carry lasting
                consequences.
              </p>

              <p>
                And <strong>our vision</strong>:
              </p>
              <p>
                To develop minds with personal agency and the capacity to live
                purposefully beyond academics.
              </p>

              <p>This is the commitment that defines Northbridge.</p>
              <p>We look forward to supporting your student.</p>
            </div>

            {/* Founder Profile */}
            <div className="flex flex-col items-end gap-4">
              <div className="relative h-32 w-32 overflow-hidden rounded-full border-4 border-[#479DA5]/20">
                <Image
                  src="/asset/founder.jpg"
                  alt="Founder"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="text-left md:text-center">
                <p className="text-sm text-gray-500">Founder</p>
                <p className="text-sm text-gray-500">Northbridge Collegiate</p>
              </div>
            </div>
          </div>

          {/* Signature */}
          <div className="mt-10">
            <p className="italic text-center text-xs text-gray-500">
              “Preparing Students for Successful Entry into Canadian
              Universities”
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
