export default function Home() {
  const faqs = [
    {
      q: "Which logbook formats are supported?",
      a: "We support CSV and Excel exports from ForeFlight, Logbook Pro, MyFlightbook, and any standard logbook format."
    },
    {
      q: "How does the portfolio subdomain work?",
      a: "After uploading your logbook, you get a personalized URL like yourname.flightfolio.app — shareable with airlines, employers, or clients."
    },
    {
      q: "Can I cancel my subscription anytime?",
      a: "Yes. Cancel anytime from your billing portal. Your portfolio stays live until the end of your billing period."
    }
  ];

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Nav */}
      <nav className="border-b border-[#21262d] px-6 py-4 flex items-center justify-between max-w-5xl mx-auto">
        <span className="text-[#58a6ff] font-bold text-xl tracking-tight">✈ FlightFolio</span>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="bg-[#58a6ff] text-[#0d1117] font-semibold px-4 py-2 rounded-md text-sm hover:bg-[#79b8ff] transition-colors"
        >
          Get Started
        </a>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <div className="inline-block bg-[#161b22] border border-[#21262d] text-[#58a6ff] text-xs font-medium px-3 py-1 rounded-full mb-6">
          For Commercial Pilots &amp; Flight Instructors
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
          Turn Your Logbook Into a{" "}
          <span className="text-[#58a6ff]">Professional Portfolio</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Upload your pilot logbook and get an interactive portfolio with flight maps, hour breakdowns, aircraft history, and a shareable URL — in minutes.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="bg-[#58a6ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg hover:bg-[#79b8ff] transition-colors"
          >
            Build My Portfolio — $79/mo
          </a>
          <a
            href="#pricing"
            className="border border-[#30363d] text-[#c9d1d9] font-semibold px-8 py-4 rounded-lg text-lg hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors"
          >
            See What's Included
          </a>
        </div>
        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto">
          {[
            { value: "500+", label: "Pilots" },
            { value: "2M+", label: "Flight Hours Logged" },
            { value: "98%", label: "Satisfaction" }
          ].map((s) => (
            <div key={s.label} className="bg-[#161b22] border border-[#21262d] rounded-lg p-4">
              <div className="text-2xl font-bold text-[#58a6ff]">{s.value}</div>
              <div className="text-xs text-[#8b949e] mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-white text-center mb-12">Simple Pricing</h2>
        <div className="max-w-sm mx-auto bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8">
          <div className="text-[#58a6ff] text-sm font-semibold uppercase tracking-widest mb-2">Pro Pilot</div>
          <div className="flex items-end gap-1 mb-1">
            <span className="text-5xl font-extrabold text-white">$79</span>
            <span className="text-[#8b949e] mb-2">/month</span>
          </div>
          <p className="text-[#8b949e] text-sm mb-8">Everything you need to showcase your aviation career.</p>
          <ul className="space-y-3 mb-8">
            {[
              "CSV & Excel logbook import",
              "Interactive flight route maps",
              "Hour & aircraft breakdowns",
              "Custom subdomain portfolio",
              "PDF export for applications",
              "Priority support"
            ].map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] text-[#0d1117] font-bold py-3 rounded-lg text-center hover:bg-[#79b8ff] transition-colors"
          >
            Start Building Now
          </a>
          <p className="text-center text-xs text-[#8b949e] mt-4">Cancel anytime. No contracts.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#21262d] rounded-xl p-6">
              <h3 className="font-semibold text-white mb-2">{faq.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#21262d] py-8 text-center text-xs text-[#8b949e]">
        <span className="text-[#58a6ff] font-bold">✈ FlightFolio</span> &nbsp;·&nbsp; © {new Date().getFullYear()} All rights reserved.
      </footer>
    </main>
  );
}
