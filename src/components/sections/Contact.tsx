import {
  MapPin,
  Phone,
  MessageCircle,
  Clock,
  Send,
  Ambulance,
} from "lucide-react";

import SectionTitle from "@/components/ui/SectionTitle";

export default function Contact() {
  return (
    <section id="contact" className="bg-gray-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle
          eyebrow="Contact Us"
          title="Need Emergency Veterinary Support?"
          description="We're here to help livestock owners, pet owners, and veterinary professionals with expert care and emergency field services."
        />

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Left */}

          <div className="space-y-8">
            <div className="rounded-3xl bg-white p-8 shadow-sm">
              <h3 className="mb-8 text-2xl font-bold">Clinic Information</h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="mt-1 h-6 w-6 text-emerald-700" />

                  <div>
                    <h4 className="font-semibold">Address</h4>

                    <p className="text-gray-600">Rangpur, Bangladesh</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="mt-1 h-6 w-6 text-emerald-700" />

                  <div>
                    <h4 className="font-semibold">Phone</h4>

                    <p className="text-gray-600">+880 1XXXXXXXXX</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MessageCircle className="mt-1 h-6 w-6 text-emerald-700" />

                  <div>
                    <h4 className="font-semibold">WhatsApp</h4>

                    <p className="text-gray-600">
                      Available for appointments & emergency support
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="mt-1 h-6 w-6 text-emerald-700" />

                  <div>
                    <h4 className="font-semibold">Emergency Service</h4>

                    <p className="text-gray-600">
                      24 / 7 Emergency Field Support
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}

            <div className="flex h-72 items-center justify-center rounded-3xl border-2 border-dashed border-gray-300 bg-white">
              <div className="text-center">
                <MapPin className="mx-auto mb-4 h-12 w-12 text-gray-400" />

                <h3 className="text-xl font-semibold">Google Maps</h3>

                <p className="mt-2 text-gray-500">Map will be embedded here.</p>
              </div>
            </div>
          </div>

          {/* Right */}

          <div className="rounded-3xl bg-white p-8 shadow-sm">
            <h3 className="mb-8 text-2xl font-bold">Send Us a Message</h3>

            <form className="space-y-6">
              <div>
                <label className="mb-2 block font-medium">Full Name</label>

                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full rounded-xl border p-4 outline-none transition focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="mb-2 block font-medium">Phone Number</label>

                <input
                  type="tel"
                  placeholder="+880..."
                  className="w-full rounded-xl border p-4 outline-none transition focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="mb-2 block font-medium">
                  Email (Optional)
                </label>

                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-xl border p-4 outline-none transition focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="mb-2 block font-medium">Message</label>

                <textarea
                  rows={5}
                  placeholder="How can we help you?"
                  className="w-full rounded-xl border p-4 outline-none transition focus:border-emerald-600"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-3 rounded-xl bg-emerald-700 px-8 py-4 font-semibold text-white transition hover:bg-emerald-800"
              >
                <Send className="h-5 w-5" />
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Emergency CTA */}

        <div className="mt-24 rounded-3xl bg-emerald-700 p-12 text-center text-white">
          <Ambulance className="mx-auto mb-6 h-14 w-14" />

          <h2 className="text-4xl font-bold">
            Emergency Veterinary Support Available
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-emerald-100">
            If your animal requires urgent veterinary attention, don't wait.
            Contact Siddiqa Veterinary Clinic immediately for rapid field
            support and emergency veterinary care.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-6">
            <button className="rounded-xl bg-white px-8 py-4 font-semibold text-emerald-700 transition hover:bg-gray-100">
              📞 Call Now
            </button>

            <button className="rounded-xl border border-white px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-emerald-700">
              💬 WhatsApp
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
