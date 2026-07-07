import { Camera, ArrowRight } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";

const galleryItems = [
  {
    title: "Large Animal Surgery",
    category: "Surgical Case",
    image: "https://picsum.photos/600/400?random=1",
  },
  {
    title: "Emergency Field Visit",
    category: "Field Service",
    image: "https://picsum.photos/600/400?random=2",
  },
  {
    title: "Veterinary Training Workshop",
    category: "Training",
    image: "https://picsum.photos/600/400?random=3",
  },
  {
    title: "Clinical Diagnosis",
    category: "Laboratory",
    image: "https://picsum.photos/600/400?random=4",
  },
  {
    title: "Livestock Treatment",
    category: "Veterinary Medicine",
    image: "https://picsum.photos/600/400?random=5",
  },
  {
    title: "Recovery & Follow-Up",
    category: "Patient Care",
    image: "https://picsum.photos/600/400?random=6",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="bg-gray-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle
          eyebrow="Case Studies / Gallery"
          title="Field Experience & Surgical Expertise"
          description="A glimpse into our work—from emergency field visits and surgical procedures to veterinary training and compassionate animal care."
        />

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((item) => (
            <div
              key={item.title}
              className="group overflow-hidden rounded-3xl bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-64 w-full object-cover transition duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-700">
                  {item.category}
                </span>

                <h3 className="mt-4 text-2xl font-bold text-gray-900">
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  This placeholder will later be replaced with a real case
                  study, procedure summary, or gallery description.
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 rounded-3xl bg-white p-10 shadow-sm">
          <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
            <div className="flex items-center gap-5">
              <div className="rounded-2xl bg-emerald-100 p-4">
                <Camera className="h-10 w-10 text-emerald-700" />
              </div>

              <div>
                <h3 className="text-3xl font-bold text-gray-900">
                  Real Cases. Real Results.
                </h3>

                <p className="mt-2 text-gray-600">
                  Browse our surgical procedures, emergency field visits,
                  workshops, and successful treatment outcomes.
                </p>
              </div>
            </div>

            <button className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-6 py-3 font-semibold text-white transition hover:bg-emerald-800">
              View Full Gallery
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
