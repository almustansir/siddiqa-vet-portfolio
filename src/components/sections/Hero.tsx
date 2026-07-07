import {
  Award,
  Clock,
  GraduationCap,
  MapPin,
  MessageCircle,
  Phone,
  Stethoscope,
} from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden">
      {/* Background */}

      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://picsum.photos/1920/1080?random=100')",
        }}
      />

      <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/65 to-black/40" />

      {/* Content */}

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Left */}

          <div>
            {/* Location */}

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white backdrop-blur">
              <MapPin className="h-4 w-4 text-emerald-400" />
              Rangpur, Bangladesh
            </div>

            {/* Title */}

            <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
              Siddiqa Veterinary Clinic
            </h1>

            <p className="mt-5 text-lg font-medium text-emerald-300 sm:text-xl lg:text-2xl">
              Trusted Veterinary Care for Livestock & Pets
            </p>

            {/* Doctor */}

            <div className="mt-10">
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Dr. Sayeid Ariful Hasan
              </h2>

              <p className="mt-2 text-gray-200">
                Founder & Chief Veterinary Surgeon
              </p>

              <p className="text-gray-300">
                Large Animal Specialist • Veterinary Trainer
              </p>
            </div>

            {/* Features */}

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

            <div className="mt-12 flex flex-col gap-4 sm:flex-row">
              <button className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-8 py-4 font-semibold text-white transition hover:bg-emerald-700">
                <Phone className="h-5 w-5" />
                Emergency Call
              </button>

              <button className="flex items-center justify-center gap-2 rounded-xl border border-white px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-black">
                <MessageCircle className="h-5 w-5" />
                WhatsApp
              </button>
            </div>

            {/* Stats */}

            <div className="mt-14 grid grid-cols-2 gap-6 border-t border-white/20 pt-8 lg:grid-cols-4">
              <div>
                <h3 className="text-3xl font-bold text-white lg:text-4xl">
                  12+
                </h3>

                <p className="mt-2 text-sm text-gray-300">Years Experience</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-white lg:text-4xl">
                  500+
                </h3>

                <p className="mt-2 text-sm text-gray-300">
                  Veterinarians Trained
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-white lg:text-4xl">
                  50+
                </h3>

                <p className="mt-2 text-sm text-gray-300">Surgical Trainees</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-white lg:text-4xl">
                  24/7
                </h3>

                <p className="mt-2 text-sm text-gray-300">Emergency Support</p>
              </div>
            </div>
          </div>

          {/* Right */}

          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Decorative Glow */}

              <div className="absolute -inset-4 rounded-4xl bg-emerald-500/20 blur-2xl" />

              {/* Doctor Card */}

              <div className="relative overflow-hidden rounded-4xl border border-white/20 bg-white/10 p-4 shadow-2xl backdrop-blur">
                <img
                  src="https://picsum.photos/600/800?random=200"
                  alt="Dr. Sayeid Ariful Hasan"
                  className="h-auto w-full max-w-sm rounded-2xl object-cover lg:max-w-md"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
