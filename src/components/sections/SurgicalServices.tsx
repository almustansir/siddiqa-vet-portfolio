import { ArrowRight, Scissors } from "lucide-react";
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
  "Soft Tissue Surgical Procedures",
];

export default function SurgicalServices() {
  return (
    <section id="surgery" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle
          eyebrow="Surgical Excellence"
          title="Advanced Large Animal Surgical Services"
          description="Siddiqa Veterinary Clinic provides advanced surgical care for livestock, combining practical field experience with modern surgical techniques to deliver safe and effective treatment."
        />

        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left Content */}
          <div>
            <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100">
              <Scissors className="h-8 w-8 text-emerald-700" />
            </div>

            <h3 className="text-3xl font-bold text-gray-900">
              Experienced Surgical Care
            </h3>

            <p className="mt-6 leading-8 text-gray-600">
              Led by <strong>Dr. Sayeid Ariful Hasan</strong>, the clinic
              routinely manages planned and emergency surgical procedures for
              cattle and other large animals. Every case is approached with
              careful diagnosis, proper surgical planning, and practical
              field-based decision making.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              From emergency obstetrical cases to trauma management, our goal is
              to improve animal welfare while supporting livestock owners with
              reliable veterinary care.
            </p>

            <button className="mt-8 inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-6 py-3 font-semibold text-white transition hover:bg-emerald-800">
              Learn More
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>

          {/* Right Grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            {surgeries.map((surgery) => (
              <div
                key={surgery}
                className="rounded-xl border bg-gray-50 p-5 transition hover:border-emerald-600 hover:shadow-md"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-1 h-3 w-3 rounded-full bg-emerald-600" />

                  <p className="font-medium text-gray-800">{surgery}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Highlight */}
        <div className="mt-20 rounded-3xl bg-emerald-700 p-10 text-center text-white">
          <h3 className="text-3xl font-bold">Emergency Surgical Support</h3>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-emerald-50">
            We provide emergency surgical support for livestock under
            challenging field conditions, helping farmers respond quickly to
            critical situations where timely intervention can make all the
            difference.
          </p>
        </div>
      </div>
    </section>
  );
}
