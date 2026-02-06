import Button from "../components/ui/Button";
import { Link } from "react-router-dom";
import homeBg from "../assets/media/HOME.jpg";

export default function Home() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${homeBg})` }}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black/90" />
      <div className="absolute inset-0 bg-nebula-glow opacity-40" />

      <div className="relative z-10 max-w-3xl px-6 text-center">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6 text-white">
          Omni<span className="text-gold">Eskay</span>
        </h1>

        <p className="text-lg md:text-xl text-gray-300 mb-10">
          Web Developer • Cybersecurity Enthusiast
        </p>

        <p className="text-gray-400 leading-relaxed max-w-2xl mx-auto mb-12">
          I design and build secure, scalable web applications with a
          cybersecurity-first mindset — combining clean frontend architecture,
          defensive coding practices, and performance-driven engineering.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link to="/projects">
            <Button>
              View Projects
            </Button>
          </Link>

          <Link to="/contact">
            <Button variant="outline">
              Contact Me
            </Button>
          </Link>
        </div>
      </div>

      <div
        className="absolute -bottom-32 left-1/2 -translate-x-1/2
        w-[600px] h-[600px] rounded-full border border-white/10
        opacity-20"
        aria-hidden="true"
      />
    </section>
  );
}
