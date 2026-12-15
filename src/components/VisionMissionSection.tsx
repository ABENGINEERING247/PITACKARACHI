import { Compass, Layers, Target } from 'lucide-react';
import { CAMPUS_INFO } from '../data/campusInfo';

const STRATEGIC_PILLARS = [
  {
    index: '01.',
    title: 'Techno-Managerial Training Diversification',
    detail:
      'Expanding emerging industrial technologies, operations management, production engineering, supply chain, and productivity programmes.',
  },
  {
    index: '02.',
    title: 'Precision Tooling & Gauge Manufacturing',
    detail:
      'Dedicated manufacturing facilities for dies, moulds, jigs, fixtures, and inspection gauges meeting industrial tolerances.',
  },
  {
    index: '03.',
    title: 'PITAC College of Technology',
    detail:
      'Evolving into a comprehensive technical institution uniting industrial training, precision manufacturing, and higher technical education.',
  },
];

export function VisionMissionSection() {
  return (
    <section
      id="vision-mission"
      className="py-16 lg:py-20 bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#01411C] uppercase">
              Institutional Mandate · {CAMPUS_INFO.regionalCenter}
            </p>
            <h2
              className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0A192F]"
              style={{ textWrap: 'balance' }}
            >
              Vision, Mission &amp; Strategic Plan
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md lg:text-right">
            {CAMPUS_INFO.ministry}
          </p>
        </div>

        {/* Vision & Mission Split */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Vision */}
          <article className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 pb-4 border-b border-slate-200">
                <div className="w-10 h-10 rounded-lg bg-[#01411C] text-white flex items-center justify-center shrink-0">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono font-semibold text-[#01411C]">01.</span>
                  <h3 className="text-lg sm:text-xl font-bold text-[#0A192F]">
                    Vision – PITAC Regional Centre, Karachi
                  </h3>
                </div>
              </div>

              <div className="mt-5 space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                <p>
                  To become a leading centre of excellence in techno-managerial education, advanced
                  technical training and manufacturing technologies, supporting Pakistan&apos;s
                  industrial growth and technological self-reliance.
                </p>
                <p>
                  To evolve into a comprehensive technical institution encompassing industrial
                  training, precision tooling manufacturing and higher technical education through
                  the establishment of PITAC College of Technology.
                </p>
              </div>
            </div>
          </article>

          {/* Mission */}
          <article className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 pb-4 border-b border-slate-200">
                <div className="w-10 h-10 rounded-lg bg-[#0A192F] text-white flex items-center justify-center shrink-0">
                  <Target className="w-5 h-5 text-[#FBBF24]" />
                </div>
                <div>
                  <span className="text-xs font-mono font-semibold text-[#01411C]">02.</span>
                  <h3 className="text-lg sm:text-xl font-bold text-[#0A192F]">
                    Mission – PITAC Regional Centre, Karachi
                  </h3>
                </div>
              </div>

              <div className="mt-5 space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                <p>
                  To broaden and diversify techno-managerial training programmes in emerging
                  industrial technologies, operations management, production engineering, supply chain
                  management and industrial productivity to meet industry requirements.
                </p>
                <p>
                  To develop state-of-the-art manufacturing capabilities for dies, moulds, jigs,
                  fixtures and inspection gauges, while providing quality technical education,
                  practical skills and industry-oriented qualifications.
                </p>
              </div>
            </div>
          </article>
        </div>

        {/* Strategic Plan Full-Width Block */}
        <article className="mt-6 rounded-xl border border-slate-200 bg-[#0A192F] text-white p-6 sm:p-8">
          <div className="flex items-center gap-3 pb-5 border-b border-white/10">
            <div className="w-10 h-10 rounded-lg bg-[#D97706] text-white flex items-center justify-center shrink-0">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-mono font-semibold text-[#FBBF24]">03.</span>
              <h3 className="text-lg sm:text-xl font-bold text-white">
                Strategic Plan – PITAC Regional Centre, Karachi
              </h3>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6 text-sm sm:text-base text-slate-200 leading-relaxed">
            <p>
              To progressively expand the Centre&apos;s institutional capacity through three strategic
              pillars: (i) diversification of techno-managerial training programmes, (ii)
              establishment of dedicated manufacturing facilities for dies, moulds, jigs, fixtures
              and inspection gauges, and (iii) establishment of PITAC College of Technology.
            </p>
            <p>
              To strengthen industry-academia collaboration, acquire modern machinery and equipment,
              develop qualified human resources, and establish sustainable operational and financial
              models for transforming the Centre into a comprehensive industrial technology,
              manufacturing and technical education hub.
            </p>
          </div>

          {/* Three Strategic Pillars Index */}
          <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {STRATEGIC_PILLARS.map((pillar) => (
              <div key={pillar.index} className="space-y-1.5">
                <div className="text-xs font-mono font-semibold text-[#FBBF24] tabular-nums">
                  Pillar {pillar.index}
                </div>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  {pillar.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
