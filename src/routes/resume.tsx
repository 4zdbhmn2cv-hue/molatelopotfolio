import { marked } from 'marked'

import { createFileRoute } from '@tanstack/react-router'
import { allEducations } from 'content-collections'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

export const Route = createFileRoute('/resume')({
  component: Resume,
})

const skillGroups = [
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
]

function Resume() {
  const educations = [...allEducations].sort(
    (a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime(),
  )

  return (
    <div className="min-h-screen bg-[#0a0f1c] text-white pt-20">
      <div className="max-w-4xl mx-auto px-6 py-12 space-y-16">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold">Molatelo Pholoane</h1>
          <p className="text-sky-400 text-lg">N6 Electrical Engineering (Heavy Current) Graduate</p>
          <Separator className="mt-8 border-[#1f2937]" />
        </div>

        {/* Summary */}
        <section>
          <h2 className="text-2xl font-semibold text-sky-400 mb-4">Career Summary</h2>
          <div className="bg-[#111827] rounded-2xl p-8 border border-[#1f2937]">
            <p className="leading-relaxed text-gray-300">
              I am an aspiring Electrical Engineering artisan with strong theoretical knowledge in
              Heavy Current engineering and industrial systems. My focus is on preventative
              maintenance, breakdown maintenance, automation, and industrial technologies. I am
              highly safety conscious, hardworking, and committed to completing my Trade Test and
              eventually pursuing a Government Certificate of Competency (GCC).
            </p>
          </div>
        </section>

        {/* Education */}
        <section className="space-y-6">
          <h2 className="text-3xl font-semibold">Education</h2>
          <div className="space-y-4">
            {educations.map((edu) => (
              <div
                key={`${edu.school}-${edu.summary}`}
                className="bg-[#111827] rounded-2xl p-6 border border-[#1f2937] hover:-translate-y-1 transition-transform"
              >
                <div className="flex justify-between items-start flex-wrap gap-2 mb-3">
                  <div>
                    <h3 className="text-lg font-semibold">{edu.summary}</h3>
                    <p className="text-gray-400 text-sm">{edu.school}</p>
                  </div>
                  <span className="text-sky-400 text-sm font-medium">
                    {new Date(edu.startDate).getFullYear()}
                    {edu.endDate ? ` – ${new Date(edu.endDate).getFullYear()}` : ' – Present'}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {edu.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="text-xs border-sky-400/30 text-sky-300"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
                {edu.content && (
                  <div
                    className="prose prose-sm prose-invert max-w-none text-gray-400"
                    dangerouslySetInnerHTML={{ __html: marked(edu.content) }}
                  />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <section className="space-y-6">
          <h2 className="text-3xl font-semibold">Technical Skills</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {skillGroups.map((group) => (
              <div
                key={group.title}
                className="bg-[#111827] rounded-2xl p-6 border border-[#1f2937]"
              >
                <h3 className="font-semibold mb-4 text-sky-400">{group.title}</h3>
                <ul className="space-y-2 list-disc pl-5">
                  {group.skills.map((skill) => (
                    <li key={skill} className="text-gray-300 text-sm">{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Languages */}
        <section>
          <h2 className="text-3xl font-semibold mb-4">Languages</h2>
          <div className="bg-[#111827] rounded-2xl p-6 border border-[#1f2937]">
            <div className="flex flex-wrap gap-3">
              {['English', 'Northern Sotho', 'Afrikaans', 'IsiZulu'].map((lang) => (
                <Badge key={lang} className="bg-sky-400/10 text-sky-300 border-sky-400/30 text-sm px-4 py-1">
                  {lang}
                </Badge>
              ))}
            </div>
          </div>
        </section>
      </div>

      <footer className="text-center py-8 bg-[#030712] text-gray-500 text-sm mt-16">
        © 2026 Molatelo Pholoane | Electrical Engineering Portfolio
      </footer>
    </div>
  )
}
