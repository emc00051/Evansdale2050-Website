import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { LAB_GALLERY_EXTRA, LAB_SUBSYSTEMS } from '../data/labData';
import type { LightboxImage } from '../components/LightboxModal';

interface SystemsPageProps {
  onOpenLightbox: (img: LightboxImage) => void;
}

const STATION_OPTIONS = [
  { id: 1, name: 'Station 1 · Engineering Sciences (ESB)', route: 'Main Loop Northbound' },
  { id: 2, name: 'Station 2 · Mineral Resources (MRB)', route: 'Pneumatic Diverter A' },
  { id: 3, name: 'Station 3 · Engineering Research (ERB)', route: 'Merge Track East' },
  { id: 4, name: 'Station 4 · Advanced Eng. Research (AERB)', route: 'Pneumatic Diverter B' },
  { id: 5, name: 'Drop-Off Area · Robotic Palletizing Zone', route: 'UR Arm Extraction' },
];

export default function SystemsPage({ onOpenLightbox }: SystemsPageProps) {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [audienceMode, setAudienceMode] = useState<'visitor' | 'engineering'>('visitor');
  const [selectedCart, setSelectedCart] = useState<string>('Cart #04');
  const [selectedStation, setSelectedStation] = useState<number>(1);
  const [eventLog, setEventLog] = useState<string[]>([
    'Retroreflective photo eye detected Cart #04 entering main conveyor loop.',
    'SICK CLV305 scan head verified cart ID and reported active status to OPC Server.',
  ]);

  const visibleSubsystems =
    activeFilter === 'all'
      ? LAB_SUBSYSTEMS
      : LAB_SUBSYSTEMS.filter((s) => s.id === activeFilter);

  const handleDispatchPreview = () => {
    const target = STATION_OPTIONS.find((s) => s.id === selectedStation) ?? STATION_OPTIONS[0];
    const nextEntry = `UI sent validated payload for ${selectedCart} -> ${target.name}; backend instructed CompactLogix PLC (${target.route}).`;
    setEventLog((prev) => [nextEntry, ...prev].slice(0, 4));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 space-y-14">
      {/* Page Header */}
      <header className="space-y-4 max-w-3xl">
        <p className="text-xs font-semibold tracking-wider uppercase text-[#4D5B70]">
          Physical Testbed Subsystems
        </p>
        <h1
          className="font-display text-3xl sm:text-4xl font-extrabold text-[#002855] leading-tight"
          style={{ textWrap: 'balance' }}
        >
          Five real-world systems modeled on one campus table
        </h1>
        <p className="text-base text-[#2D3748] leading-relaxed">
          Evansdale 2050 recreates existing Morgantown campus infrastructure—including the PRT and
          signalized intersections—alongside future clean-energy and smart-manufacturing systems.
          Switch between the Visitor Guide and Engineering Specs views below depending on your
          background.
        </p>
      </header>

      {/* Filter & View Mode Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#DCE1E8]">
        <div
          role="group"
          aria-label="Filter by subsystem"
          className="flex flex-wrap items-center gap-1.5"
        >
          <button
            type="button"
            onClick={() => setActiveFilter('all')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[40px] ${
              activeFilter === 'all'
                ? 'bg-[#002855] text-white border-[#002855]'
                : 'bg-white text-[#141B29] border-[#DCE1E8] hover:border-[#002855]'
            }`}
          >
            All Five Systems
          </button>
          {LAB_SUBSYSTEMS.map((sub) => (
            <button
              key={sub.id}
              type="button"
              onClick={() => setActiveFilter(sub.id)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[40px] ${
                activeFilter === sub.id
                  ? 'bg-[#002855] text-white border-[#002855]'
                  : 'bg-white text-[#141B29] border-[#DCE1E8] hover:border-[#002855]'
              }`}
            >
              {sub.number}. {sub.shortTitle}
            </button>
          ))}
        </div>

        <div
          role="group"
          aria-label="Select explanation depth"
          className="inline-flex items-center p-1 bg-[#EBEEF3] rounded-md self-start lg:self-auto"
        >
          <button
            type="button"
            onClick={() => setAudienceMode('visitor')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[36px] ${
              audienceMode === 'visitor'
                ? 'bg-white text-[#002855] shadow-xs'
                : 'text-[#4D5B70] hover:text-[#141B29]'
            }`}
          >
            Visitor Guide
          </button>
          <button
            type="button"
            onClick={() => setAudienceMode('engineering')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[36px] ${
              audienceMode === 'engineering'
                ? 'bg-white text-[#002855] shadow-xs'
                : 'text-[#4D5B70] hover:text-[#141B29]'
            }`}
          >
            Engineering Specs
          </button>
        </div>
      </div>

      {/* Subsystems List */}
      <div className="space-y-10">
        {visibleSubsystems.map((sub) => (
          <section
            key={sub.id}
            id={`subsystem-${sub.id}`}
            className="bg-white border border-[#DCE1E8] rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="lg:col-span-5 bg-[#141B29] flex flex-col">
              <div className="relative flex-1 min-h-[240px] overflow-hidden">
                <img
                  src={sub.image}
                  alt={sub.imageAlt}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      src: sub.image,
                      alt: sub.imageAlt,
                      caption: sub.imageCaption,
                    })
                  }
                  aria-label={`Enlarge ${sub.shortTitle} photograph`}
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#0B111C]/80 hover:bg-[#0B111C] rounded-md transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Enlarge</span>
                </button>
              </div>
              <p className="px-4 py-2.5 text-xs text-[#C7D3E3] bg-[#0F1724] border-t border-[#243247]">
                {sub.imageCaption}
              </p>
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-[#4D5B70]">
                    <span className="font-mono tabular-nums">Subsystem {sub.number}</span>{' '}
                    <span aria-hidden="true">·</span> {sub.status}
                  </p>
                  <h2 className="font-display text-2xl font-bold text-[#002855]">{sub.title}</h2>
                </div>

                {audienceMode === 'visitor' ? (
                  <div className="space-y-4">
                    <p className="text-sm sm:text-base text-[#2D3748] leading-relaxed">
                      {sub.plainSummary}
                    </p>
                    <div className="p-4 bg-[#F1F3F6] rounded-md space-y-1">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#002855]">
                        What Students Practice Here
                      </p>
                      <p className="text-sm text-[#2D3748] leading-relaxed">
                        {sub.studentLearning}
                      </p>
                    </div>
                  </div>
                ) : (
                  <ul className="space-y-2.5 text-sm text-[#2D3748] leading-relaxed list-disc pl-5">
                    {sub.technicalDetails.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                )}
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 pt-5 border-t border-[#DCE1E8]">
                {sub.specs.map((spec) => (
                  <div key={spec.label} className="space-y-0.5">
                    <dt className="text-xs font-medium text-[#4D5B70]">{spec.label}</dt>
                    <dd className="font-mono text-xs sm:text-[13px] font-medium text-[#141B29] tabular-nums">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        ))}
      </div>

      {/* Interactive PRT Operator Workflow Demonstration */}
      <section className="bg-[#F1F3F6] border border-[#DCE1E8] rounded-lg p-6 sm:p-8 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#4D5B70]">
              Interactive Operator Concept
            </p>
            <h2 className="font-display text-2xl font-bold text-[#002855]">
              How the PRT User Interface keeps operators safe
            </h2>
            <p className="text-sm text-[#2D3748] leading-relaxed">
              The lab’s custom PRT web application (<code className="font-mono text-xs">PRT_UI</code>)
              was intentionally designed so an operator does not need deep PLC programming knowledge.
              Instead of allowing direct edits to ladder logic, the interface reads active carts,
              logs backend events, and sends strictly validated payloads for five station or
              drop-off options.
            </p>
            <p className="text-xs text-[#4D5B70] leading-relaxed">
              Interactive model below illustrates the documented payload workflow described in the
              September 2025 CCIDL Summary Report.
            </p>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#DCE1E8] rounded-lg p-5 sm:p-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="cart-select"
                  className="block text-xs font-semibold text-[#141B29]"
                >
                  Active Cart Detected
                </label>
                <select
                  id="cart-select"
                  value={selectedCart}
                  onChange={(e) => setSelectedCart(e.target.value)}
                  className="w-full h-10 px-3 text-sm bg-[#FAF9F6] border border-[#DCE1E8] rounded-md text-[#141B29]"
                >
                  <option value="Cart #04">Cart #04 (Active on Loop)</option>
                  <option value="Cart #07">Cart #07 (Approaching Diverter)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="station-select"
                  className="block text-xs font-semibold text-[#141B29]"
                >
                  Choose 1 of 5 Destination Options
                </label>
                <select
                  id="station-select"
                  value={selectedStation}
                  onChange={(e) => setSelectedStation(Number(e.target.value))}
                  className="w-full h-10 px-3 text-sm bg-[#FAF9F6] border border-[#DCE1E8] rounded-md text-[#141B29]"
                >
                  {STATION_OPTIONS.map((st) => (
                    <option key={st.id} value={st.id}>
                      {st.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <p className="font-mono text-xs text-[#4D5B70]">
                Payload: {`{ cart: "${selectedCart}", destinationId: ${selectedStation} }`}
              </p>
              <button
                type="button"
                onClick={handleDispatchPreview}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#002855] hover:bg-[#003E7E] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Send Routing Request
              </button>
            </div>

            <div className="border-t border-[#DCE1E8] pt-4 space-y-2">
              <p className="text-xs font-semibold text-[#002855]">
                Simulated Backend Event Sequence Log
              </p>
              <ul className="space-y-1.5">
                {eventLog.map((entry, idx) => (
                  <li
                    key={`${idx}-${entry}`}
                    className="font-mono text-xs text-[#2D3748] bg-[#FAF9F6] px-3 py-2 rounded border border-[#EBEEF3]"
                  >
                    {entry}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Renewable Energy Wind Turbines Gallery */}
      <section className="space-y-5">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-bold text-[#002855]">
            Additional Lab Hardware Views
          </h2>
          <p className="text-sm text-[#4D5B70]">
            Clean-energy wind turbines mounted directly alongside the Evansdale 2050 table.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LAB_GALLERY_EXTRA.map((item) => (
            <figure
              key={item.image}
              className="bg-white border border-[#DCE1E8] rounded-lg overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[4/3] bg-[#141B29] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      src: item.image,
                      alt: item.alt,
                      caption: item.caption,
                    })
                  }
                  aria-label={`Enlarge ${item.caption}`}
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#0B111C]/80 hover:bg-[#0B111C] rounded-md transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Enlarge</span>
                </button>
              </div>
              <figcaption className="px-4 py-3 text-xs text-[#4D5B70] border-t border-[#DCE1E8]">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
