import { MapPin, Phone, Mail, MessageCircle, HeartPulse } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Clinic */}

          <div>
            <h3 className="text-2xl font-bold text-white">
              Siddiqa Veterinary Clinic
            </h3>

            <p className="mt-3 text-emerald-400">
              Led by Dr. Sayeid Ariful Hasan
            </p>

            <p className="mt-6 leading-8">
              Professional veterinary services focused on surgery, medicine,
              laboratory diagnosis, emergency field care, and veterinary
              education.
            </p>
          </div>

          {/* Quick Links */}

          <div>
            <h4 className="mb-5 text-xl font-semibold text-white">
              Quick Links
            </h4>

            <ul className="space-y-3">
              <li>
                <a href="#home" className="hover:text-emerald-400">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-emerald-400">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-emerald-400">
                  Services
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-emerald-400">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#blog" className="hover:text-emerald-400">
                  Blog
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-emerald-400">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}

          <div>
            <h4 className="mb-5 text-xl font-semibold text-white">Services</h4>

            <ul className="space-y-3">
              <li>Large Animal Surgery</li>
              <li>Veterinary Medicine</li>
              <li>Laboratory Diagnosis</li>
              <li>Emergency Field Service</li>
              <li>Veterinary Training</li>
            </ul>
          </div>

          {/* Contact */}

          <div>
            <h4 className="mb-5 text-xl font-semibold text-white">Contact</h4>

            <div className="space-y-5">
              <div className="flex gap-3">
                <MapPin className="mt-1 h-5 w-5 text-emerald-400" />
                <span>Rangpur, Bangladesh</span>
              </div>

              <div className="flex gap-3">
                <Phone className="mt-1 h-5 w-5 text-emerald-400" />
                <span>+880 1XXXXXXXXX</span>
              </div>

              <div className="flex gap-3">
                <Mail className="mt-1 h-5 w-5 text-emerald-400" />
                <span>clinic@email.com</span>
              </div>

              <div className="flex gap-3">
                <MessageCircle className="mt-1 h-5 w-5 text-emerald-400" />
                <span>WhatsApp Available</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}

        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-gray-700 pt-8 md:flex-row">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} Siddiqa Veterinary Clinic. All rights
            reserved.
          </p>

          <div className="flex items-center gap-2 text-sm text-gray-400">
            Built with
            <HeartPulse className="h-4 w-4 text-red-500" />
            for Animal Healthcare
          </div>
        </div>
      </div>
    </footer>
  );
}
