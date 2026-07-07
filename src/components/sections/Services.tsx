import {
  ArrowRight,
  FlaskConical,
  HeartPulse,
  Microscope,
  Scissors,
} from "lucide-react";

import SectionTitle from "@/components/ui/SectionTitle";

const services = [
  {
    title: "Surgical Services",
    icon: <Scissors className="h-8 w-8 text-emerald-600" />,
    description:
      "Advanced large animal surgery performed with practical field expertise and modern techniques.",
    items: [
      "Cattle C-Section",
      "Rumenotomy",
      "Hernia Repair",
      "Trauma Surgery",
    ],
  },
  {
    title: "Veterinary Medicine",
    icon: <HeartPulse className="h-8 w-8 text-emerald-600" />,
    description:
      "Comprehensive diagnosis and treatment for livestock and companion animals.",
    items: [
      "FMD & LSD",
      "Digestive Disorders",
      "Calf Diseases",
      "Mastitis Treatment",
    ],
  },
  {
    title: "Laboratory Diagnosis",
    icon: <Microscope className="h-8 w-8 text-emerald-600" />,
    description:
      "Laboratory-supported diagnosis for accurate treatment planning and disease management.",
    items: [
      "Microscopy",
      "Fecal Examination",
      "Clinical Samples",
      "Basic Laboratory Tests",
    ],
  },
  {
    title: "Emergency Field Service",
    icon: <FlaskConical className="h-8 w-8 text-emerald-600" />,
    description:
      "Rapid emergency veterinary response for critical livestock conditions in the field.",
    items: [
      "Emergency Surgery",
      "Obstetrical Cases",
      "Bloat Management",
      "Critical Care",
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-gray-50 py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Our Services"
          title="Specialized Veterinary Services"
          description="Professional veterinary care backed by practical experience, modern diagnosis, and compassionate treatment."
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="mb-6 inline-flex rounded-2xl bg-emerald-100 p-4">
                {service.icon}
              </div>

              <h3 className="text-2xl font-bold text-gray-900">
                {service.title}
              </h3>

              <p className="mt-4 leading-7 text-gray-600">
                {service.description}
              </p>

              <ul className="mt-6 space-y-3">
                {service.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-gray-700"
                  >
                    <span className="h-2 w-2 rounded-full bg-emerald-600"></span>

                    {item}
                  </li>
                ))}
              </ul>

              <button className="mt-8 inline-flex items-center gap-2 font-semibold text-emerald-700 transition group-hover:gap-3">
                Learn More
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}

        <div className="mt-20 rounded-3xl bg-emerald-700 p-8 text-center text-white md:p-12">
          <h3 className="text-3xl font-bold">
            Quality Veterinary Care You Can Trust
          </h3>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-emerald-100">
            Whether it's preventive care, emergency surgery, disease management,
            or laboratory diagnosis, Siddiqa Veterinary Clinic is committed to
            delivering professional veterinary services with compassion and
            expertise.
          </p>
        </div>
      </div>
    </section>
  );
}
