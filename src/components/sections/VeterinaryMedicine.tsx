import {
  Stethoscope,
  HeartPulse,
  ShieldPlus,
  Pill,
  Microscope,
  CircleCheck,
} from "lucide-react";

import SectionTitle from "@/components/ui/SectionTitle";

const treatments = [
  "FMD & LSD Management",
  "Digestive Disorders",
  "Calf Diseases",
  "Mastitis Treatment",
  "Infectious Disease Management",
  "Ruminal Acidosis",
  "Reproductive Disorders",
  "Metabolic Diseases",
];

const features = [
  {
    icon: <HeartPulse className="h-8 w-8 text-emerald-700" />,
    title: "Disease Prevention",
    description:
      "Helping livestock owners reduce disease risks through practical preventive veterinary care.",
  },
  {
    icon: <Microscope className="h-8 w-8 text-emerald-700" />,
    title: "Accurate Diagnosis",
    description:
      "Clinical evaluation supported by laboratory testing for better treatment decisions.",
  },
  {
    icon: <ShieldPlus className="h-8 w-8 text-emerald-700" />,
    title: "Long-Term Animal Health",
    description:
      "Focused on improving productivity, recovery, and overall livestock wellbeing.",
  },
];

export default function VeterinaryMedicine() {
  return (
    <section id="medicine" className="bg-gray-50 py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Veterinary Medicine"
          title="Professional Clinical Medicine & Animal Healthcare"
          description="Comprehensive veterinary diagnosis, treatment, disease prevention, and long-term health management for livestock and companion animals."
        />

        {/* Main Layout */}

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-2">
          {/* Image */}

          <div>
            <div className="overflow-hidden rounded-3xl shadow-xl">
              <img
                src="https://picsum.photos/800/900?random=501"
                alt="Veterinary Medicine"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Content */}

          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
              <Stethoscope className="h-4 w-4" />
              Clinical Veterinary Care
            </div>

            <h2 className="mt-6 text-3xl font-bold text-gray-900 sm:text-4xl">
              Practical Medicine Backed by Field Experience
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Our clinical approach combines practical field knowledge, modern
              veterinary medicine, and laboratory-supported diagnosis to provide
              effective treatment for livestock and pets.
            </p>

            {/* Treatment List */}

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {treatments.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl border bg-white p-4 shadow-sm"
                >
                  <CircleCheck className="h-5 w-5 text-emerald-600" />

                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Features */}

        <div className="mt-20 grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-3xl bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-lg"
            >
              <div className="mb-5 inline-flex rounded-2xl bg-emerald-100 p-4">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-bold text-gray-900">
                {feature.title}
              </h3>

              <p className="mt-4 leading-7 text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}

        <div className="mt-20 rounded-3xl bg-emerald-700 p-8 text-center text-white md:p-12">
          <Pill className="mx-auto mb-6 h-14 w-14" />

          <h3 className="text-3xl font-bold">
            Comprehensive Veterinary Medicine
          </h3>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-emerald-100">
            From disease prevention and diagnosis to treatment and follow-up
            care, Siddiqa Veterinary Clinic is committed to improving animal
            health through practical, evidence-based veterinary medicine.
          </p>
        </div>
      </div>
    </section>
  );
}
