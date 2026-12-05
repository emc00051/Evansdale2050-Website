import { useState } from 'react';
import { BENCHMARK_DATASETS, NETWORK_NODES } from '../data/labData';

const WORKFLOW_STEPS = [
  {
    step: '01',
    direction: 'Upstream Sensing',
    title: 'Field Sensor → Controller (PLC)',
    detail:
      'Photo eyes, crosswalk request buttons, and current transducers capture real-time physical measurements and wire them into local CompactLogix PLCs or the SEL-RTAC.',
  },
  {
    step: '02',
    direction: 'Industrial Network',
    title: 'Network Switch → Master Switch → OPC Server',
    detail:
      'Managed switches (192.168.1.4 and 192.168.1.5) forward sensor tags through the Master Switch (192.168.1.3) to the NVIDIA Jetson Xavier OPC Server (192.168.1.20).',
  },
  {
    step: '03',
    direction: 'AI & Analytics',
    title: 'Data Analysis Workstation (Windows Machine)',
    detail:
      'Behind the lab firewall, analytics scripts preprocess raw logs, compute KPIs such as average wait time and trip duration, and run ML models to determine optimal settings.',
  },
  {
    step: '04',
    direction: 'Closed-Loop Control',
    title: 'Updated Control Values → Controller → Field Device',
    detail:
      'Sanity-checked timing or routing updates travel back through the OPC Server and managed switches to the PLC, modifying physical signal LEDs, VFDs, or pneumatic valves.',
  },
];

