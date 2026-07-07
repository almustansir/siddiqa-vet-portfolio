import { ArrowRight, Calendar, BookOpen } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";

const posts = [
  {
    title: "Cow C-Section Management",
    category: "Surgery",
    date: "Coming Soon",
    image: "https://picsum.photos/600/400?random=21",
    excerpt:
      "Learn the essentials of planning, performing, and managing recovery after a cattle C-section.",
  },
  {
    title: "Preventing FMD Complications",
    category: "Disease Prevention",
    date: "Coming Soon",
    image: "https://picsum.photos/600/400?random=22",
    excerpt:
      "Discover practical steps farmers can take to reduce complications caused by Foot-and-Mouth Disease.",
  },
  {
    title: "Emergency Bloat Management",
    category: "Emergency Care",
    date: "Coming Soon",
    image: "https://picsum.photos/600/400?random=23",
    excerpt:
      "Recognize the early signs of bloat and understand when emergency veterinary intervention is needed.",
  },
  {
    title: "Post-Surgical Animal Care",
    category: "Recovery",
    date: "Coming Soon",
    image: "https://picsum.photos/600/400?random=24",
    excerpt:
      "Proper post-operative care is essential for faster healing and improved recovery outcomes.",
  },
];

export default function Blog() {
  return (
    <section id="blog" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle
          eyebrow="Veterinary Knowledge"
          title="Latest Articles & Resources"
          description="Educational content designed to help livestock owners, animal caregivers, and veterinary professionals make informed decisions."
        />

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {posts.map((post) => (
            <article
              key={post.title}
              className="group overflow-hidden rounded-3xl border bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-56 w-full object-cover transition duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-700">
                  {post.category}
                </span>

                <h3 className="mt-5 text-xl font-bold text-gray-900">
                  {post.title}
                </h3>

                <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
                  <Calendar className="h-4 w-4" />
                  {post.date}
                </div>

                <p className="mt-5 leading-7 text-gray-600">{post.excerpt}</p>

                <button className="mt-6 inline-flex items-center gap-2 font-semibold text-emerald-700 transition hover:gap-3">
                  Read More
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}

        <div className="mt-20 rounded-3xl bg-emerald-700 p-10 text-center text-white">
          <BookOpen className="mx-auto mb-6 h-14 w-14" />

          <h3 className="text-3xl font-bold">Learn More About Animal Health</h3>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-emerald-100">
            Our blog shares practical veterinary knowledge on surgery, livestock
            diseases, emergency care, preventive medicine, and animal management
            to support healthier animals and better farming practices.
          </p>

          <button className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-emerald-700 transition hover:bg-gray-100">
            View All Articles
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
