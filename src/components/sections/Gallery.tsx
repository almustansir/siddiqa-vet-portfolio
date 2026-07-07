import {
  Camera,
  Images,
  Scissors,
  Truck,
  GraduationCap,
  ArrowRight,
} from "lucide-react";

import SectionTitle from "@/components/ui/SectionTitle";

const gallery = Array.from({ length: 8 }, (_, i) => ({
  id: i + 1,
  image: `https://picsum.photos/600/600?random=${700 + i}`,
}));

const highlights = [
  {
    icon: <Scissors className="h-8 w-8 text-emerald-700" />,
    title: "50+ Surgical Procedures",
    description: "Complex and emergency large animal surgeries.",
  },
  {
    icon: <Truck className="h-8 w-8 text-emerald-700" />,
    title: "Field Veterinary Care",
    description: "Emergency livestock treatment in real field conditions.",
  },
  {
    icon: <GraduationCap className="h-8 w-8 text-emerald-700" />,
    title: "Veterinary Training",
    description: "Hands-on workshops and professional mentoring.",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="bg-gray-50 py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Gallery"
          title="Field Cases & Clinical Experience"
          description="A glimpse into our surgical procedures, emergency veterinary services, clinical practice, and professional training activities."
        />

        {/* Featured Image */}

        <div className="mt-16 overflow-hidden rounded-3xl shadow-xl">
          <img
            src="https://picsum.photos/1400/700?random=800"
            alt="Featured Veterinary Case"
            className="h-72 w-full object-cover transition duration-500 hover:scale-105 md:h-112.5"
          />
        </div>

        {/* Gallery Grid */}

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {gallery.map((photo) => (
            <div
              key={photo.id}
              className="group overflow-hidden rounded-2xl shadow-md"
            >
              <img
                src={photo.image}
                alt={`Gallery ${photo.id}`}
                className="aspect-square w-full object-cover transition duration-500 group-hover:scale-110"
              />
            </div>
          ))}
        </div>

        {/* Highlights */}

        <div className="mt-20 grid gap-6 md:grid-cols-3">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl bg-white p-8 text-center shadow-sm transition hover:-translate-y-2 hover:shadow-lg"
            >
              <div className="mb-6 inline-flex rounded-2xl bg-emerald-100 p-4">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold text-gray-900">{item.title}</h3>

              <p className="mt-4 leading-7 text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>

        {/* CTA */}

        <div className="mt-20 rounded-3xl bg-emerald-700 p-8 text-center text-white md:p-12">
          <Images className="mx-auto mb-6 h-14 w-14" />

          <h3 className="text-3xl font-bold">More Cases Coming Soon</h3>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-emerald-100">
            This gallery will soon feature real surgical procedures, emergency
            field visits, veterinary workshops, and successful treatment cases
            from Siddiqa Veterinary Clinic.
          </p>

          <button className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 font-semibold text-emerald-700 transition hover:bg-gray-100">
            <Camera className="h-5 w-5" />
            View Complete Gallery
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
