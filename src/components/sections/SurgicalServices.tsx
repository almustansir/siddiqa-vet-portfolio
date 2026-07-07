import { Scissors, ShieldCheck, ArrowRight, CircleCheck } from "lucide-react";

import SectionTitle from "@/components/ui/SectionTitle";

const surgeries = [
  "Cattle C-Section",
  "Rumenotomy",
  "Hernia Repair",
  "Upward Patella Fixation",
  "Gastroschisis Surgery",
  "Patent Urachus Correction",
  "Leg Amputation",
  "Trauma & Emergency Surgery",
  "Soft Tissue Surgery",
];

export default function SurgicalServices() {
  return (
    <section id="surgery" className="bg-white py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Surgical Expertise"
          title="Advanced Large Animal Surgery"
          description="Professional surgical care backed by years of field experience, modern techniques, and emergency response capabilities."
        />

        {/* Hero Image */}

        <div className="mt-16 overflow-hidden rounded-3xl shadow-xl">
          <img
            src="https://picsum.photos/1400/600?random=401"
            alt="Veterinary Surgery"
            className="h-72 w-full object-cover md:h-96"
          />
        </div>

        {/* Intro */}

        <div className="mx-auto mt-12 max-w-4xl text-center">
          <h3 className="text-3xl font-bold text-gray-900">
            Comprehensive Surgical Care
          </h3>

          <p className="mt-6 leading-8 text-gray-600">
            Dr. Sayeid Ariful Hasan routinely performs complex surgical
            procedures for livestock under both clinical and field conditions,
            ensuring timely intervention and compassionate care.
          </p>
        </div>

        {/* Surgery Grid */}

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {surgeries.map((item) => (
            <div
              key={item}
              className="group rounded-2xl border border-gray-200 bg-gray-50 p-6 transition hover:-translate-y-2 hover:border-emerald-300 hover:bg-white hover:shadow-lg"
            >
              <div className="mb-5 inline-flex rounded-xl bg-emerald-100 p-3">
                <Scissors className="h-6 w-6 text-emerald-700" />
              </div>

              <h4 className="text-xl font-bold text-gray-900">{item}</h4>

              <p className="mt-4 text-gray-600">
                Safe, practical, and professional surgical treatment tailored to
                the condition of each animal.
              </p>
            </div>
          ))}
        </div>

        {/* Features */}

        <div className="mt-20 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl bg-emerald-50 p-8">
            <ShieldCheck className="mb-5 h-10 w-10 text-emerald-700" />

            <h3 className="text-xl font-bold">Experienced Surgeon</h3>

            <p className="mt-4 text-gray-600">
              Over 12 years of practical large animal surgical experience.
            </p>
          </div>

          <div className="rounded-3xl bg-emerald-50 p-8">
            <CircleCheck className="mb-5 h-10 w-10 text-emerald-700" />

            <h3 className="text-xl font-bold">Modern Techniques</h3>

            <p className="mt-4 text-gray-600">
              Evidence-based procedures combined with practical field
              decision-making.
            </p>
          </div>

          <div className="rounded-3xl bg-emerald-50 p-8">
            <Scissors className="mb-5 h-10 w-10 text-emerald-700" />

            <h3 className="text-xl font-bold">Emergency Response</h3>

            <p className="mt-4 text-gray-600">
              Rapid surgical intervention for emergency livestock cases.
            </p>
          </div>
        </div>

        {/* CTA */}

        <div className="mt-20 rounded-3xl bg-emerald-700 p-8 text-center text-white md:p-12">
          <h3 className="text-3xl font-bold">
            Need Emergency Surgical Assistance?
          </h3>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-emerald-100">
            We provide emergency large animal surgical services and field
            support across the region, ensuring prompt treatment when every
            minute counts.
          </p>

          <button className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 font-semibold text-emerald-700 transition hover:bg-gray-100">
            Contact Our Surgical Team
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
