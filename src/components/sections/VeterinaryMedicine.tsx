import {
  HeartPulse,
  ShieldPlus,
  Pill,
  Stethoscope,
  ArrowRight,
} from "lucide-react";

import SectionTitle from "@/components/ui/SectionTitle";

const treatments = [
  "FMD Management",
  "Lumpy Skin Disease (LSD)",
  "Digestive Disorders",
  "Ruminal Acidosis",
  "Calf Diseases",
  "Calf Diarrhea",
  "Mastitis Treatment",
  "Reproductive Disorders",
  "Metabolic Diseases",
  "Infectious Disease Management",
];

export default function VeterinaryMedicine() {
  return (
    <section id="medicine" className="bg-gray-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle
          eyebrow="Veterinary Medicine"
          title="Clinical Medicine & Preventive Animal Healthcare"
          description="Professional diagnosis, treatment, and disease prevention for livestock through practical field experience and evidence-based veterinary medicine."
        />

        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left Side */}
          <div>
            <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100">
              <HeartPulse className="h-8 w-8 text-emerald-700" />
            </div>

            <h3 className="text-3xl font-bold text-gray-900">
              Comprehensive Veterinary Care
            </h3>

            <p className="mt-6 leading-8 text-gray-600">
              At Siddiqa Veterinary Clinic, we provide practical veterinary
              medicine focused on accurate diagnosis, effective treatment, and
              long-term disease prevention. Every treatment plan is tailored to
              the animal's condition, helping improve recovery and overall herd
              health.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              Our goal is not only to treat illness, but also to educate
              livestock owners on preventive healthcare, nutrition, and proper
              management practices to reduce future disease risks.
            </p>

            <button className="mt-8 inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-6 py-3 font-semibold text-white transition hover:bg-emerald-800">
              Learn More
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>

          {/* Right Side */}
          <div className="space-y-6">
            <div className="rounded-2xl border bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-3">
                <ShieldPlus className="h-8 w-8 text-emerald-700" />

                <h4 className="text-xl font-bold">Preventive Healthcare</h4>
              </div>

              <p className="leading-7 text-gray-600">
                We emphasize disease prevention through routine health
                monitoring, vaccination guidance, nutrition advice, and early
                diagnosis to improve livestock productivity.
              </p>
            </div>

            <div className="rounded-2xl border bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-3">
                <Pill className="h-8 w-8 text-emerald-700" />

                <h4 className="text-xl font-bold">Evidence-Based Treatment</h4>
              </div>

              <p className="leading-7 text-gray-600">
                Treatments are supported by clinical findings, practical field
                experience, and laboratory diagnosis whenever necessary,
                resulting in better clinical outcomes.
              </p>
            </div>
          </div>
        </div>

        {/* Common Conditions */}
        <div className="mt-20">
          <h3 className="mb-10 text-center text-3xl font-bold text-gray-900">
            Conditions We Commonly Treat
          </h3>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {treatments.map((item) => (
              <div
                key={item}
                className="rounded-xl border bg-white p-5 text-center transition hover:-translate-y-1 hover:border-emerald-600 hover:shadow-lg"
              >
                <Stethoscope className="mx-auto mb-4 h-8 w-8 text-emerald-700" />

                <p className="font-medium text-gray-800">{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 rounded-3xl border border-emerald-200 bg-emerald-50 p-10 text-center">
          <h3 className="text-3xl font-bold text-gray-900">
            Healthy Animals Start with Early Diagnosis
          </h3>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Early diagnosis and timely treatment can significantly improve
            recovery and reduce long-term health complications. Our clinic
            combines practical field experience with modern veterinary medicine
            to deliver effective care for livestock.
          </p>
        </div>
      </div>
    </section>
  );
}
