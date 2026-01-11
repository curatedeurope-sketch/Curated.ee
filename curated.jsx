import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Globe, Layers, Sparkles } from "lucide-react";

export default function CuratedEE() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-neutral-950/80 backdrop-blur border-b border-neutral-800">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-xl font-semibold tracking-tight">curated.ee</div>
          <nav className="space-x-6 text-sm text-neutral-300">
            <a href="#services" className="hover:text-white">Services</a>
            <a href="#work" className="hover:text-white">Work</a>
            <a href="#about" className="hover:text-white">About</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 py-24 grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">Designing websites that feel <span className="text-indigo-400">curated</span>, not cluttered.</h1>
            <p className="mt-6 text-neutral-300 text-lg">curated.ee is a professional web design studio focused on clean structure, strong typography, and conversion‑ready layouts.</p>
            <div className="mt-8 flex gap-4">
              <Button className="rounded-2xl">Start a Project</Button>
              <Button variant="secondary" className="rounded-2xl">View Work</Button>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <Card className="rounded-2xl bg-neutral-900 border-neutral-800">
              <CardContent className="p-8">
                <div className="grid grid-cols-2 gap-6">
                  <Feature icon={<Layers />} title="Structured" desc="Clear hierarchy, grid systems, and scalable components." />
                  <Feature icon={<Sparkles />} title="Refined" desc="Minimal, modern aesthetics that elevate your brand." />
                  <Feature icon={<Globe />} title="Responsive" desc="Pixel‑perfect across desktop, tablet, and mobile." />
                  <Feature icon={<Mail />} title="Actionable" desc="Layouts built to convert visitors into leads." />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 bg-neutral-950">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-semibold">Services</h2>
          <p className="mt-4 text-neutral-400 max-w-2xl">End‑to‑end design and development for brands that care about clarity and craft.</p>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <ServiceCard title="Website Design" desc="Custom UI/UX, wireframes, and visual systems built around your brand." />
            <ServiceCard title="Development" desc="Fast, accessible, SEO‑ready builds using modern frameworks." />
            <ServiceCard title="Brand Refresh" desc="Refinement of existing sites with a focus on usability and conversion." />
          </div>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="py-24 bg-neutral-900">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-semibold">Selected Work</h2>
          <p className="mt-4 text-neutral-400 max-w-2xl">A small sample of curated projects. Replace these with your own case studies.</p>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <ProjectCard title="Studio Landing" tag="Design + Build" />
            <ProjectCard title="SaaS Marketing Site" tag="Conversion" />
            <ProjectCard title="Creative Portfolio" tag="Branding" />
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 bg-neutral-950">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-semibold">About curated.ee</h2>
          <p className="mt-6 text-neutral-300 text-lg">curated.ee is a design‑led web studio built on the principle that less, done better, converts more. Every project is approached with a balance of aesthetics, usability, and business outcomes.</p>
          <p className="mt-4 text-neutral-400">If you want a website that looks intentional, feels premium, and performs, you are in the right place.</p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 bg-neutral-900">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-semibold">Start a Project</h2>
          <p className="mt-4 text-neutral-400">Tell me about your business and goals. I will respond within 24 hours.</p>
          <Card className="mt-10 rounded-2xl bg-neutral-950 border-neutral-800">
            <CardContent className="p-8">
              <form className="grid gap-4">
                <input className="w-full p-3 rounded-xl bg-neutral-900 border border-neutral-800 text-white" placeholder="Your Name" />
                <input className="w-full p-3 rounded-xl bg-neutral-900 border border-neutral-800 text-white" placeholder="Email Address" />
                <textarea className="w-full p-3 rounded-xl bg-neutral-900 border border-neutral-800 text-white" placeholder="Project Details" rows={5} />
                <Button className="rounded-2xl w-fit">Send Message</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-neutral-950 border-t border-neutral-800">
        <div className="max-w-6xl mx-auto px-4 text-sm text-neutral-500 flex justify-between">
          <span>© {new Date().getFullYear()} curated.ee</span>
          <span>Design & Development Studio</span>
        </div>
      </footer>
    </div>
  );
}

function Feature({ icon, title, desc }) {
  return (
    <div className="space-y-2">
      <div className="text-indigo-400">{icon}</div>
      <h4 className="font-medium">{title}</h4>
      <p className="text-sm text-neutral-400">{desc}</p>
    </div>
  );
}

function ServiceCard({ title, desc }) {
  return (
    <Card className="rounded-2xl bg-neutral-900 border-neutral-800">
      <CardContent className="p-6">
        <h3 className="text-lg font-medium">{title}</h3>
        <p className="mt-2 text-neutral-400 text-sm">{desc}</p>
      </CardContent>
    </Card>
  );
}

function ProjectCard({ title, tag }) {
  return (
    <Card className="rounded-2xl bg-neutral-950 border-neutral-800">
      <CardContent className="p-6">
        <div className="h-40 rounded-xl bg-neutral-900 mb-4" />
        <h3 className="font-medium">{title}</h3>
        <p className="text-sm text-neutral-500">{tag}</p>
      </CardContent>
    </Card>
  );
}
