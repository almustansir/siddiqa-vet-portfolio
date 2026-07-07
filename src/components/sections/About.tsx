import {
  Building2,
  Microscope,
  ShieldCheck,
  Stethoscope,
  GraduationCap,
  Scissors,
  HeartHandshake,
  Award,
} from "lucide-react";

import SectionTitle from "@/components/ui/SectionTitle";

const features = [
  {
    icon: <Building2 className="h-6 w-6 text-emerald-600" />,
    title: "Field-Based Expertise",
    description:
      "Practical veterinary care built on years of real-world livestock and pet healthcare.",
  },
  {
    icon: <Scissors className="h-6 w-6 text-emerald-600" />,
    title: "Advanced Surgery",
    description:
      "Experienced in large animal surgical procedures and emergency operations.",
  },
  {
    icon: <Microscope className="h-6 w-6 text-emerald-600" />,
    title: "Laboratory Diagnosis",
    description:
      "Evidence-based diagnosis through microscopy and laboratory-supported evaluations.",
  },
  {
    icon: <GraduationCap className="h-6 w-6 text-emerald-600" />,
    title: "Veterinary Training",
    description:
      "Providing hands-on mentorship and clinical training for veterinary professionals.",
  },
];

export default function About() {
  return (
    <section id="about" className="bg-white py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="About Us"
          title="Trusted Veterinary Care with Practical Field Expertise"
          description="Siddiqa Veterinary Clinic provides professional veterinary healthcare, surgery, emergency services, laboratory diagnosis, and veterinary education throughout Bangladesh."
        />

        {/* Main Content */}

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-2">
          {/* Left */}

          <div>
            <div className="overflow-hidden rounded-3xl shadow-xl">
              <img
                src="https://picsum.photos/700/850?random=301"
                alt="Veterinary Clinic"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Right */}

          <div>
            <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
              Led by Dr. Sayeid Ariful Hasan
            </span>

            <h2 className="mt-6 text-3xl font-bold text-gray-900 sm:text-4xl">
              Professional Veterinary Healthcare Built on Experience
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Siddiqa Veterinary Clinic combines over 12 years of practical
              veterinary experience with modern diagnostic methods, advanced
              surgical procedures, emergency livestock care, and professional
              veterinary training.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              Our mission is to provide ethical, science-based veterinary care
              that improves animal health while supporting livestock owners, pet
              owners, and veterinary professionals.
            </p>

            {/* Stats */}

            <div className="mt-10 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-emerald-50 p-6">
                <h3 className="text-3xl font-bold text-emerald-700">12+</h3>
                <p className="mt-2 text-gray-600">Years of Experience</p>
              </div>

              <div className="rounded-2xl bg-emerald-50 p-6">
                <h3 className="text-3xl font-bold text-emerald-700">500+</h3>
                <p className="mt-2 text-gray-600">Veterinarians Trained</p>
              </div>

              <div className="rounded-2xl bg-emerald-50 p-6">
                <h3 className="text-3xl font-bold text-emerald-700">50+</h3>
                <p className="mt-2 text-gray-600">Surgical Trainees</p>
              </div>

              <div className="rounded-2xl bg-emerald-50 p-6">
                <h3 className="text-3xl font-bold text-emerald-700">24/7</h3>
                <p className="mt-2 text-gray-600">Emergency Support</p>
              </div>
            </div>
          </div>
        </div>

        {/* Features */}

        <div className="mt-20 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-lg"
            >
              <div className="mb-5 inline-flex rounded-xl bg-emerald-100 p-3">
                {feature.icon}
              </div>

              <h3 className="text-xl font-bold text-gray-900">
                {feature.title}
              </h3>

              <p className="mt-4 leading-7 text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Philosophy */}

        <div className="mt-20 rounded-3xl bg-emerald-700 p-8 text-white md:p-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center">
            <div className="rounded-2xl bg-white/10 p-4">
              <HeartHandshake className="h-12 w-12" />
            </div>

            <div className="flex-1">
              <h3 className="text-3xl font-bold">Our Veterinary Philosophy</h3>

              <p className="mt-4 max-w-4xl leading-8 text-emerald-100">
                We believe veterinary care should be practical, ethical,
                science-based, and accessible. Every diagnosis, treatment, and
                surgical decision is guided by experience, compassion, and a
                commitment to improving animal health.
              </p>
            </div>
          </div>
        </div>

        {/* Why Trust Us */}

        <div className="mt-20">
          <SectionTitle
            eyebrow="Why Choose Us"
            title="Why Farmers & Veterinary Professionals Trust Us"
            description="Years of experience, practical expertise, and a commitment to quality veterinary care."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "12+ Years of Veterinary Experience",
              "Advanced Large Animal Surgery",
              "Emergency Field Expertise",
              "Laboratory-Supported Diagnosis",
              "Veterinary Training & Mentorship",
              "Trusted by Livestock Farmers",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-4 rounded-2xl border bg-white p-6 shadow-sm"
              >
                <Award className="h-7 w-7 text-emerald-600" />

                <span className="font-medium text-gray-800">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
