import { ArrowUp, MapPin, Phone, MessageCircle, Clock3 } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Training", href: "#training" },
  { label: "Gallery", href: "#gallery" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Clinic */}

          <div>
            <h2 className="text-2xl font-bold text-white">
              Siddiqa Veterinary Clinic
            </h2>

            <p className="mt-2 text-emerald-400">
              Led by Dr. Sayeid Ariful Hasan
            </p>

            <p className="mt-6 leading-7">
              Professional veterinary care specializing in large animal surgery,
              clinical medicine, laboratory diagnosis, emergency services, and
              veterinary training.
            </p>
          </div>

          {/* Quick Links */}

          <div>
            <h3 className="text-lg font-semibold text-white">Quick Links</h3>

            <ul className="mt-6 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition hover:text-emerald-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}

          <div>
            <h3 className="text-lg font-semibold text-white">Contact</h3>

            <div className="mt-6 space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 text-emerald-400" />

                <span>Rangpur, Bangladesh</span>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-1 h-5 w-5 text-emerald-400" />

                <span>+880 1XXXXXXXXX</span>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle className="mt-1 h-5 w-5 text-emerald-400" />

                <span>WhatsApp Available</span>
              </div>

              <div className="flex items-start gap-3">
                <Clock3 className="mt-1 h-5 w-5 text-emerald-400" />

                <span>24/7 Emergency Support</span>
              </div>
            </div>
          </div>

          {/* Emergency CTA */}

          <div>
            <h3 className="text-lg font-semibold text-white">
              Need Immediate Help?
            </h3>

            <p className="mt-6 leading-7">
              Emergency veterinary support is available for livestock and pets.
              Contact us anytime for urgent assistance.
            </p>

            <button className="mt-8 w-full rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700">
              Emergency Contact
            </button>
          </div>
        </div>

        {/* Divider */}

        <div className="my-10 border-t border-slate-800" />

        {/* Bottom */}

        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <p className="text-center text-sm text-gray-400 md:text-left">
            © {new Date().getFullYear()} Siddiqa Veterinary Clinic. All rights
            reserved.
          </p>

          <a
            href="#home"
            className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-5 py-2 text-sm transition hover:border-emerald-500 hover:text-emerald-400"
          >
            Back to Top
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
