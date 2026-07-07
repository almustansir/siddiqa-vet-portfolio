import {
  FlaskConical,
  HeartPulse,
  Scissors,
  Siren,
  ArrowRight,
} from "lucide-react";
import SectionTitle from "../ui/SectionTitle";

const services = [
  {
    title: "Surgical Services",
    icon: Scissors,
    description:
      "Advanced large animal surgical procedures performed under field and clinical conditions.",
    items: [
      "Cattle C-Section",
      "Rumenotomy",
      "Hernia Repair",
      "Upward Patella Fixation",
      "Trauma & Emergency Surgery",
    ],
  },
  {
    title: "Veterinary Medicine",
    icon: HeartPulse,
    description:
      "Comprehensive diagnosis and treatment of common and complex livestock diseases.",
    items: [
      "FMD & LSD Management",
      "Digestive Disorders",
      "Calf Diseases",
      "Mastitis Treatment",
      "Infectious Diseases",
    ],
  },
  {
    title: "Laboratory Diagnostics",
    icon: FlaskConical,
    description:
      "Laboratory-supported diagnosis for more accurate treatment planning.",
    items: [
      "Microscopic Examination",
      "Fecal Examination",
      "Clinical Sample Evaluation",
      "Basic Laboratory Diagnosis",
      "Veterinary Hematology",
    ],
  },
  {
    title: "Emergency Field Service",
    icon: Siren,
    description:
      "Rapid emergency veterinary support for critical livestock conditions.",
    items: [
      "Emergency Surgery",
      "Obstetrical Emergencies",
      "Field Visits",
      "Critical Care",
      "24/7 Support",
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-gray-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}

        <SectionTitle
          eyebrow="Our Services"
          title="Specialized Veterinary Services"
          description="We provide professional veterinary care for livestock and pets,
            combining practical field experience with modern veterinary medicine
            and laboratory-supported diagnosis."
        />

        {/* Cards */}

        <div className="grid gap-8 md:grid-cols-2">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="rounded-3xl border bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100">
                  <Icon className="h-8 w-8 text-emerald-700" />
                </div>

                <h3 className="text-2xl font-bold">{service.title}</h3>

                <p className="mt-4 text-gray-600 leading-7">
                  {service.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-gray-700"
                    >
                      <span className="h-2 w-2 rounded-full bg-emerald-600" />

                      {item}
                    </li>
                  ))}
                </ul>

                <button className="mt-8 inline-flex items-center gap-2 font-semibold text-emerald-700 transition hover:gap-3">
                  Learn More
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
