export default function Home() {
  return (
    <main className="min-h-screen bg-white font-sans">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-5 border-b border-gray-100">
        <span className="text-xl font-bold text-blue-600">MedAssist AI</span>
        <a href="#waitlist" className="bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-medium">
          Join waitlist
        </a>
      </nav>

      {/* Hero */}
      <section className="text-center py-24 px-8 max-w-4xl mx-auto">
        <div className="inline-block bg-blue-50 text-blue-600 text-sm font-medium px-4 py-2 rounded-full mb-6">
          AI-powered diagnosis support for doctors
        </div>
        <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
          Help doctors think faster.<br />Save lives.
        </h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10">
          Enter patient symptoms. Get AI-powered diagnosis suggestions, key findings highlighted, and plain-language summaries — in seconds.
        </p>
        <a href="#waitlist" className="bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-medium inline-block">
          Get early access
        </a>
      </section>

      {/* Problem */}
      <section className="bg-gray-50 py-20 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Doctors lose hours every day to paperwork</h2>
          <p className="text-gray-500 mb-12">Time spent on admin is time taken away from patients.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Reading long histories", desc: "Hours spent reviewing old records before seeing a patient" },
              { title: "Reviewing test reports", desc: "Manually reading and interpreting lab and scan results" },
              { title: "Writing notes", desc: "Documenting every visit takes significant time after each appointment" },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-xl p-6 border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">What MedAssist AI does</h2>
          <p className="text-gray-500 mb-12">Enter symptoms. The AI does the heavy lifting.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            {[
              { emoji: "🔍", title: "Possible diagnoses", desc: "AI ranks the most likely conditions based on symptoms and history" },
              { emoji: "⚠️", title: "Key findings highlighted", desc: "Critical values and red flags are flagged immediately" },
              { emoji: "💬", title: "Plain language summaries", desc: "Explain reports to patients in simple, clear words" },
              { emoji: "📋", title: "Similar past cases", desc: "See how similar patients were diagnosed and treated" },
            ].map((f) => (
              <div key={f.title} className="flex gap-4 bg-gray-50 rounded-xl p-6">
                <div className="text-2xl">{f.emoji}</div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{f.title}</h3>
                  <p className="text-gray-500 text-sm">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Waitlist */}
      <section id="waitlist" className="bg-blue-600 py-20 px-8">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Be the first to try it</h2>
          <p className="text-blue-100 mb-8">Join doctors and clinics getting early access to MedAssist AI.</p>
          <div className="bg-white rounded-2xl p-8">
            <div className="flex flex-col gap-4">
              <input type="text" placeholder="Your full name" className="border border-gray-200 rounded-lg px-4 py-3 text-sm w-full outline-none focus:border-blue-400" />
              <input type="email" placeholder="Email address" className="border border-gray-200 rounded-lg px-4 py-3 text-sm w-full outline-none focus:border-blue-400" />
              <input type="text" placeholder="Clinic or hospital name" className="border border-gray-200 rounded-lg px-4 py-3 text-sm w-full outline-none focus:border-blue-400" />
              <button className="bg-blue-600 text-white py-3 rounded-lg text-sm font-medium w-full">
                Join the waitlist
              </button>
            </div>
            <p className="text-gray-400 text-xs mt-4">No spam. We'll only contact you when we're ready to launch.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 text-gray-400 text-sm border-t">
        © 2026 MedAssist AI. Built for doctors, by people who care about healthcare.
      </footer>

    </main>
  )
}