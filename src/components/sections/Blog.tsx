import { ArrowRight, BookOpen, Calendar, Clock, User } from "lucide-react";

import SectionTitle from "@/components/ui/SectionTitle";

const posts = [
  {
    title: "Cow C-Section Management",
    category: "Surgery",
    readTime: "6 min read",
    image: "https://picsum.photos/700/500?random=901",
    date: "June 2026",
  },
  {
    title: "FMD Complication Prevention",
    category: "Clinical Medicine",
    readTime: "5 min read",
    image: "https://picsum.photos/700/500?random=902",
    date: "May 2026",
  },
  {
    title: "Emergency Bloat Management",
    category: "Emergency Care",
    readTime: "7 min read",
    image: "https://picsum.photos/700/500?random=903",
    date: "April 2026",
  },
];

export default function Blog() {
  return (
    <section id="blog" className="bg-white py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Knowledge Center"
          title="Veterinary Articles & Clinical Insights"
          description="Educational resources covering surgery, clinical medicine, emergency care, livestock management, and practical veterinary knowledge."
        />

        {/* Featured Articles */}

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.title}
              className="group overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Image */}

              <div className="overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content */}

              <div className="p-8">
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">
                  {post.category}
                </span>

                <h3 className="mt-5 text-2xl font-bold text-gray-900">
                  {post.title}
                </h3>

                <div className="mt-5 flex flex-wrap gap-4 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    {post.date}
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    {post.readTime}
                  </div>
                </div>

                <p className="mt-6 leading-7 text-gray-600">
                  Practical guidance based on clinical experience, field cases,
                  and evidence-based veterinary medicine.
                </p>

                <button className="mt-8 inline-flex items-center gap-2 font-semibold text-emerald-700 transition group-hover:gap-3">
                  Read Article
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Banner */}

        <div className="mt-20 rounded-3xl bg-emerald-700 p-8 text-center text-white md:p-12">
          <BookOpen className="mx-auto mb-6 h-14 w-14" />

          <h3 className="text-3xl font-bold">
            Learn Through Practical Veterinary Knowledge
          </h3>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-emerald-100">
            Our blog shares practical tips, surgical insights, emergency
            management techniques, livestock healthcare guidance, and
            educational resources for veterinarians, students, and animal
            owners.
          </p>

          <button className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 font-semibold text-emerald-700 transition hover:bg-gray-100">
            <User className="h-5 w-5" />
            Browse All Articles
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