export default function ArchitecturePage() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('master-switch');
  const [selectedDatasetId, setSelectedDatasetId] = useState<string>('ml-high');
  const [activeWorkflowIdx, setActiveWorkflowIdx] = useState<number>(0);

  const selectedNode =
    NETWORK_NODES.find((n) => n.id === selectedNodeId) ?? NETWORK_NODES[0];
  const selectedDataset =
    BENCHMARK_DATASETS.find((d) => d.id === selectedDatasetId) ?? BENCHMARK_DATASETS[0];

  const analysisNodes = NETWORK_NODES.filter((n) => n.layer === 'analysis');
  const coreNodes = NETWORK_NODES.filter((n) => n.layer === 'core');
  const fieldNodes = NETWORK_NODES.filter((n) => n.layer === 'field');

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 space-y-16">
      {/* Header */}
      <header className="space-y-4 max-w-3xl">
        <p className="text-xs font-semibold tracking-wider uppercase text-[#4D5B70]">
          Communications &amp; AI Performance
        </p>
        <h1
          className="font-display text-3xl sm:text-4xl font-extrabold text-[#002855] leading-tight"
          style={{ textWrap: 'balance' }}
        >
          How sensors, PLCs, and AI communicate across the lab
        </h1>
        <p className="text-base text-[#2D3748] leading-relaxed">
          Every physical component on the Evansdale 2050 table connects through an industrial
          Ethernet and fieldbus network. Explore the closed-loop data workflow, click any hardware
          node in the network map, and compare verified traffic AI results below.
        </p>
      </header>

      {/* Closed-Loop Workflow Explorer */}
      <section className="space-y-6">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-bold text-[#002855]">
            Closed-Loop Control Workflow
          </h2>
          <p className="text-sm text-[#4D5B70]">
            Based on the CSEE 380 Evansdale 2050 system workflow: select a stage to follow data from
            the table to AI analysis and back.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {WORKFLOW_STEPS.map((item, idx) => {
            const isActive = idx === activeWorkflowIdx;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveWorkflowIdx(idx)}
                className={`text-left p-4 rounded-lg border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#002855] text-white border-[#002855]'
                    : 'bg-white text-[#141B29] border-[#DCE1E8] hover:border-[#002855]'
                }`}
              >
                <p
                  className={`font-mono text-xs tabular-nums ${
                    isActive ? 'text-[#EAAA00]' : 'text-[#4D5B70]'
                  }`}
                >
                  Step {item.step} · {item.direction}
                </p>
                <p className="font-display text-sm font-bold mt-1.5 leading-snug">
                  {item.title}
                </p>
              </button>
            );
          })}
        </div>

        <div className="bg-white border border-[#DCE1E8] rounded-lg p-6">
          <p className="font-mono text-xs text-[#4D5B70]">
            Stage {WORKFLOW_STEPS[activeWorkflowIdx].step} ·{' '}
            {WORKFLOW_STEPS[activeWorkflowIdx].direction}
          </p>
          <h3 className="font-display text-lg font-bold text-[#002855] mt-1">
            {WORKFLOW_STEPS[activeWorkflowIdx].title}
          </h3>
          <p className="text-sm sm:text-base text-[#2D3748] leading-relaxed mt-2 max-w-3xl">
            {WORKFLOW_STEPS[activeWorkflowIdx].detail}
          </p>
        </div>
      </section>

      {/* Interactive Network Topology Inspector */}
      <section className="space-y-6">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-bold text-[#002855]">
            Interactive Lab Network Architecture
          </h2>
          <p className="text-sm text-[#4D5B70]">
            Select any controller, switch, or server node from the verified{' '}
            <code className="font-mono text-xs">192.168.1.x</code> lab network to inspect its role
            and security boundary. All connections are Ethernet unless noted otherwise.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-[#F1F3F6] border border-[#DCE1E8] rounded-lg p-5 space-y-5">
            {/* Layer 1: Analytics & OPC */}
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#4D5B70]">
                Data &amp; OPC Layer (Behind Firewall)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {analysisNodes.map((node) => (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`text-left p-3.5 rounded-md border transition-colors cursor-pointer ${
                      selectedNodeId === node.id
                        ? 'bg-[#002855] text-white border-[#002855]'
                        : 'bg-white text-[#141B29] border-[#DCE1E8] hover:border-[#002855]'
                    }`}
                  >
                    <p className="text-xs font-semibold truncate">{node.name}</p>
                    <p
                      className={`font-mono text-[11px] tabular-nums mt-0.5 ${
                        selectedNodeId === node.id ? 'text-[#EAAA00]' : 'text-[#4D5B70]'
                      }`}
                    >
                      {node.model} · {node.ip}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Layer 2: Core Managed Network */}
            <div className="space-y-2 pt-3 border-t border-[#DCE1E8]">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#4D5B70]">
                Core Switching, Wireless &amp; Operator HMI
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {coreNodes.map((node) => (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`text-left p-3.5 rounded-md border transition-colors cursor-pointer ${
                      selectedNodeId === node.id
                        ? 'bg-[#002855] text-white border-[#002855]'
                        : 'bg-white text-[#141B29] border-[#DCE1E8] hover:border-[#002855]'
                    }`}
                  >
                    <p className="text-xs font-semibold truncate">{node.name}</p>
                    <p
                      className={`font-mono text-[11px] tabular-nums mt-0.5 ${
                        selectedNodeId === node.id ? 'text-[#EAAA00]' : 'text-[#4D5B70]'
                      }`}
                    >
                      {node.ip}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Layer 3: Field Controllers & Drives */}
            <div className="space-y-2 pt-3 border-t border-[#DCE1E8]">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#4D5B70]">
                Field Controllers, Robotics, ASi &amp; VFDs
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {fieldNodes.map((node) => (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`text-left p-3.5 rounded-md border transition-colors cursor-pointer ${
                      selectedNodeId === node.id
                        ? 'bg-[#002855] text-white border-[#002855]'
                        : 'bg-white text-[#141B29] border-[#DCE1E8] hover:border-[#002855]'
                    }`}
                  >
                    <p className="text-xs font-semibold truncate">{node.name}</p>
                    <p
                      className={`font-mono text-[11px] tabular-nums mt-0.5 truncate ${
                        selectedNodeId === node.id ? 'text-[#EAAA00]' : 'text-[#4D5B70]'
                      }`}
                    >
                      {node.ip}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Node Inspector Panel */}
          <aside
            aria-label="Selected network device details"
            className="lg:col-span-5 bg-white border border-[#DCE1E8] rounded-lg p-6 space-y-5 lg:sticky lg:top-24"
          >
            <div className="space-y-1">
              <p className="font-mono text-xs text-[#4D5B70] tabular-nums">
                IP Address: {selectedNode.ip}
              </p>
              <h3 className="font-display text-xl font-bold text-[#002855]">
                {selectedNode.name}
              </h3>
              <p className="text-xs font-medium text-[#4D5B70]">{selectedNode.model}</p>
            </div>

            <p className="text-sm text-[#2D3748] leading-relaxed">{selectedNode.description}</p>

            <dl className="space-y-3 pt-4 border-t border-[#DCE1E8] text-xs">
              <div>
                <dt className="font-semibold text-[#4D5B70]">Upstream Link</dt>
                <dd className="text-[#141B29] mt-0.5">{selectedNode.parent}</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#4D5B70]">Physical Interface</dt>
                <dd className="text-[#141B29] mt-0.5">{selectedNode.connection}</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#4D5B70]">Cyber-Physical Security Note</dt>
                <dd className="text-[#141B29] mt-0.5 leading-relaxed">
                  {selectedNode.securityNote}
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      {/* Verified Traffic AI Simulation Benchmarks */}
      <section className="space-y-6">
        <div className="space-y-1 max-w-3xl">
          <h2 className="font-display text-2xl font-bold text-[#002855]">
            Verified Traffic Simulation &amp; Machine Learning Results
          </h2>
          <p className="text-sm text-[#4D5B70]">
            Data from Figures 3–6 of the September 2025 CCIDL Summary Report modeling the University
            Avenue &amp; Oakland Street intersection in SUMO against a static fixed-timer signal.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Traffic simulation benchmark datasets"
          className="flex flex-wrap gap-2"
        >
          {BENCHMARK_DATASETS.map((ds) => {
            const active = ds.id === selectedDataset.id;
            return (
              <button
                key={ds.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedDatasetId(ds.id)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[40px] ${
                  active
                    ? 'bg-[#002855] text-white border-[#002855]'
                    : 'bg-white text-[#141B29] border-[#DCE1E8] hover:border-[#002855]'
                }`}
              >
                {ds.id === 'ml-high' && 'Supervised ML (High)'}
                {ds.id === 'dyn-high' && 'Dynamic A1–A4 (High)'}
                {ds.id === 'dyn-med' && 'Dynamic A1–A4 (Medium)'}
                {ds.id === 'dyn-low' && 'Dynamic A1–A4 (Low)'}
              </button>
            );
          })}
        </div>

        <div className="bg-white border border-[#DCE1E8] rounded-lg p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <p className="font-mono text-xs text-[#4D5B70]">{selectedDataset.subtitle}</p>
            <h3 className="font-display text-xl font-bold text-[#002855]">
              {selectedDataset.title}
            </h3>
            <p className="text-xs text-[#4D5B70]">{selectedDataset.unitNote}</p>
          </div>

          <div className="space-y-5">
            {selectedDataset.items.map((row) => {
              const tripWidth = Math.min(100, Math.abs(row.tripTimePct) * 0.68);
              const waitWidth = Math.min(100, Math.abs(row.waitTimePct) * 0.68);

              return (
                <div
                  key={row.label}
                  className="p-4 bg-[#FAF9F6] border border-[#EBEEF3] rounded-md space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-display text-sm font-bold text-[#141B29]">{row.label}</p>
                    <p className="font-mono text-xs text-[#4D5B70] tabular-nums">
                      Trip Time: {row.tripTimePct > 0 ? '+' : ''}
                      {row.tripTimePct.toFixed(2)}%{' '}
                      <span aria-hidden="true">·</span> Wait Time:{' '}
                      {row.waitTimePct > 0 ? '+' : ''}
                      {row.waitTimePct.toFixed(2)}%
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="grid grid-cols-12 items-center gap-3 text-xs">
                      <span className="col-span-4 sm:col-span-3 text-[#4D5B70] font-medium">
                        Avg. Trip Time
                      </span>
                      <div className="col-span-5 sm:col-span-7 h-3 bg-[#EBEEF3] rounded-sm overflow-hidden">
                        <div
                          className={`h-full rounded-sm ${
                            row.tripTimePct >= 0 ? 'bg-[#002855]' : 'bg-[#B91C1C]'
                          }`}
                          style={{ width: `${Math.max(2, tripWidth)}%` }}
                        />
                      </div>
                      <span
                        className={`col-span-3 sm:col-span-2 text-right font-mono font-semibold tabular-nums ${
                          row.tripTimePct >= 0 ? 'text-[#002855]' : 'text-[#991B1B]'
                        }`}
                      >
                        {row.tripTimePct >= 0 ? 'Faster ' : 'Slower '}
                        {Math.abs(row.tripTimePct).toFixed(2)}%
                      </span>
                    </div>

                    <div className="grid grid-cols-12 items-center gap-3 text-xs">
                      <span className="col-span-4 sm:col-span-3 text-[#4D5B70] font-medium">
                        Avg. Wait Time
                      </span>
                      <div className="col-span-5 sm:col-span-7 h-3 bg-[#EBEEF3] rounded-sm overflow-hidden">
                        <div
                          className={`h-full rounded-sm ${
                            row.waitTimePct >= 0 ? 'bg-[#946800]' : 'bg-[#B91C1C]'
                          }`}
                          style={{ width: `${Math.max(2, waitWidth)}%` }}
                        />
                      </div>
                      <span
                        className={`col-span-3 sm:col-span-2 text-right font-mono font-semibold tabular-nums ${
                          row.waitTimePct >= 0 ? 'text-[#735100]' : 'text-[#991B1B]'
                        }`}
                      >
                        {row.waitTimePct >= 0 ? 'Faster ' : 'Slower '}
                        {Math.abs(row.waitTimePct).toFixed(2)}%
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-4 bg-[#F1F3F6] rounded-md border border-[#DCE1E8]">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#002855]">
              Key Takeaway
            </p>
            <p className="text-sm text-[#2D3748] leading-relaxed mt-1">
              {selectedDataset.takeaway}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
