import { ArrowUpRight } from 'lucide-react';

export default function ResearchPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 space-y-16">
      {/* Header */}
      <header className="space-y-4 max-w-3xl">
        <p className="text-xs font-semibold tracking-wider uppercase text-[#4D5B70]">
          Methodology, Security &amp; Campus Impact
        </p>
        <h1
          className="font-display text-3xl sm:text-4xl font-extrabold text-[#002855] leading-tight"
          style={{ textWrap: 'balance' }}
        >
          From computer simulation to resilient physical systems
        </h1>
        <p className="text-base text-[#2D3748] leading-relaxed">
          Evansdale 2050 bridges academic research and real industrial reliability. Students move
          through a three-stage progression—simulation, emulation, and physical implementation—while
          learning how subtle software bugs or cyber-physical attacks propagate into physical hardware.
        </p>
      </header>

      {/* Three-Stage Pipeline */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <article className="bg-white border border-[#DCE1E8] rounded-lg p-6 space-y-3">
          <p className="font-mono text-xs font-medium text-[#4D5B70]">Stage 01</p>
          <h2 className="font-display text-xl font-bold text-[#002855]">Simulation</h2>
          <p className="text-sm text-[#2D3748] leading-relaxed">
            Students build digital twins of Evansdale roadways in SUMO, NS3, and CARLA—using
            topological map data, Krauß vehicle physics, and weeks of real traffic observations at
            University Avenue and Oakland Street—before touching hardware.
          </p>
        </article>

        <article className="bg-white border border-[#DCE1E8] rounded-lg p-6 space-y-3">
          <p className="font-mono text-xs font-medium text-[#4D5B70]">Stage 02</p>
          <h2 className="font-display text-xl font-bold text-[#002855]">Emulation</h2>
          <p className="text-sm text-[#2D3748] leading-relaxed">
            Validated algorithms are deployed onto the scaled Evansdale table—running on
            CompactLogix PLCs, PowerFlex VFDs, NVIDIA Jetson edge computers, and SEL controllers
            subject to real electrical, mechanical, and network constraints.
          </p>
        </article>

        <article className="bg-white border border-[#DCE1E8] rounded-lg p-6 space-y-3">
          <p className="font-mono text-xs font-medium text-[#4D5B70]">Stage 03</p>
          <h2 className="font-display text-xl font-bold text-[#002855]">
            Cyber-Physical Defense
          </h2>
          <p className="text-sm text-[#2D3748] leading-relaxed">
            Once each subsystem passes I/O checkout, flow checkout, and OPC communication tests,
            teams introduce controlled faults and attack scenarios to evaluate detection, AI
            guardrails, and fail-safe recovery.
          </p>
        </article>
      </section>

      {/* Cyber-Physical Security & Real Troubleshooting Case Studies */}
      <section className="bg-[#F1F3F6] border border-[#DCE1E8] rounded-lg p-6 sm:p-8 space-y-8">
        <div className="space-y-1.5 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#4D5B70]">
            Real Lab Lessons
          </p>
          <h2 className="font-display text-2xl font-bold text-[#002855]">
            Why small timing faults and physical maintenance matter
          </h2>
          <p className="text-sm text-[#2D3748] leading-relaxed">
            In real critical infrastructure, failures rarely look like dramatic movie hacks. They
            often begin as tiny parameter drifts, sensor alignment quirks, or subtle hardware–software
            bugs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="bg-white border border-[#DCE1E8] rounded-lg p-6 space-y-3">
            <p className="text-xs font-medium text-[#4D5B70]">
              Parameter Sensitivity <span aria-hidden="true">·</span> Security Lesson
            </p>
            <h3 className="font-display text-lg font-bold text-[#002855]">
              The 1-millisecond drift cascade
            </h3>
            <p className="text-sm text-[#2D3748] leading-relaxed">
              Whether caused by a mis-tuned motor drive (+1 cm/s) or a subtle malicious tweak (a
              1 ms slowdown per rotation), small timing shifts look invisible on a single cycle.
              Over repeated conveyor loops, they accumulate until the robotic arm grasps the wrong
              spot—causing physical jams and pileups.
            </p>
          </article>

          <article className="bg-white border border-[#DCE1E8] rounded-lg p-6 space-y-3">
            <p className="text-xs font-medium text-[#4D5B70]">
              Troubleshooting Case Study <span aria-hidden="true">·</span> ~60 Hours
            </p>
            <h3 className="font-display text-lg font-bold text-[#002855]">
              The 1,000-unit communication dropout
            </h3>
            <p className="text-sm text-[#2D3748] leading-relaxed">
              During commissioning, the team encountered an intermittent communication loss roughly
              every 1,000 units. Tracing that rare failure to a quirky hardware–software interaction
              took about 60 hours of combined student and faculty effort—and became a documented
              reference for future lab cohorts.
            </p>
          </article>

          <article className="bg-white border border-[#DCE1E8] rounded-lg p-6 space-y-3">
            <p className="text-xs font-medium text-[#4D5B70]">
              Secure-by-Design <span aria-hidden="true">·</span> AI Guardrails
            </p>
            <h3 className="font-display text-lg font-bold text-[#002855]">
              Preventing “hallucinated” control actions
            </h3>
            <p className="text-sm text-[#2D3748] leading-relaxed">
              Adaptive traffic and energy models run with parameter sanity bounds, drift checks, and
              anomaly detection. Even if an upstream machine learning model recommends an extreme
              timing value, local PLC logic enforces safe minimums and clearance intervals.
            </p>
          </article>

          <article className="bg-white border border-[#DCE1E8] rounded-lg p-6 space-y-3">
            <p className="text-xs font-medium text-[#4D5B70]">
              Physical Reality <span aria-hidden="true">·</span> Pneumatic Maintenance
            </p>
            <h3 className="font-display text-lg font-bold text-[#002855]">
              Why the lab air line periodically goes “psshh”
            </h3>
            <p className="text-sm text-[#2D3748] leading-relaxed">
              Unlike clean textbook diagrams, industrial pneumatic lines are never 100% airtight.
              Students learn why compressors maintain line pressure for the PRT’s kicking flaps and
              run periodic moisture purges to prevent rust inside 4-way solenoid valves.
            </p>
          </article>
        </div>
      </section>

      {/* Publications, Student Recognition & Pedagogy */}
      <section className="space-y-8">
        <div className="space-y-1.5 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#4D5B70]">
            Verified Scholarship &amp; Student Honors
          </p>
          <h2 className="font-display text-2xl font-bold text-[#002855]">
            Published research and recognized WVU student work
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <article className="lg:col-span-6 bg-white border border-[#DCE1E8] rounded-lg p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-2.5">
              <p className="text-xs font-medium text-[#4D5B70]">
                IEEE Conference Paper <span aria-hidden="true">·</span> 2025
              </p>
              <h3 className="font-display text-lg font-bold text-[#002855]">
                Congestion-Based Traffic Control with Dynamic Algorithms and Supervised Machine
                Learning
              </h3>
              <p className="text-sm text-[#2D3748] leading-relaxed">
                Authored by <strong>S. M. Putney</strong>, <strong>M. S. Hefeida</strong>, and{' '}
                <strong>A. K. Srivastava</strong>, published in the{' '}
                <em>2025 IEEE World AI IoT Congress (AIIoT)</em>, Seattle, WA, pp. 0932–0939.
              </p>
              <p className="font-mono text-xs text-[#4D5B70]">
                DOI: 10.1109/AIIoT65859.2025.11105275
              </p>
            </div>
            <div>
              <a
                href="https://doi.org/10.1109/AIIoT65859.2025.11105275"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#002855] hover:text-[#003E7E] underline underline-offset-4"
              >
                <span>View IEEE DOI Record</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>

          <article className="lg:col-span-6 bg-white border border-[#DCE1E8] rounded-lg p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-2.5">
              <p className="text-xs font-medium text-[#4D5B70]">
                WVU SpeakWrite Contest Winners <span aria-hidden="true">·</span> Mountaineer Week
              </p>
              <h3 className="font-display text-lg font-bold text-[#002855]">
                Beyond the Fixed Timer
              </h3>
              <p className="text-sm text-[#2D3748] leading-relaxed">
                WVU students <strong>Tiago Breunig</strong> (Computer Engineering),{' '}
                <strong>Jerin Adkins</strong> (Computer Engineering), and{' '}
                <strong>Nathanson Gageby</strong> (Computer Science), supervised by Dr. Mohamed
                Hefeida, won WVU’s SpeakWrite Writing Appalachia Contest for their two-step
                framework upgrading outdated fixed-timer signals at local intersections such as
                Patteson Drive and Morrill Way.
              </p>
            </div>
            <div>
              <a
                href="https://speakwrite.wvu.edu/writing-appalachia-contest/tiago-breunig-jerin-adkins-and-nathanson-gageby"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#002855] hover:text-[#003E7E] underline underline-offset-4"
              >
                <span>Read on WVU SpeakWrite</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>

        {/* Pedagogy Highlight */}
        <article className="bg-[#002855] text-white rounded-lg p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-2.5">
            <p className="text-xs font-medium text-[#EAAA00]">
              Lab Culture <span aria-hidden="true">·</span> Hands-On Troubleshooting
            </p>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
              Real-world engineering values persistence over perfection on paper
            </h3>
            <p className="text-sm sm:text-base text-[#D8E2F0] leading-relaxed">
              Rather than starting from sterile textbook exercises, students inherit existing, messy
              industrial systems and learn interdependency thinking. As Dr. Hefeida shared during the
              lab tour, a student with a 2.7 GPA solved one of the lab’s deepest hardware–software
              integration bugs—demonstrating how practical debugging skill often matters more than
              GPA alone.
            </p>
          </div>
          <div className="lg:col-span-4 bg-[#0B3569] border border-[#1E4E8A] rounded-md p-5 space-y-2">
            <p className="font-display text-lg font-bold text-[#EAAA00]">
              From Capstone to Permanent Lab
            </p>
            <p className="text-xs text-[#D8E2F0] leading-relaxed">
              Featured in <em>Engineering WV Magazine</em> (Fall 2025) for transforming alumnus
              Michael Barchett’s PRT replication capstone into a permanent educational resource for
              the Statler College.
            </p>
            <a
              href="https://media.statler.wvu.edu/engineering-wv-magazine/fall-2025/from-capstone-project-to-real-world-resource-student-s-prt-replication-to-shape-future-learning"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-[#EAAA00] underline underline-offset-4 pt-1"
            >
              <span>Read Fall 2025 Feature</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </article>
      </section>

      {/* Future 2050 Roadmap */}
      <section className="space-y-6">
        <div className="space-y-1.5 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#4D5B70]">
            What Comes Next
          </p>
          <h2 className="font-display text-2xl font-bold text-[#002855]">
            Planned expansions toward a multi-domain 2050 campus
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              title: 'Class-Schedule PRT Alignment',
              body: 'Tying PRT dispatch and demand prediction models to WVU student class-change peaks for higher on-time arrivals.',
            },
            {
              title: 'North-Side Traffic & Campus Gate',
              body: 'Expanding LED signal hardware to north-side intersections and modeling the time-of-day traffic gate north of Evansdale Residential Complex.',
            },
            {
              title: 'Autonomous Mini-Vehicles',
              body: 'Adding small autonomous vehicles in progress that read live traffic signals and navigate the Evansdale tabletop road network.',
            },
            {
              title: 'Micro Hydro-Electric Generation',
              body: 'Extending the renewable power generation cabinet beyond wind and solar to incorporate a hydro-electric generation module.',
            },
            {
              title: 'Water & Natural Gas Domains',
              body: 'Expanding the multi-domain campus model to study water systems, natural gas infrastructure, and cross-utility dependencies.',
            },
            {
              title: 'Campus-Wide Energy Budgeting',
              body: 'Integrating Operations Research and Lean engineering methods with Industrial Engineering faculty to optimize energy allocation.',
            },
          ].map((item) => (
            <article
              key={item.title}
              className="bg-white border border-[#DCE1E8] rounded-lg p-5 space-y-2"
            >
              <h3 className="font-display text-base font-bold text-[#002855]">{item.title}</h3>
              <p className="text-sm text-[#2D3748] leading-relaxed">{item.body}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
