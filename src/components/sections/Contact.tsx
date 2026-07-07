import { MapPin, Phone, MessageCircle, Clock3, Send, Mail } from "lucide-react";

import SectionTitle from "@/components/ui/SectionTitle";

export default function Contact() {
  return (
    <section id="contact" className="bg-gray-50 py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Contact Us"
          title="Need Veterinary Assistance?"
          description="Whether you need emergency livestock care, veterinary consultation, or information about training programs, we're here to help."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          {/* Contact Information */}

          <div className="space-y-6">
            <div className="rounded-3xl bg-white p-8 shadow-sm">
              <h3 className="text-3xl font-bold text-gray-900">
                Siddiqa Veterinary Clinic
              </h3>

              <p className="mt-3 text-gray-600">
                Led by Dr. Sayeid Ariful Hasan
              </p>

              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="mt-1 h-6 w-6 text-emerald-600" />

                  <div>
                    <h4 className="font-semibold text-gray-900">Address</h4>

                    <p className="text-gray-600">Rangpur, Bangladesh</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="mt-1 h-6 w-6 text-emerald-600" />

                  <div>
                    <h4 className="font-semibold text-gray-900">Phone</h4>

                    <p className="text-gray-600">+880 1XXXXXXXXX</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MessageCircle className="mt-1 h-6 w-6 text-emerald-600" />

                  <div>
                    <h4 className="font-semibold text-gray-900">WhatsApp</h4>

                    <p className="text-gray-600">Available for quick support</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="mt-1 h-6 w-6 text-emerald-600" />

                  <div>
                    <h4 className="font-semibold text-gray-900">Email</h4>

                    <p className="text-gray-600">clinic@email.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock3 className="mt-1 h-6 w-6 text-emerald-600" />

                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Emergency Support
                    </h4>

                    <p className="text-gray-600">24/7 Veterinary Assistance</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Placeholder Map */}

            <div className="overflow-hidden rounded-3xl shadow-sm">
              <img
                src="https://picsum.photos/800/500?random=1001"
                alt="Map Placeholder"
                className="h-72 w-full object-cover"
              />
            </div>
          </div>

          {/* Contact Form */}

          <div className="rounded-3xl bg-white p-8 shadow-sm">
            <h3 className="text-3xl font-bold text-gray-900">
              Send Us a Message
            </h3>

            <p className="mt-3 text-gray-600">
              We'll get back to you as soon as possible.
            </p>

            <form className="mt-8 space-y-6">
              <div>
                <label className="mb-2 block font-medium text-gray-700">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="mb-2 block font-medium text-gray-700">
                  Phone Number
                </label>

                <input
                  type="tel"
                  placeholder="+880..."
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="mb-2 block font-medium text-gray-700">
                  Subject
                </label>

                <input
                  type="text"
                  placeholder="How can we help?"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="mb-2 block font-medium text-gray-700">
                  Message
                </label>

                <textarea
                  rows={6}
                  placeholder="Write your message..."
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-emerald-600"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 py-4 font-semibold text-white transition hover:bg-emerald-800"
              >
                <Send className="h-5 w-5" />
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Emergency CTA */}

        <div className="mt-20 rounded-3xl bg-emerald-700 p-8 text-center text-white md:p-12">
          <h3 className="text-3xl font-bold">
            Emergency Veterinary Support Available
          </h3>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-emerald-100">
            If your animal requires urgent medical attention, don't wait.
            Contact Siddiqa Veterinary Clinic for prompt field support and
            emergency veterinary care.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <button className="rounded-xl bg-white px-8 py-4 font-semibold text-emerald-700 transition hover:bg-gray-100">
              Call Now
            </button>

            <button className="rounded-xl border border-white px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-emerald-700">
              WhatsApp Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
