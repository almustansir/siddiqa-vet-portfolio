import {
  MapPin,
  Phone,
  MessageCircle,
  Award,
  GraduationCap,
  Stethoscope,
  Clock,
} from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://picsum.photos/1920/1080?random=100')",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/65" />

      {/* Content */}
      <div className="relative mx-auto max-w-7xl px-6 py-24 lg:py-32">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* LEFT SIDE */}

          <div>
            {/* Top Badge */}

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm text-white backdrop-blur">
              <MapPin className="h-4 w-4" />
              Rangpur, Bangladesh
            </div>

            <h1 className="text-5xl font-extrabold leading-tight text-white md:text-7xl">
              Siddiqa Veterinary Clinic
            </h1>

            <p className="mt-5 text-2xl font-medium text-emerald-300">
              Trusted Veterinary Care for Livestock & Pets
            </p>

            <div className="mt-10 space-y-2">
              <h2 className="text-3xl font-bold text-white">
                Dr. Sayeid Ariful Hasan
              </h2>

              <p className="text-lg text-gray-200">
                Founder & Chief Veterinary Surgeon
              </p>

              <p className="text-gray-300">
                Large Animal Specialist • Veterinary Trainer
              </p>
            </div>

            {/* Highlights */}

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="flex items-center gap-3 text-white">
                <Stethoscope className="h-5 w-5 text-emerald-400" />
                Advanced Large Animal Surgery
              </div>

              <div className="flex items-center gap-3 text-white">
                <GraduationCap className="h-5 w-5 text-emerald-400" />
                500+ Veterinarians Trained
              </div>

              <div className="flex items-center gap-3 text-white">
                <Award className="h-5 w-5 text-emerald-400" />
                50+ Surgical Trainees
              </div>

              <div className="flex items-center gap-3 text-white">
                <Clock className="h-5 w-5 text-emerald-400" />
                24/7 Emergency Support
              </div>
            </div>

            {/* Buttons */}

            <div className="mt-12 flex flex-wrap gap-5">
              <button className="flex items-center gap-2 rounded-xl bg-emerald-600 px-8 py-4 font-semibold text-white transition hover:bg-emerald-700">
                <Phone className="h-5 w-5" />
                Emergency Call
              </button>

              <button className="flex items-center gap-2 rounded-xl border border-white px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-black">
                <MessageCircle className="h-5 w-5" />
                WhatsApp
              </button>
            </div>

            {/* Stats */}

            <div className="mt-16 grid grid-cols-2 gap-8 border-t border-white/20 pt-10 md:grid-cols-4">
              <div>
                <h3 className="text-4xl font-bold text-white">12+</h3>

                <p className="mt-2 text-gray-300">Years Experience</p>
              </div>

              <div>
                <h3 className="text-4xl font-bold text-white">500+</h3>

                <p className="mt-2 text-gray-300">Veterinarians Trained</p>
              </div>

              <div>
                <h3 className="text-4xl font-bold text-white">50+</h3>

                <p className="mt-2 text-gray-300">Surgical Trainees</p>
              </div>

              <div>
                <h3 className="text-4xl font-bold text-white">24/7</h3>

                <p className="mt-2 text-gray-300">Emergency Support</p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}

          <div className="flex justify-center lg:justify-end">
            <div className="rounded-3xl border border-white/20 bg-white/10 p-5 shadow-2xl backdrop-blur">
              <img
                src="https://picsum.photos/500/650?random=200"
                alt="Dr. Sayeid Ariful Hasan"
                className="h-137.5 w-105 rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
