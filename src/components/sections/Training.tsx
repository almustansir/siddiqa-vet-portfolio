import {
  GraduationCap,
  Users,
  Scissors,
  BriefcaseMedical,
  School,
  ArrowRight,
  CircleCheck,
} from "lucide-react";

import SectionTitle from "@/components/ui/SectionTitle";

const programs = [
  "Large Animal Clinical Medicine",
  "Emergency Field Practice",
  "Large Animal Surgery",
  "Clinical Decision Making",
  "Hands-On Rural Veterinary Training",
  "Case-Based Learning",
  "Field Problem Solving",
  "Veterinary Mentorship",
];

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
    number: "100%",
    label: "Practical Learning",
  },
];

export default function Training() {
  return (
    <section id="training" className="bg-white py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Training & Workshops"
          title="Veterinary Training & Professional Development"
          description="Helping veterinarians develop practical clinical skills through field-based learning, surgery, and hands-on mentorship."
        />

        {/* Hero Image */}

        <div className="mt-16 overflow-hidden rounded-3xl shadow-xl">
          <img
            src="https://picsum.photos/1400/650?random=601"
            alt="Veterinary Training"
            className="h-72 w-full object-cover md:h-96"
          />
        </div>

        {/* Intro */}

        <div className="mx-auto mt-12 max-w-4xl text-center">
          <h3 className="text-3xl font-bold text-gray-900">
            Learn From Real Veterinary Cases
          </h3>

          <p className="mt-6 leading-8 text-gray-600">
            Dr. Sayeid Ariful Hasan has trained hundreds of veterinary
            professionals through practical workshops, clinical mentoring,
            surgical demonstrations, and rural field experience.
          </p>
        </div>

        {/* Statistics */}

        <div className="mt-16 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl bg-emerald-50 p-8 text-center"
            >
              <h3 className="text-4xl font-bold text-emerald-700">
                {stat.number}
              </h3>

              <p className="mt-3 text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Programs */}

        <div className="mt-20 grid gap-12 lg:grid-cols-2">
          {/* Left */}

          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
              <School className="h-4 w-4" />
              Training Programs
            </div>

            <h3 className="mt-6 text-3xl font-bold text-gray-900">
              Practical Veterinary Education
            </h3>

            <p className="mt-6 leading-8 text-gray-600">
              Every workshop focuses on developing practical skills that
              veterinarians can immediately apply in real clinical and field
              situations.
            </p>

            <div className="mt-10 grid gap-4">
              {programs.map((program) => (
                <div
                  key={program}
                  className="flex items-center gap-3 rounded-xl border bg-gray-50 p-4"
                >
                  <CircleCheck className="h-5 w-5 text-emerald-600" />

                  <span>{program}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}

          <div className="grid gap-6">
            <div className="rounded-3xl bg-white p-8 shadow-md">
              <GraduationCap className="mb-5 h-10 w-10 text-emerald-700" />

              <h4 className="text-2xl font-bold">Clinical Medicine</h4>

              <p className="mt-4 leading-7 text-gray-600">
                Diagnosis, treatment planning, and practical disease management
                through real-life case discussions.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-md">
              <Scissors className="mb-5 h-10 w-10 text-emerald-700" />

              <h4 className="text-2xl font-bold">Surgical Workshops</h4>

              <p className="mt-4 leading-7 text-gray-600">
                Hands-on surgical demonstrations covering common and emergency
                large animal procedures.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-md">
              <BriefcaseMedical className="mb-5 h-10 w-10 text-emerald-700" />

              <h4 className="text-2xl font-bold">Emergency Field Practice</h4>

              <p className="mt-4 leading-7 text-gray-600">
                Learn how to diagnose and manage challenging livestock
                emergencies under real field conditions.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}

        <div className="mt-20 rounded-3xl bg-emerald-700 p-8 text-center text-white md:p-12">
          <Users className="mx-auto mb-6 h-14 w-14" />

          <h3 className="text-3xl font-bold">
            Interested in a Veterinary Workshop?
          </h3>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-emerald-100">
            Whether you're a veterinary student, a newly graduated veterinarian,
            or an experienced practitioner looking to sharpen your clinical and
            surgical skills, our practical training programs are designed to
            help you grow.
          </p>

          <button className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 font-semibold text-emerald-700 transition hover:bg-gray-100">
            Learn About Upcoming Workshops
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
