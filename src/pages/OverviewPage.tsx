import { useState } from 'react';
import { ArrowRight, Maximize2 } from 'lucide-react';
import {
  GLOSSARY_TERMS,
  LAB_METRICS,
  LAB_SUBSYSTEMS,
  type PageId,
} from '../data/labData';
import type { LightboxImage } from '../components/LightboxModal';

interface OverviewPageProps {
  onNavigate: (page: PageId, anchor?: string) => void;
  onOpenLightbox: (img: LightboxImage) => void;
}

export default function OverviewPage({ onNavigate, onOpenLightbox }: OverviewPageProps) {
  const [selectedTermId, setSelectedTermId] = useState<string>(GLOSSARY_TERMS[0].id);
  const selectedTerm =
    GLOSSARY_TERMS.find((t) => t.id === selectedTermId) ?? GLOSSARY_TERMS[0];

  return (
    <div className="space-y-20">
      {/* Hero Split Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div className="space-y-5">
              <p className="text-xs font-medium tracking-wide text-[#4D5B70]">
                West Virginia University <span aria-hidden="true">·</span> Statler College of
                Engineering <span aria-hidden="true">·</span> LCSEE
              </p>

              <h1
                className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#002855] leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                Where students test the future of WVU’s critical infrastructure—safely.
              </h1>

              <p className="text-base sm:text-[1.0625rem] text-[#2D3748] leading-relaxed max-w-xl">
                The Cyber-physical Critical Infrastructure and Defense Lab (CCIDL), known as{' '}
                <strong className="font-semibold text-[#002855]">Evansdale 2050</strong>, is an
                industrial-grade scaled model of WVU’s Evansdale campus led by{' '}
                <strong className="font-semibold text-[#002855]">Dr. Mohamed Hefeida</strong>.
                Here, students connect software and artificial intelligence directly to real transit
                conveyors, traffic signals, robotics, and clean-energy hardware.
              </p>
            </div>

            <div className="pt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onNavigate('systems')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#002855] hover:bg-[#003E7E] rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Explore the Five Systems</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#people"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('people');
                }}
                className="text-sm font-semibold text-[#002855] hover:text-[#003E7E] underline underline-offset-4 py-2 whitespace-nowrap shrink-0"
              >
                Meet Faculty &amp; View Lab Reports
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="h-full min-h-[280px] sm:min-h-[340px] flex flex-col bg-white border border-[#DCE1E8] rounded-lg overflow-hidden">
              <div className="relative flex-1 min-h-[260px] bg-[#141B29] overflow-hidden">
                <img
                  src={`${import.meta.env.BASE_URL}images/lab/prt_conveyor.jpg`}
                  alt="Scaled Evansdale 2050 PRT industrial conveyor loop with pneumatic valves and wind turbines inside the WVU Critical Infrastructure Lab."
                  className="w-full h-full lg:h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      src: `${import.meta.env.BASE_URL}images/lab/prt_conveyor.jpg`,
                      alt: 'Scaled Evansdale 2050 PRT industrial conveyor loop with pneumatic valves and wind turbines inside the WVU Critical Infrastructure Lab.',
                      caption:
                        'Evansdale 2050 Testbed — PRT conveyor loop, pneumatic sortation valves, and wind turbines.',
                    })
                  }
                  aria-label="Enlarge lab photograph"
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#0B111C]/80 hover:bg-[#0B111C] rounded-md transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Inspect Photo</span>
                </button>
              </div>
              <figcaption className="px-4 py-3 text-xs text-[#4D5B70] bg-white border-t border-[#DCE1E8]">
                Evansdale 2050 Lab Table: PRT conveyor emulator, campus road markings, and wind
                turbines in the Lane Department.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width 4-Column Verified Facts Strip */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#DCE1E8] bg-white rounded-lg divide-y sm:divide-y-0 sm:divide-x divide-[#DCE1E8]">
          {LAB_METRICS.map((metric) => (
            <div key={metric.label} className="p-5 sm:p-6 space-y-1.5">
              <p className="font-display text-2xl font-bold text-[#002855] tabular-nums">
                {metric.value}
              </p>
              <p className="text-sm font-semibold text-[#141B29]">{metric.label}</p>
              <p className="text-xs text-[#4D5B70] leading-relaxed">{metric.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Plain-Language Guide for WVU Community Visitors */}
      <section className="bg-[#F1F3F6] border-y border-[#DCE1E8] py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#4D5B70]">
              For Visitors Across WVU
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold text-[#002855] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              What is a cyber-physical testbed, and why build one on campus?
            </h2>
            <p className="text-sm sm:text-base text-[#2D3748] leading-relaxed">
              Modern cities, power grids, and transit systems depend on industrial computers talking
              to physical motors, lights, and sensors. You cannot shut down Morgantown’s traffic
              network, an Amazon fulfillment warehouse, or WVU’s Personal Rapid Transit (PRT) to test
              experimental code.
            </p>
            <p className="text-sm sm:text-base text-[#2D3748] leading-relaxed">
              Evansdale 2050 solves that problem with a{' '}
              <strong className="font-semibold text-[#141B29]">culture of safe failure</strong>.
              Students first test ideas in computer simulations, then deploy the exact same logic on
              real Allen-Bradley and Schweitzer Engineering Laboratories (SEL) hardware—seeing real
              physical consequences without public-system risk.
            </p>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#DCE1E8] rounded-lg p-6 sm:p-7 space-y-5">
            <div className="space-y-1">
              <h3 className="font-display text-lg font-bold text-[#002855]">
                Hardware in Plain English
              </h3>
              <p className="text-xs sm:text-sm text-[#4D5B70]">
                Select any component below to see what it does in everyday terms and how it works in
                Evansdale 2050.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Lab hardware glossary"
              className="flex flex-wrap gap-2"
            >
              {GLOSSARY_TERMS.map((term) => {
                const isSelected = term.id === selectedTerm.id;
                return (
                  <button
                    key={term.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedTermId(term.id)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md border transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 min-h-[40px] ${
                      isSelected
                        ? 'bg-[#002855] text-white border-[#002855]'
                        : 'bg-[#FAF9F6] text-[#141B29] border-[#DCE1E8] hover:border-[#002855] hover:text-[#002855]'
                    }`}
                  >
                    {term.acronym}
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              aria-label={selectedTerm.fullName}
              className="pt-4 border-t border-[#DCE1E8] space-y-4"
            >
              <div>
                <p className="font-mono text-xs font-medium text-[#4D5B70]">
                  {selectedTerm.acronym}
                </p>
                <h4 className="font-display text-xl font-bold text-[#002855]">
                  {selectedTerm.fullName}
                </h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#4D5B70]">
                    Everyday Analogy
                  </p>
                  <p className="text-sm text-[#2D3748] leading-relaxed">
                    {selectedTerm.plainSummary}
                  </p>
                </div>
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#4D5B70]">
                    Inside Evansdale 2050
                  </p>
                  <p className="text-sm text-[#2D3748] leading-relaxed">
                    {selectedTerm.labRole}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Five Core Subsystems Overview */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#DCE1E8] pb-5">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#4D5B70]">
              Scaled Campus Architecture
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#002855]">
              Five interconnected subsystems on one table
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('systems')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#002855] hover:text-[#003E7E] underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <span>Open Interactive Systems Guide</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {LAB_SUBSYSTEMS.map((sub) => (
            <article
              key={sub.id}
              className="bg-white border border-[#DCE1E8] rounded-lg overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] bg-[#141B29] overflow-hidden">
                <img
                  src={sub.image}
                  alt={sub.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <p className="text-xs font-medium text-[#4D5B70]">
                    <span className="font-mono tabular-nums">{sub.number}</span>{' '}
                    <span aria-hidden="true">·</span> {sub.status}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#002855]">
                    {sub.title}
                  </h3>
                  <p className="text-sm text-[#2D3748] leading-relaxed line-clamp-4">
                    {sub.plainSummary}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#EBEEF3]">
                  <button
                    type="button"
                    onClick={() => onNavigate('systems', `subsystem-${sub.id}`)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#002855] hover:text-[#003E7E] cursor-pointer"
                  >
                    <span>Read Plain Guide &amp; Specs</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}

          {/* Origin & Evolution Card filling the 6th grid slot cleanly */}
          <article className="bg-[#002855] text-white rounded-lg p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-medium text-[#EAAA00]">
                Origin Story <span aria-hidden="true">·</span> Statler College
              </p>
              <h3 className="font-display text-xl font-bold text-white leading-snug">
                From one student’s capstone project to a $1.2M–$1.5M living resource
              </h3>
              <p className="text-sm text-[#D8E2F0] leading-relaxed">
                What started roughly three and a half years ago—when WVU electrical and computer
                engineering alumnus Michael Barchett built a scaled PRT replication prompted by Lane
                Department Chair Anurag Srivastava—has grown under Dr. Mohamed Hefeida into a
                multi-domain campus testbed spanning transit, AI traffic control, robotics, and
                clean power.
              </p>
            </div>
            <div className="pt-2 border-t border-[#184375] flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onNavigate('research')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EAAA00] hover:text-white cursor-pointer"
              >
                <span>Explore Research &amp; Security Lessons</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
