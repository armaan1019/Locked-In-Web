import Link from "next/link";
import FeatureCard from "./components/FeatureCard";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Navigation */}
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-2xl font-bold tracking-tight">
            Locked In<span className="text-[var(--locked-in-blue)]">.</span>
          </Link>

          <nav className="flex items-center gap-6 text-sm text-zinc-300">
            <Link href="/privacy" className="transition hover:text-white">
              Privacy
            </Link>
            <Link href="/support" className="transition hover:text-white">
              Support
            </Link>
            <Link href="/terms" className="transition hover:text-white">
              Terms & Conditions
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <main>
        <section className="mx-auto flex min-h-[75vh] max-w-6xl items-center px-6 py-24">
          <div className="max-w-3xl">
            {/* Release announcement */}
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm font-medium text-emerald-400">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              Now available on the App Store
            </div>

            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl">
              Stay focused.
              <br />
              <span className="text-[var(--locked-in-blue)]">Stay Locked In.</span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-400 sm:text-xl">
              Locked In helps you stay consistent with your workouts,
              nutrition, and goals — all in one place.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="https://apps.apple.com/us/app/locked-in-fitness-tracker/id6793288514"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[var(--locked-in-blue)] px-7 py-3.5 font-semibold text-black transition hover:bg-[var(--locked-in-blue-hover)]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-6 w-6"
                >
                  <path d="M17.05 20.28c-.96.93-2.01.78-3.02.34-1.07-.45-2.05-.47-3.18 0-1.4.61-2.14.43-2.98-.34C3.1 15.36 3.8 7.88 9.15 7.6c1.3.07 2.2.71 2.97.76 1.15-.23 2.25-.88 3.48-.8 1.48.12 2.59.7 3.31 1.77-3.06 1.84-2.33 5.85.47 6.98-.56 1.46-1.29 2.9-2.34 3.97ZM12.03 7.53c-.15-2.17 1.62-3.96 3.65-4.13.28 2.5-2.28 4.38-3.65 4.13Z" />
                </svg>
                Download on the App Store
              </a>

              <a
                href="#features"
                className="rounded-full border border-[var(--locked-in-blue)]/40 px-7 py-3.5 text-center font-semibold text-[var(--locked-in-blue)] transition hover:bg-[var(--locked-in-blue)]/10"
              >
                Explore Locked In
              </a>
            </div>
          </div>
        </section>

        {/* Features */}
        <section
          id="features"
          className="border-t border-white/10 bg-zinc-900/50"
        >
          <div className="mx-auto max-w-6xl px-6 py-24">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-widest text-[var(--locked-in-blue)]">
                Everything in one place
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Built to help you keep showing up.
              </h2>

              <p className="mt-4 text-zinc-400">
                Track your progress, build better habits, and stay connected
                with your goals.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              <FeatureCard
                title="Workouts"
                description="Track your workouts and keep a record of your progress over time."
              />

              <FeatureCard
                title="Nutrition"
                description="Keep your nutrition organized and make it easier to stay consistent."
              />

              <FeatureCard
                title="Community"
                description="Share progress, connect with others, and stay motivated."
              />
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-6xl px-6 py-24">
          <div className="rounded-3xl border border-[var(--locked-in-blue)]/20 bg-[var(--locked-in-blue)]/10 px-6 py-16 text-center sm:px-12">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Keep moving forward.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-zinc-400">
              Consistency is built one day at a time. Stay focused and stay
              Locked In.
            </p>

            <Link
              href="/support"
              className="mt-8 inline-flex rounded-full bg-[var(--locked-in-blue)] px-7 py-3.5 font-semibold text-black transition hover:bg-[var(--locked-in-blue-hover)]"
            >
              Visit Support
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Locked In. All rights reserved.</p>

          <div className="flex gap-5">
            <Link href="/privacy" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/support" className="transition hover:text-white">
              Support
            </Link>
            <Link href="/terms" className="transition hover:text-white">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}