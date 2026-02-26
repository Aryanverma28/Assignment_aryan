import Hero from "@/components/Hero";

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-950 font-[family-name:var(--font-inter)] text-white selection:bg-emerald-500/30">
      <Hero />

      {/* Blank space to demonstrate that page content continues after scroll animation */}
      <section className="h-screen flex items-center justify-center bg-stone-950 border-t border-white/5">
        <div className="text-center max-w-2xl px-6">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            The Journey Continues
          </h2>
          <p className="text-stone-400 text-lg leading-relaxed">
            This section represents the content below the fold. The scroll-driven animations have completed smoothly, ensuring a premium user experience without halting the page flow.
          </p>
        </div>
      </section>
    </main>
  );
}
