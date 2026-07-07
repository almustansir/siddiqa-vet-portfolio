import {
  Award,
  Microscope,
  ShieldCheck,
  Stethoscope,
  Syringe,
  Tractor,
  UserRound,
} from "lucide-react";
import SectionTitle from "../ui/SectionTitle";

const features = [
  {
    title: "12+ Years Experience",
    description:
      "More than a decade of practical veterinary care in livestock and field conditions.",
    icon: Award,
  },
  {
    title: "Large Animal Surgery",
    description:
      "Experienced in advanced surgical procedures for cattle and other large animals.",
    icon: Syringe,
  },
  {
    title: "Laboratory Diagnosis",
    description:
      "Laboratory-supported examinations for better diagnosis and treatment planning.",
    icon: Microscope,
  },
  {
    title: "Emergency Care",
    description:
      "Rapid response for emergency livestock cases and critical field situations.",
    icon: ShieldCheck,
  },
  {
    title: "Veterinary Training",
    description:
      "Hands-on training and mentorship for veterinary professionals.",
    icon: UserRound,
  },
  {
    title: "Rural Field Expertise",
    description:
      "Practical solutions designed for real-world farming and rural veterinary practice.",
    icon: Tractor,
  },
];

export default function About() {
  return (
    <section id="about" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Heading */}

        <SectionTitle
          eyebrow="About Us"
          title="Trusted Veterinary Care with Practical Field Expertise"
          description="Siddiqa Veterinary Clinic is a professional veterinary healthcare
            and training center dedicated to livestock and pet animal care
            throughout Bangladesh."
        />

        {/* Two Column */}

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Clinic */}

          <div className="rounded-2xl border bg-gray-50 p-8 shadow-sm">
            <div className="mb-6 flex items-center gap-3">
              <Stethoscope className="h-8 w-8 text-emerald-700" />

              <h3 className="text-2xl font-bold">Our Clinic</h3>
            </div>

            <p className="mb-6 leading-8 text-gray-600">
              Siddiqa Veterinary Clinic was established with the vision of
              providing reliable, practical, and science-based veterinary
              services for livestock owners and animal caregivers.
            </p>

            <p className="leading-8 text-gray-600">
              We combine advanced surgical care, clinical medicine,
              laboratory-supported diagnosis, emergency response services, and
              professional veterinary education to improve animal healthcare and
              farmer confidence.
            </p>
          </div>

          {/* Doctor */}

          <div className="rounded-2xl border bg-gray-50 p-8 shadow-sm">
            <div className="mb-6 flex items-center gap-3">
              <UserRound className="h-8 w-8 text-emerald-700" />

              <h3 className="text-2xl font-bold">
                Meet Dr. Sayeid Ariful Hasan
              </h3>
            </div>

            <p className="mb-6 leading-8 text-gray-600">
              Founder & Chief Veterinary Surgeon with over
              <strong> 12+ years of experience </strong>
              in large animal surgery, veterinary medicine, emergency livestock
              care, and rural veterinary practice.
            </p>

            <p className="leading-8 text-gray-600">
              His work combines practical field expertise, advanced surgical
              decision-making, emergency case management, veterinary mentorship,
              and laboratory-supported diagnosis to provide ethical and
              effective animal healthcare.
            </p>
          </div>
        </div>

        {/* Mission */}

        <div className="mt-20 rounded-3xl bg-emerald-700 p-10 text-center text-white">
          <h3 className="text-3xl font-bold">Our Mission</h3>

          <p className="mx-auto mt-6 max-w-4xl text-lg leading-8 text-emerald-50">
            To advance livestock healthcare through professional veterinary
            practice, emergency support, modern diagnosis, surgical excellence,
            and continuous veterinary education—serving both farmers and
            veterinary professionals with dedication and responsibility.
          </p>
        </div>

        {/* Why Choose Us */}

        <div className="mt-24">
          <div className="mb-12 text-center">
            <h3 className="text-4xl font-bold">Why People Trust Us</h3>

            <p className="mt-4 text-gray-600">
              Experience, ethics, practical knowledge, and compassionate care.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <Icon className="mb-5 h-10 w-10 text-emerald-700" />

                  <h4 className="mb-3 text-xl font-semibold">
                    {feature.title}
                  </h4>

                  <p className="leading-7 text-gray-600">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
