import {
  GraduationCap,
  Users,
  BadgeCheck,
  BriefcaseMedical,
  ArrowRight,
} from "lucide-react";

import SectionTitle from "@/components/ui/SectionTitle";

const stats = [
  {
    number: "500+",
    label: "Veterinarians Trained",
  },
  {
    number: "50+",
    label: "Surgical Trainees",
  },
  {
    number: "12+",
    label: "Years of Experience",
  },
  {
    number: "Hands-On",
    label: "Field-Based Learning",
  },
];

const programs = [
  {
    title: "Large Animal Clinical Medicine",
    description:
      "Practical diagnosis, treatment planning, and disease management for livestock under real field conditions.",
    icon: BriefcaseMedical,
  },
  {
    title: "Emergency Field Practice",
    description:
      "Decision-making and rapid response techniques for emergency livestock cases.",
    icon: BadgeCheck,
  },
  {
    title: "Surgical Techniques",
    description:
      "Hands-on surgical procedures including preparation, execution, and post-operative management.",
    icon: GraduationCap,
  },
  {
    title: "Veterinary Mentorship",
    description:
      "Guidance for students and practicing veterinarians to build confidence and practical clinical skills.",
    icon: Users,
  },
];

export default function Training() {
  return (
    <section id="training" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle
          eyebrow="Training & Workshops"
          title="Veterinary Training & Professional Development"
          description="Sharing practical knowledge and field experience to strengthen the next generation of veterinary professionals."
        />

        {/* Statistics */}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl bg-emerald-700 p-8 text-center text-white shadow-lg"
            >
              <h3 className="text-5xl font-extrabold">{stat.number}</h3>

              <p className="mt-4 text-lg text-emerald-100">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Programs */}

        <div className="mt-24 grid gap-8 md:grid-cols-2">
          {programs.map((program) => {
            const Icon = program.icon;

            return (
              <div
                key={program.title}
                className="rounded-2xl border p-8 transition hover:-translate-y-2 hover:border-emerald-600 hover:shadow-xl"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100">
                  <Icon className="h-8 w-8 text-emerald-700" />
                </div>

                <h3 className="text-2xl font-bold">{program.title}</h3>

                <p className="mt-4 leading-8 text-gray-600">
                  {program.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Philosophy */}

        <div className="mt-24 rounded-3xl bg-gray-50 p-10">
          <h3 className="text-3xl font-bold text-gray-900">
            Our Training Philosophy
          </h3>

          <p className="mt-6 leading-8 text-gray-600">
            We believe veterinary education should extend beyond classrooms.
            Through practical field exposure, real clinical cases, and hands-on
            surgical demonstrations, veterinarians gain the confidence and
            skills needed to deliver better animal healthcare.
          </p>

          <p className="mt-6 leading-8 text-gray-600">
            Every workshop is designed to bridge the gap between academic
            knowledge and practical veterinary practice, helping participants
            make sound clinical decisions in real-world situations.
          </p>
        </div>

        {/* CTA */}

        <div className="mt-20 rounded-3xl bg-emerald-700 p-10 text-center text-white">
          <GraduationCap className="mx-auto mb-6 h-14 w-14" />

          <h3 className="text-3xl font-bold">
            Interested in Veterinary Training?
          </h3>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-emerald-100">
            Join practical workshops and mentorship programs focused on large
            animal medicine, emergency care, surgical techniques, and
            field-based veterinary practice.
          </p>

          <button className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-emerald-700 transition hover:bg-gray-100">
            Contact for Training
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
