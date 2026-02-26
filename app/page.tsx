const DONATE_URL = "https://secure.anedot.com/fowler/donate";

/**
 * Put these files in /public (project root):
 * - /public/logo.png
 * - /public/hero.jpg   (can be a logo graphic or photo)
 * - /public/melody.jpg
 *
 * Then these URLs should work:
 * http://localhost:3000/logo.png
 * http://localhost:3000/hero.png
 * http://localhost:3000/melody.png
 */
const LOGO_SRC = "/logo.png";
const HERO_IMAGE = "/hero.png"; // If you do not have it yet, set to "".
const ABOUT_PHOTO = "/melody.png";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-zinc-950">
      {/* Top Nav */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-zinc-200">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3">
            {/* Nav logo (small) */}
            <div className="h-9 w-9 rounded-xl border border-zinc-200 bg-white overflow-hidden flex items-center justify-center">
              <img
                src={LOGO_SRC}
                alt="Melody Fowler logo"
                className="max-h-full max-w-full object-contain p-1"
              />
            </div>

            <div className="leading-tight">
              <div className="font-extrabold tracking-tight">Melody Fowler</div>
              <div className="text-sm text-zinc-600 -mt-0.5">for Arlington</div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-zinc-700">
            <a className="hover:text-zinc-950 transition" href="#about">
              About
            </a>
            <a className="hover:text-zinc-950 transition" href="#why">
              Why Melody
            </a>
            <a className="hover:text-zinc-950 transition" href="#priorities">
              Priorities
            </a>
            <a className="hover:text-zinc-950 transition" href="#involved">
              Get Involved
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#involved"
              className="hidden sm:inline-flex rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold hover:border-zinc-400 transition"
            >
              Join
            </a>

            <a
              href={DONATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-xl bg-red-700 px-4 py-2 text-sm font-semibold text-white shadow-md hover:bg-red-800 hover:shadow-lg transition"
            >
              Donate
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 left-1/2 h-72 w-[48rem] -translate-x-1/2 rounded-full bg-red-500/15 blur-3xl" />
          <div className="absolute top-24 -left-24 h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-red-400/10 blur-3xl" />
          <div className="absolute inset-0 bg-gradient-to-b from-white via-white to-zinc-50" />
        </div>

        <div className="relative mx-auto max-w-6xl px-6 pt-14 pb-12 md:pt-20 md:pb-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            {/* Copy */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-3 rounded-full border border-zinc-200 bg-white/70 px-4 py-2 text-sm font-semibold text-zinc-700 shadow-sm">
                {/* Hero logo (small) - MUST be logo, not hero image */}
                <div className="h-7 w-7 rounded-full border border-zinc-200 bg-white overflow-hidden flex items-center justify-center">
                  <img
                    src={LOGO_SRC}
                    alt="Melody Fowler logo"
                    className="max-h-full max-w-full object-contain p-1"
                  />
                </div>
                Arlington City Council District 8
              </div>

              <h1 className="mt-7 text-5xl font-extrabold tracking-tight md:text-6xl">
                Arlington <span className="text-red-700">Forward</span>.
                <span className="block text-emerald-700">Leadership that delivers results.</span>
              </h1>

              <p className="mt-6 text-lg text-zinc-600 max-w-2xl">
                Focused on public safety, responsible budgets, excellent jobs, and neighborhood
                quality, with proven experience in oversight and community service.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row gap-3">
                <a
                  href="#involved"
                  className="rounded-2xl bg-emerald-600 px-7 py-3 text-white font-semibold shadow-sm hover:bg-emerald-700 hover:shadow-md transition text-center"
                >
                  Get Involved
                </a>

                <a
                  href={DONATE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl bg-red-700 px-7 py-3 font-semibold text-white shadow-md hover:bg-red-800 hover:shadow-lg transition text-center"
                >
                  Donate
                </a>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
                {[
                  ["38+", "Years in education"],
                  ["8", "Years AISD Trustee"],
                  ["Master", "TASB Master Trustee"],
                  ["25", "Years in Arlington"],
                ].map(([big, label]) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-zinc-200 bg-white/70 p-5 text-left shadow-sm backdrop-blur"
                  >
                    <div className="text-2xl font-extrabold">{big}</div>
                    <div className="mt-1 text-sm font-semibold text-zinc-600">{label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Image (right) */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-zinc-200 bg-white shadow-sm overflow-hidden">
                {HERO_IMAGE ? (
                  <img
                    src={HERO_IMAGE}
                    alt="Melody Fowler"
                    className="h-[320px] md:h-[380px] w-full object-contain bg-white p-6"
                  />
                ) : (
                  <div className="relative h-[320px] md:h-[380px]">
                    <div className="absolute inset-0 bg-gradient-to-r from-zinc-900/5 via-emerald-500/15 to-red-500/10" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(220,38,38,0.16),transparent_40%),radial-gradient(circle_at_70%_40%,rgba(16,185,129,0.14),transparent_45%)]" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <div className="inline-flex items-center gap-2 rounded-full bg-white/85 px-4 py-2 text-sm font-semibold text-zinc-700 backdrop-blur border border-zinc-200">
                        Add /public/hero.jpg or set HERO_IMAGE to ""
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-4 text-xs text-zinc-500">
                
              </div>
            </div>
          </div>
        </div>

        <div className="h-px w-full bg-gradient-to-r from-transparent via-zinc-200 to-transparent" />
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Photo */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-zinc-200 bg-white shadow-sm overflow-hidden">
              {ABOUT_PHOTO ? (
                <img
                  src={ABOUT_PHOTO}
                  alt="Melody Fowler"
                  className="h-[420px] w-full object-cover"
                />
              ) : (
                <div className="h-[420px] w-full bg-zinc-100 grid place-items-center text-sm font-semibold text-zinc-500">
                  Add /public/melody.jpg
                </div>
              )}

              <div className="p-6">
                <div className="text-sm font-semibold text-zinc-700">Meet Melody</div>
                <div className="mt-2 text-sm text-zinc-600">
                  
                </div>
              </div>
            </div>
          </div>

          {/* Copy */}
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-700 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-600" />
              Experience and service
            </p>

            <h2 className="mt-6 text-3xl md:text-4xl font-extrabold tracking-tight">
              A record of leadership in Arlington.
            </h2>

            <div className="mt-6 space-y-5 text-zinc-600 text-base leading-relaxed">
              <p>
                Melody Fowler has called Arlington home for 25 years and brings 38 years of experience
                in education and community leadership. She serves as Director of Student Support,
                Programs, and Services and as a Professor at Arlington Baptist University. For eight
                years, she has represented Arlington ISD Place 2 on the Board of Trustees, including
                service as board president and secretary. In 2025, she earned the designation of
                Master Trustee from the Texas Association of School Boards after completing advanced
                leadership training.
              </p>

              <p>
                During her time on the AISD Board, Melody has served on the Audit, Finance, Academic,
                Community Relations, and Governmental Committees. As board president, she helped guide
                the district budget and led the board through difficult periods for public education.
                Her leadership focused on accountability, responsible decision-making, and long-term
                planning that protected both students and taxpayers.
              </p>

              <p>
                Melody remains active across Arlington through service on the boards of Arlington
                Charities and the AISD Education Foundation and as Vice-Chair of the Mayor’s Education
                Coalition. She believes Arlington must remain economically strong, safe, and accountable
                to taxpayers. Melody and her husband Larry have been married for 30 years, and they are
                the proud parents of their son Brennan.
              </p>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="#involved"
                className="rounded-2xl bg-emerald-600 px-7 py-3 text-white font-semibold shadow-sm hover:bg-emerald-700 hover:shadow-md transition text-center"
              >
                Join the Campaign
              </a>
              <a
                href={DONATE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl bg-red-700 px-7 py-3 font-semibold text-white shadow-md hover:bg-red-800 hover:shadow-lg transition text-center"
              >
                Donate
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why Melody (NO Learn More links) */}
      <section id="why" className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight">Why Melody</h2>
          <p className="mt-3 text-zinc-600 max-w-2xl">
            Proven experience in budgeting, oversight, and community leadership that fits City Council work.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-4">
          {[
            { title: "Budget Experience", desc: "Audit and finance oversight with accountability." },
            { title: "Leadership Under Pressure", desc: "Board leadership during challenging periods for schools." },
            { title: "Community Service", desc: "Arlington boards, coalitions, and civic involvement." },
            { title: "District Focus", desc: "Neighborhood priorities and practical solutions for residents." },
          ].map((c) => (
            <div
              key={c.title}
              className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm hover:shadow-md transition"
            >
              <div className="h-10 w-10 rounded-2xl bg-emerald-600 text-white grid place-items-center font-bold">
                ✓
              </div>
              <div className="mt-5 font-extrabold">{c.title}</div>
              <div className="mt-2 text-sm text-zinc-600">{c.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Priorities (NO emerald action links) */}
      <section id="priorities" className="bg-zinc-950 text-white">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <h2 className="text-3xl font-extrabold tracking-tight">Priorities for Arlington</h2>
          <p className="mt-3 text-white/70 max-w-2xl">
            Safe neighborhoods, responsible budgets, excellent jobs, and services residents can rely on.
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-4">
            {[
              { title: "Public Safety", desc: "Support first responders and effective deployment of resources." },
              { title: "Economic Strength", desc: "Excellent jobs and business growth that expands opportunity." },
              { title: "Taxpayer Accountability", desc: "Transparent budgeting and disciplined spending." },
              { title: "Neighborhood Quality", desc: "Infrastructure, traffic planning, and city services that work." },
            ].map((p) => (
              <div
                key={p.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur hover:bg-white/10 transition"
              >
                <div className="text-lg font-extrabold">{p.title}</div>
                <div className="mt-3 text-sm text-white/70">{p.desc}</div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <a
              href={DONATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-2xl bg-red-700 px-6 py-3 font-semibold text-white shadow-md hover:bg-red-800 hover:shadow-lg transition"
            >
              Donate to Support the Campaign
            </a>
          </div>
        </div>
      </section>

      {/* Get Involved (single form) */}
      <section
        id="involved"
        className="scroll-mt-24 bg-gradient-to-b from-white to-zinc-50 border-t border-zinc-200"
      >
        <div className="mx-auto max-w-4xl px-6 py-16 md:py-20">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-extrabold tracking-tight">Get Involved</h2>
            <p className="mt-3 text-zinc-600">
              Volunteer, endorse, request a yard sign, or host an event.
            </p>
          </div>

          <form
            action="#"
            method="post"
            className="mt-10 rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm space-y-6"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm font-semibold text-zinc-700">First Name</label>
                <input
                  name="firstName"
                  type="text"
                  className="mt-2 w-full rounded-xl border border-zinc-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-zinc-700">Last Name</label>
                <input
                  name="lastName"
                  type="text"
                  className="mt-2 w-full rounded-xl border border-zinc-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-zinc-700">Address</label>
              <input
                name="address"
                type="text"
                className="mt-2 w-full rounded-xl border border-zinc-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                required
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm font-semibold text-zinc-700">Phone</label>
                <input
                  name="phone"
                  type="tel"
                  className="mt-2 w-full rounded-xl border border-zinc-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-zinc-700">Email</label>
                <input
                  name="email"
                  type="email"
                  className="mt-2 w-full rounded-xl border border-zinc-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>
            </div>

            <div>
              <div className="block text-sm font-semibold text-zinc-700 mb-3">I would like to:</div>

              <div className="grid gap-3 md:grid-cols-2">
                {[
                  { key: "volunteer", label: "Volunteer" },
                  { key: "endorse", label: "Endorse" },
                  { key: "yardsign", label: "Request a Yard Sign" },
                  { key: "host", label: "Host an Event" },
                ].map((opt) => (
                  <label
                    key={opt.key}
                    className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm font-medium text-zinc-700 cursor-pointer hover:border-emerald-400 transition select-none"
                  >
                    <input
                      name={`interest_${opt.key}`}
                      type="checkbox"
                      className="h-4 w-4 accent-emerald-600"
                    />
                    {opt.label}
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <label className="flex items-start gap-3 text-sm text-zinc-700">
                <input name="smsOptIn" type="checkbox" className="mt-1 h-4 w-4 accent-emerald-600" />
                <span>
                  I agree to receive text messages from Melody Fowler for Arlington. Message and data
                  rates may apply.
                </span>
              </label>

              <p className="text-xs text-zinc-500 leading-relaxed">
                By providing your phone number and checking this box, you consent to receive recurring
                campaign messages from Melody Fowler for Arlington. Message frequency varies. Reply
                STOP to opt out. Reply HELP for help.
              </p>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full rounded-2xl bg-emerald-600 px-6 py-4 text-sm font-semibold text-white hover:bg-emerald-700 transition"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-10 text-sm text-zinc-600 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* Footer logo (small) */}
            <div className="h-9 w-9 rounded-xl border border-zinc-200 bg-white overflow-hidden flex items-center justify-center">
              <img
                src={LOGO_SRC}
                alt="Melody Fowler logo"
                className="max-h-full max-w-full object-contain p-1"
              />
            </div>

            <div>
              <div className="font-semibold text-zinc-800">Melody Fowler for Arlington</div>
              <div className="mt-1">Political advertising paid for by Melody Fowler for Arlington.</div>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <a className="hover:text-zinc-900 transition" href="#about">
              About
            </a>
            <a className="hover:text-zinc-900 transition" href="#why">
              Why
            </a>
            <a className="hover:text-zinc-900 transition" href="#priorities">
              Priorities
            </a>
            <a className="hover:text-zinc-900 transition" href="#involved">
              Get Involved
            </a>
            <a
              className="hover:text-zinc-900 transition font-semibold"
              href={DONATE_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Donate
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}