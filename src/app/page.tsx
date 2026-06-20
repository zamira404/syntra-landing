export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto max-w-7xl px-6 py-4 lg:px-12">
          <div className="flex items-center justify-between">
            <div className="text-xl font-semibold tracking-tight text-white">
              Syntra
            </div>

            <div className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
              <a href="#features" className="transition hover:text-white">
                Features
              </a>
              <a href="#how-it-works" className="transition hover:text-white">
                How it works
              </a>
              <a href="#pricing" className="transition hover:text-white">
                Pricing
              </a>
            </div>

            <button className="rounded-full bg-violet-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-violet-400 sm:px-5 sm:py-2.5">
              Start free trial
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-3 md:hidden">
            <a
              href="#features"
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              How it works
            </a>
            <a
              href="#pricing"
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              Pricing
            </a>
          </div>
        </div>
      </nav>

      <section className="mx-auto flex min-h-[85vh] max-w-7xl items-center px-6 py-20 lg:px-12">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
              AI operations platform for modern teams
            </div>

            <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-white lg:text-5xl">
              Automate repetitive work with AI that actually fits your team.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              Syntra helps teams centralize workflows, reduce manual work, and
              scale operations with smarter automation.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <button className="rounded-full bg-violet-500 px-6 py-3 text-sm font-medium text-white transition hover:bg-violet-400">
                Start free trial
              </button>

              <button className="rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/5">
                Book a demo
              </button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-slate-400">
              <span>Trusted by fast-moving teams</span>
              <span>24/7 automation</span>
              <span>Setup in minutes</span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 rounded-[32px] bg-violet-500/20 blur-3xl" />

            <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Workflow Overview</p>
                  <h2 className="mt-1 text-xl font-semibold text-white">
                    Operations Dashboard
                  </h2>
                </div>

                <div className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-medium text-emerald-300">
                  Live
                </div>
              </div>

              <div className="grid gap-4">
                <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4">
                  <p className="text-sm text-slate-400">Tasks automated</p>
                  <p className="mt-2 text-3xl font-semibold text-white">
                    1,284
                  </p>
                  <p className="mt-2 text-sm text-emerald-300">
                    +18% this week
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4">
                    <p className="text-sm text-slate-400">Approval time</p>
                    <p className="mt-2 text-2xl font-semibold text-white">
                      2.4h
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4">
                    <p className="text-sm text-slate-400">Active workflows</p>
                    <p className="mt-2 text-2xl font-semibold text-white">48</p>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4">
                  <p className="text-sm text-slate-400">Recent automations</p>

                  <div className="mt-4 space-y-3">
                    <div className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3">
                      <span className="text-sm text-white">
                        Weekly reporting workflow
                      </span>
                      <span className="text-xs text-slate-400">Completed</span>
                    </div>

                    <div className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3">
                      <span className="text-sm text-white">
                        Client onboarding sequence
                      </span>
                      <span className="text-xs text-slate-400">Running</span>
                    </div>

                    <div className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3">
                      <span className="text-sm text-white">
                        Invoice approval routing
                      </span>
                      <span className="text-xs text-slate-400">Updated</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-6 py-8 lg:px-12">
          <p className="text-center text-sm uppercase tracking-[0.2em] text-slate-400">
            Trusted by modern product, ops, and growth teams
          </p>

          <div className="mt-6 grid grid-cols-2 gap-4 text-center text-sm font-medium text-slate-300 sm:grid-cols-3 lg:grid-cols-6">
            <div className="rounded-full border border-white/10 bg-white/5 px-4 py-3">
              Nova
            </div>
            <div className="rounded-full border border-white/10 bg-white/5 px-4 py-3">
              Layer
            </div>
            <div className="rounded-full border border-white/10 bg-white/5 px-4 py-3">
              Synthex
            </div>
            <div className="rounded-full border border-white/10 bg-white/5 px-4 py-3">
              Orbit
            </div>
            <div className="rounded-full border border-white/10 bg-white/5 px-4 py-3">
              Frame
            </div>
            <div className="rounded-full border border-white/10 bg-white/5 px-4 py-3">
              Vertex
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-6 py-20 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-violet-300">
            Features
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Everything your team needs to automate work without the chaos.
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            Syntra brings your workflows, approvals, and operational visibility
            into one clean system built for speed.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <div className="mb-6 h-12 w-12 rounded-2xl bg-violet-500/20" />
            <h3 className="text-xl font-semibold text-white">
              Smart workflows
            </h3>
            <p className="mt-4 leading-7 text-slate-300">
              Build automations that remove repetitive steps and keep projects
              moving without extra admin work.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <div className="mb-6 h-12 w-12 rounded-2xl bg-cyan-400/20" />
            <h3 className="text-xl font-semibold text-white">
              Shared visibility
            </h3>
            <p className="mt-4 leading-7 text-slate-300">
              Give every team one place to track tasks, approvals, blockers, and
              updates in real time.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <div className="mb-6 h-12 w-12 rounded-2xl bg-emerald-400/20" />
            <h3 className="text-xl font-semibold text-white">
              Actionable insights
            </h3>
            <p className="mt-4 leading-7 text-slate-300">
              Turn day-to-day activity into useful operational data your team
              can actually act on.
            </p>
          </div>
        </div>
      </section>

      <section
        id="how-it-works"
        className="border-t border-white/10 bg-slate-900/30"
      >
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
              How it works
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              From disconnected tools to automated operations in three simple
              steps.
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-300">
              Syntra helps your team connect workflows, reduce repetitive tasks,
              and keep work moving without constant follow-up.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/20 text-lg font-semibold text-violet-200">
                1
              </div>
              <h3 className="text-xl font-semibold text-white">
                Connect your tools
              </h3>
              <p className="mt-4 leading-7 text-slate-300">
                Bring your workflows, approvals, and recurring processes into
                one organized system your team can actually manage.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/20 text-lg font-semibold text-cyan-200">
                2
              </div>
              <h3 className="text-xl font-semibold text-white">
                Build smart automations
              </h3>
              <p className="mt-4 leading-7 text-slate-300">
                Set up workflows that route tasks, trigger updates, and reduce
                manual coordination across the team.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400/20 text-lg font-semibold text-emerald-200">
                3
              </div>
              <h3 className="text-xl font-semibold text-white">
                Scale with visibility
              </h3>
              <p className="mt-4 leading-7 text-slate-300">
                Track what is working, spot blockers faster, and make better
                operational decisions with clear shared insight.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-emerald-300">
            Testimonials
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Teams move faster when operations stop getting in the way.
          </h2>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <p className="leading-7 text-slate-300">
              "Syntra gave our ops team a single place to manage approvals and
              automate routine work. We saved hours every week almost
              immediately."
            </p>
            <div className="mt-8">
              <p className="font-semibold text-white">Elena Rossi</p>
              <p className="text-sm text-slate-400">Head of Operations, Nova</p>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <p className="leading-7 text-slate-300">
              "We used to manage everything manually across multiple tools.
              Syntra made our workflows cleaner, faster, and much easier to
              scale."
            </p>
            <div className="mt-8">
              <p className="font-semibold text-white">Marcus Lee</p>
              <p className="text-sm text-slate-400">Product Lead, Orbit</p>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <p className="leading-7 text-slate-300">
              "The biggest win was visibility. Everyone knows what is happening,
              what is blocked, and what needs attention without extra meetings."
            </p>
            <div className="mt-8">
              <p className="font-semibold text-white">Sofia Martin</p>
              <p className="text-sm text-slate-400">Growth Manager, Vertex</p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="pricing"
        className="border-t border-white/10 bg-slate-900/40">
      
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-violet-300">
              Pricing
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Flexible plans for teams at every stage.
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              Start small, scale when you are ready, and give your team the
              automation it needs without extra complexity.
            </p>
          </div>

          <div className="mt-14 grid gap-6 xl:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <p className="text-sm font-medium text-slate-300">Starter</p>
              <p className="mt-4 text-4xl font-semibold text-white">
                €29
                <span className="text-base font-normal text-slate-400">
                  /mo
                </span>
              </p>
              <p className="mt-4 leading-7 text-slate-300">
                Perfect for small teams getting started with automation.
              </p>
              <ul className="mt-8 space-y-4 text-sm text-slate-300">
                <li>Up to 5 workflows</li>
                <li>Basic analytics</li>
                <li>Email support</li>
              </ul>
              <button className="mt-8 w-full rounded-full border border-white/10 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/5">
                Get started
              </button>
            </div>

            <div className="rounded-3xl border border-violet-400/40 bg-violet-500/10 p-8 shadow-lg shadow-violet-500/10">
              <div className="mb-4 inline-flex rounded-full bg-violet-400/20 px-3 py-1 text-xs font-medium text-violet-200">
                Most popular
              </div>
              <p className="text-sm font-medium text-slate-200">Growth</p>
              <p className="mt-4 text-4xl font-semibold text-white">
                €79
                <span className="text-base font-normal text-slate-300">
                  /mo
                </span>
              </p>
              <p className="mt-4 leading-7 text-slate-300">
                For growing teams that want more power, control, and visibility.
              </p>
              <ul className="mt-8 space-y-4 text-sm text-slate-200">
                <li>Unlimited workflows</li>
                <li>Advanced reporting</li>
                <li>Priority support</li>
              </ul>
              <button className="mt-8 w-full rounded-full bg-violet-500 px-5 py-3 text-sm font-medium text-white transition hover:bg-violet-400">
                Start free trial
              </button>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <p className="text-sm font-medium text-slate-300">Enterprise</p>
              <p className="mt-4 text-4xl font-semibold text-white">Custom</p>
              <p className="mt-4 leading-7 text-slate-300">
                Built for larger organizations with complex workflows and
                security needs.
              </p>
              <ul className="mt-8 space-y-4 text-sm text-slate-300">
                <li>Custom integrations</li>
                <li>Dedicated onboarding</li>
                <li>Security reviews and admin controls</li>
              </ul>
              <button className="mt-8 w-full rounded-full border border-white/10 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/5">
                Talk to sales
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-violet-500/5">
        <div className="mx-auto max-w-4xl px-6 py-3 text-center">
          <h2 className="text-3xl font-semibold text-white">
            Ready to automate your workflow?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-base text-slate-300">
            Join thousands of teams using Syntra to reduce manual work, improve
            visibility, and scale operations faster.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <button className="rounded-full bg-violet-500 px-8 py-4 font-medium hover:bg-violet-400">
              Start free trial
            </button>

            <button className="rounded-full border border-white/10 px-6 py-3 font-medium hover:bg-white/5">
              Book a demo
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-8 text-sm text-slate-400 md:flex-row">
          <div>© 2026 Syntra. All rights reserved.</div>

          <div className="flex gap-6">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
