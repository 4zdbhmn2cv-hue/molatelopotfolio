import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <div className="bg-[#0a0f1c] text-white min-h-screen">
      {/* Hero */}
      <section
        className="h-screen flex justify-center items-center text-center px-[10%]"
        style={{
          background: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.85)),
            url('https://images.unsplash.com/photo-1509395176047-4a66953fd231?q=80&w=1600&auto=format&fit=crop')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div>
          <h2 className="text-6xl font-bold mb-4 leading-tight">
            N6 <span className="text-sky-400">Electrical Engineering</span> Graduate
          </h2>
          <p className="max-w-2xl mx-auto text-gray-300 text-lg mb-8">
            Highly motivated Electrical Engineering (Heavy Current) graduate passionate about
            industrial systems, fault finding, preventative maintenance, power machines,
            industrial electronics, automation systems, and data analytics.
          </p>
          <Link
            to="/resume"
            className="inline-block px-8 py-4 bg-sky-400 text-black font-bold rounded-lg hover:bg-sky-500 transition-colors no-underline"
          >
            View Resume
          </Link>
        </div>
      </section>

      {/* About */}
      <section className="py-24 px-[10%]">
        <h2 className="text-4xl font-bold text-sky-400 text-center mb-8">About Me</h2>
        <div className="bg-[#111827] rounded-2xl p-8 border border-[#1f2937] max-w-3xl mx-auto">
          <p className="text-gray-300 leading-relaxed mb-4">
            I am an aspiring Electrical Engineering artisan with strong theoretical knowledge in
            Heavy Current engineering and industrial systems. My focus is on preventative maintenance,
            breakdown maintenance, automation, and industrial technologies.
          </p>
          <p className="text-gray-300 leading-relaxed mb-4">
            I am highly safety conscious, hardworking, and committed to completing my Trade Test
            and eventually pursuing a Government Certificate of Competency (GCC).
          </p>
          <p className="text-gray-300 leading-relaxed">
            Alongside engineering, I am also expanding my digital and analytical skills through
            ALX Data Analytics.
          </p>
        </div>
      </section>

      {/* Skills preview */}
      <section className="py-24 px-[10%] bg-[#080d18]">
        <h2 className="text-4xl font-bold text-sky-400 text-center mb-8">Technical Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            {
              title: 'Electrical & Maintenance',
              skills: [
                'Fault Finding & Testing',
                'Three-Phase Power Systems',
                'Motor Control Centers (MCC)',
                'Switchgear & Transformers',
                'Preventative Maintenance',
                'Breakdown Maintenance',
              ],
            },
            {
              title: 'Automation & Technology',
              skills: [
                'Programmable Logic Controllers (PLC)',
                'SCADA Systems',
                'Industrial IoT (IIoT)',
                'Industrial Electronics',
                'Data Engineering',
                'Data Analytics',
              ],
            },
            {
              title: 'Professional Skills',
              skills: [
                'Problem Solving',
                'Communication',
                'Team Collaboration',
                'Safety Awareness',
                'Adaptability',
                'Time Management',
              ],
            },
          ].map((group) => (
            <div
              key={group.title}
              className="bg-[#111827] rounded-2xl p-8 border border-[#1f2937] hover:-translate-y-1 transition-transform"
            >
              <h3 className="text-lg font-semibold mb-4 text-white">{group.title}</h3>
              <ul className="space-y-2 list-disc pl-5">
                {group.skills.map((s) => (
                  <li key={s} className="text-gray-300 text-sm">{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 bg-[#030712] text-gray-500 text-sm">
        © 2026 Molatelo Pholoane | Electrical Engineering Portfolio
      </footer>
    </div>
  )
}
