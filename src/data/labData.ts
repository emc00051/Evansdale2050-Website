export type PageId = 'overview' | 'systems' | 'architecture' | 'research' | 'people';

export interface GlossaryTerm {
  id: string;
  acronym: string;
  fullName: string;
  plainSummary: string;
  labRole: string;
}

export interface LabSubsystem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  status: string;
  plainSummary: string;
  studentLearning: string;
  technicalDetails: string[];
  specs: { label: string; value: string }[];
  image: string;
  imageAlt: string;
  imageCaption: string;
}

export interface NetworkNode {
  id: string;
  name: string;
  model: string;
  ip: string;
  layer: 'analysis' | 'core' | 'field';
  connection: string;
  parent: string;
  description: string;
  securityNote: string;
}

export interface BenchmarkDataset {
  id: string;
  title: string;
  subtitle: string;
  unitNote: string;
  takeaway: string;
  items: {
    label: string;
    tripTimePct: number;
    waitTimePct: number;
  }[];
}

export interface LabDocument {
  id: string;
  title: string;
  dateOrContext: string;
  description: string;
  href: string;
  kind: 'pdf' | 'external';
  buttonLabel: string;
}

export const LAB_METRICS = [
  {
    value: '~75%',
    label: 'Student-Built',
    detail: 'Constructed largely by undergraduates through senior capstones and lab research.',
  },
  {
    value: '$1.2M–$1.5M',
    label: 'Grants & Donations',
    detail: 'Combined research awards and industrial gear, including Schweitzer Engineering Laboratories (SEL) equipment.',
  },
  {
    value: '5 Subsystems',
    label: 'Integrated Campus Domains',
    detail: 'PRT transit, smart traffic signals, renewable generation, smart manufacturing, and power distribution.',
  },
  {
    value: '6+ Majors',
    label: 'Cross-Disciplinary Teams',
    detail: 'Students across EE, CpE, CS, Cybersecurity, Industrial Engineering, and Mechanical & Aerospace.',
  },
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'plc',
    acronym: 'PLC',
    fullName: 'Programmable Logic Controller',
    plainSummary:
      'A rugged industrial computer built to run physical equipment reliably around the clock—reading sensors and flipping valves, motors, or lights in milliseconds.',
    labRole:
      'CompactLogix 1769-L18ERM controllers run the PRT conveyor tracks, sortation flaps, traffic intersections, and power generation relays.',
  },
  {
    id: 'rtac',
    acronym: 'RTAC',
    fullName: 'Real-Time Automation Controller',
    plainSummary:
      'A specialized utility-grade controller designed for electric substations and power grids, where timing, protection, and failover decisions must be deterministic.',
    labRole:
      'An SEL-2241 RTAC (donated alongside SEL hardware) manages power distribution routing and on-grid/off-grid switching logic.',
  },
  {
    id: 'vfd',
    acronym: 'VFD',
    fullName: 'Variable Frequency Drive',
    plainSummary:
      'An electronic motor controller that precisely adjusts how fast an industrial AC motor spins rather than just turning it fully on or off.',
    labRole:
      'Five PowerFlex 525 VFDs regulate conveyor segment speeds on the PRT loop—demonstrating how even a 1 cm/s speed drift disrupts downstream robotics.',
  },
  {
    id: 'asi',
    acronym: 'ASi',
    fullName: 'Actuator-Sensor Interface',
    plainSummary:
      'A flat two-wire industrial trunk cable that carries both 24V power and digital data to dozens of small field sensors and signal lights without messy point-to-point wiring.',
    labRole:
      'A Bihl+Wiedemann ASi gateway connects crosswalk push buttons and 24VDC LED traffic lights across the Evansdale table intersections.',
  },
  {
    id: 'opc',
    acronym: 'OPC Server',
    fullName: 'Open Platform Communications Server',
    plainSummary:
      'A universal translator that lets factory PLCs speak safely with modern software, databases, and AI computers without exposing raw control wiring.',
    labRole:
      'Hosted on an NVIDIA Jetson Xavier (192.168.1.20), relaying sensor logs to the Windows data analysis station and returning approved timing updates.',
  },
  {
    id: 'jetson',
    acronym: 'Edge AI',
    fullName: 'NVIDIA Jetson Nano & Jetson Xavier',
    plainSummary:
      'Compact, energy-efficient computers mounted right at the lab table so machine learning models can process sensor and traffic patterns locally in real time.',
    labRole:
      'Runs adaptive traffic-signal machine learning models and hosts the OPC communications bridge with sanity guardrails.',
  },
];

export const LAB_SUBSYSTEMS: LabSubsystem[] = [
  {
    id: 'prt',
    number: '01',
    title: 'Personal Rapid Transit (PRT) Emulator',
    shortTitle: 'PRT Transit Loop',
    status: 'Installed · Ready for Commissioning & Testing',
    plainSummary:
      'WVU’s signature transit system is modeled as a continuous industrial conveyor loop with merging lanes and pneumatically actuated routing flaps. Carts travel past optical sensors to five selectable station destinations, letting students study scheduling, student class-change surges, and how tiny timing changes ripple through a transit network.',
    studentLearning:
      'Students program station routing, maintain pneumatic line pressure and moisture purges ("psshh" valves), and deploy a web operator interface that prevents unsafe manual commands.',
    technicalDetails: [
      'Conveyor loop with integral smaller conveyor straights that sort and merge carts across five station/drop-off options.',
      'Sortation uses linear actuators connected to swiveling levers, energized by an air compressor and 4-way pneumatic solenoid valves with periodic moisture purge.',
      'Carton and cart sensing via retroreflective photo eyes and dual SICK CLV305 barcode scan heads over serial link.',
      'Web-based PRT User Interface logs backend events continuously and sends strictly validated JSON payloads to the PLC backend (github.com/gribelUS/PRT_UI).',
    ],
    specs: [
      { label: 'Controller', value: 'CompactLogix 1769-L18ERM (192.168.1.51)' },
      { label: 'Motor Drives', value: '5× PowerFlex 525 VFDs (192.168.1.101–105)' },
      { label: 'Control / Motor Power', value: '24VDC Control · 3PH / 240VAC Motor' },
      { label: 'Sensing', value: 'Retroreflective Photo Eyes & SICK CLV305' },
    ],
    image: `${import.meta.env.BASE_URL}images/lab/prt_conveyor.jpg`,
    imageAlt:
      'Fully installed Evansdale 2050 PRT conveyor loop with industrial drive motor, pneumatic actuators, optical sensors, and wind turbines in the background.',
    imageCaption:
      'Fig. 1 — Fully installed PRT conveyor loop showing motor drive, pneumatic sortation actuators, and campus road markings.',
  },
  {
    id: 'traffic',
    number: '02',
    title: 'Smart Traffic Control Network',
    shortTitle: 'Smart Traffic Signals',
    status: 'Installed · SUMO/ML Published (IEEE AIIoT 2025)',
    plainSummary:
      'Many Appalachian intersections rely on fixed-duration traffic timers that keep drivers idling even when cross-streets are empty. On the south side of the Evansdale table, students wired eight intersections—six mirroring existing Morgantown intersections and two testing potential new signals—to test camera- and AI-driven adaptive signal timing.',
    studentLearning:
      'Students build realistic SUMO traffic models from weeks of real intersection observations (such as University Ave & Oakland St and Patteson Dr & Morrill Way), train XGBoost and decision-tree models, and add AI guardrails so signals never make unsafe decisions.',
    technicalDetails: [
      '8 modeled intersections on the south side of the campus table (6 existing real-world intersections + 2 currently unsignalized intersections), including a 5-intersection core test network.',
      'Sensors include crosswalk request push buttons and planned overhead cameras; actuators are 24VDC-rated LED traffic and pedestrian heads.',
      'Connected via Bihl+Wiedemann ASi (Actuator-Sensor interface) yellow trunk cable for modular 24VDC power and signal distribution.',
      'Simulation pipeline built in SUMO, NS3, and CARLA using Krauß vehicle physics before deploying adaptive timing on NVIDIA Jetson Nano hardware.',
    ],
    specs: [
      { label: 'Controller', value: 'CompactLogix 1769-L18ERM (192.168.1.54)' },
      { label: 'Field Bus', value: 'B&W ASi Gateway (192.168.1.150) at 24VDC' },
      { label: 'Edge AI Compute', value: 'NVIDIA Jetson Nano / Xavier' },
      { label: 'Simulation Tools', value: 'SUMO · NS3 · CARLA · Python ML' },
    ],
    image: `${import.meta.env.BASE_URL}images/lab/traffic_intersection.jpg`,
    imageAlt:
      'Scaled model intersection on the Evansdale 2050 table with yellow LED traffic lights, crosswalk lanes, and 3D-printed WVU campus buildings.',
    imageCaption:
      'Fig. 2 — Scaled Evansdale traffic intersection with 24VDC LED signal heads and 3D-printed campus buildings.',
  },
  {
    id: 'power-gen',
    number: '03',
    title: 'Renewable Power Generation',
    shortTitle: 'Power Generation',
    status: 'Cabinet Built · Outdoor Data Cart Active',
    plainSummary:
      'To explore how a future Evansdale campus can cut energy waste by roughly 10%, the lab combines horizontal blade-type wind turbines, vertical spiral-type turbines, solar panels, and a 24-volt battery bank. Because permanent rooftop mounting wasn’t feasible on the campus building, students built a portable "leaf table" cart to wheel panels and turbines outside for real weather data.',
    studentLearning:
      'Students learn to read industrial electrical schematics, wire DIN-rail relay cabinets from scratch, monitor current transducers, and train machine learning policies that decide when to store power, draw from the grid, or run off-grid.',
    technicalDetails: [
      'Includes both horizontal blade-type and vertical spiral-type wind turbines, solar panels, a coupled servo motor and 24VDC generator, and a 24V 100Ah LiTime battery bank.',
      'Custom control cabinet designed, wired, and installed by lab members using 24VDC relays and current transducers reporting generation/consumption to the OPC server.',
      'Control voltage and generation voltage operate at 24VDC for lab safety while maintaining industrial cabinet wiring standards.',
      'Future expansion planned to incorporate a micro hydro-electric generation module.',
    ],
    specs: [
      { label: 'Controller', value: 'CompactLogix 1769-L18ERM (192.168.1.52)' },
      { label: 'Servo Drive', value: 'Kinetix 1300 / 2198-C1007-ERS (192.168.1.110)' },
      { label: 'Storage & Bus', value: '24VDC Generation · 24V 100Ah Battery' },
      { label: 'Target Impact', value: '~10% Energy Reduction via Smart Dispatch' },
    ],
    image: `${import.meta.env.BASE_URL}images/lab/power_cabinet.jpg`,
    imageAlt:
      'Student-wired industrial power generation control cabinet housing DIN-rail relays, CompactLogix PLC, wireways, and a 24V 100Ah LiTime battery bank.',
    imageCaption:
      'Fig. 3 — Student-built power generation control cabinet with 24VDC relay logic, PLC rack, and 24V battery storage.',
  },
  {
    id: 'manufacturing',
    number: '04',
    title: 'Smart Manufacturing Cell',
    shortTitle: 'Smart Manufacturing',
    status: 'Arm Built · PRT Integration Underway',
    plainSummary:
      'By switching the PRT conveyor into a package-logistics mode similar to an automated fulfillment center, an industrial robotic arm reaches directly onto the moving track, identifies carts by color or ID, and palletizes them into one of five sorting zones. Visitors immediately see the physical trade-off between conveyor speed and robotic precision.',
    studentLearning:
      'Students study throughput bottlenecks, gripper alignment, and multi-protocol PLC-to-robot handshakes—discovering why a +1 cm/s conveyor speedup can cause the robot to miss its target.',
    technicalDetails: [
      'Integrates a Universal Robots (UR PolyScope X) industrial robotic arm directly with the PRT conveyor loop for pick-and-place operations.',
      'PLC sends trigger flags and destination zone commands (5 palletizing areas) to the robot controller and reads back live activity status.',
      'Supports color/ID scanning workflows to test automated sorting and material-handling resilience.',
    ],
    specs: [
      { label: 'Robot Controller', value: 'UR PolyScope X (192.168.1.55)' },
      { label: 'Sortation Zones', value: '5 Palletizing & Drop-Off Areas' },
      { label: 'Communication', value: 'Ethernet/IP & PLC Trigger/Status Flags' },
      { label: 'Core Lesson', value: 'Throughput vs. Precision Timing Trade-offs' },
    ],
    image: `${import.meta.env.BASE_URL}images/lab/early_table_footprint.jpg`,
    imageAlt:
      'Early Evansdale 2050 aluminum lab table showing the conveyor loop beside taped campus building footprints including MRB, ESB, ERB, AERB, and NRC.',
    imageCaption:
      'Fig. 4 — Conveyor cell alongside scaled campus footprints (MRB, ESB, ERB, AERB, and NRC) during table integration.',
  },
  {
    id: 'power-dist',
    number: '05',
    title: 'Power Distribution & Grid Protection',
    shortTitle: 'Power Distribution',
    status: 'Design, Budgeting & SEL Integration',
    plainSummary:
      'Generating clean energy only helps if the campus grid can route it safely during outages or peak class hours. Using utility-grade Schweitzer Engineering Laboratories (SEL) hardware, this subsystem models how a real campus substation balances loads, isolates faults, and switches between grid and backup battery power.',
    studentLearning:
      'Students gain direct hands-on experience with the same SEL protection and automation controllers used by electric utilities worldwide—turning classroom power-systems theory into practical engineering.',
    technicalDetails: [
      'Anchored by an SEL-RTAC (SEL-2241) Real-Time Automation Controller connected to the lab’s Master Managed Network Switch.',
      'Coordinates with the Power Generation PLC to decide on-grid, off-grid, and backup switching policies during simulated outages.',
      'Incorporates industrial donations from SEL (~$50k cabinet value) as part of the lab’s industry-aligned curriculum.',
    ],
    specs: [
      { label: 'Controller', value: 'SEL-RTAC SEL-2241 (192.168.1.53)' },
      { label: 'Industry Partner Gear', value: 'Schweitzer Engineering Laboratories (SEL)' },
      { label: 'Focus', value: 'Outage Failover · Load Prioritization' },
      { label: 'Planned Expansion', value: 'Campus-Wide Energy Budgeting' },
    ],
    image: `${import.meta.env.BASE_URL}images/lab/asi_nodes.jpg`,
    imageAlt:
      'Industrial Bihl+Wiedemann ASi distributed I/O nodes mounted beneath the Evansdale 2050 table with yellow trunk cabling.',
    imageCaption:
      'Fig. 5 — Distributed field I/O modules and ASi trunk cabling mounted beneath the Evansdale 2050 testbed.',
  },
];

export const LAB_GALLERY_EXTRA = [
  {
    image: `${import.meta.env.BASE_URL}images/lab/blade_windmill.jpg`,
    alt: 'Horizontal blade-type wind turbine mounted beside the Evansdale 2050 campus table and 3D-printed buildings.',
    caption: 'Fig. 6 — Blade-type wind turbine positioned above the south-side traffic network and 3D-printed Evansdale buildings.',
  },
  {
    image: `${import.meta.env.BASE_URL}images/lab/spiral_windmill.jpg`,
    alt: 'Vertical spiral-type wind turbines in white, red, and blue mounted at the edge of the Evansdale 2050 table.',
    caption: 'Fig. 7 — Vertical spiral-type wind turbines installed for low-turbulence clean energy harvesting tests.',
  },
];

export const NETWORK_NODES: NetworkNode[] = [
  {
    id: 'analysis-pc',
    name: 'Data Analysis Workstation',
    model: 'Windows Machine',
    ip: 'Behind Firewall',
    layer: 'analysis',
    connection: 'Ethernet via Firewall',
    parent: 'Firewall',
    description:
      'Runs SUMO, NS3, CARLA simulations and supervised ML training (Linear Regression, Decision Tree, Random Forest, XGBoost), evaluating KPIs and pushing updated control parameters.',
    securityNote:
      'Isolated from direct PLC I/O behind the lab firewall and OPC translation boundary.',
  },
  {
    id: 'opc-server',
    name: 'OPC Server',
    model: 'NVIDIA Jetson Xavier',
    ip: '192.168.1.20',
    layer: 'analysis',
    connection: 'Ethernet via Firewall',
    parent: 'Firewall',
    description:
      'Acts as the central data broker between field PLCs and AI analytics—continuously logging sensor states and relaying validated control updates back to controllers.',
    securityNote:
      'Enforces payload validation and parameter sanity bounds so malformed software requests cannot directly command physical actuators.',
  },
  {
    id: 'master-switch',
    name: 'Master Network Switch',
    model: 'Managed MCSESM093F1CU0',
    ip: '192.168.1.3',
    layer: 'core',
    connection: 'Ethernet Backbone',
    parent: 'Firewall',
    description:
      'Core managed industrial switch interconnecting the firewall, Wireless Access Point, Master Control HMI, subsystem switches, SEL-RTAC, and UR PolyScope X robot controller.',
    securityNote:
      'Managed switching enables traffic segmentation and monitoring across cyber-physical domains.',
  },
  {
    id: 'wap',
    name: 'Wireless Access Point',
    model: 'Industrial WAP',
    ip: '192.168.1.2',
    layer: 'core',
    connection: 'Ethernet to Master Switch',
    parent: 'Master Network Switch (192.168.1.3)',
    description:
      'Provides local wireless connectivity for mobile operator interfaces, portable diagnostics, and autonomous mini-vehicle experiments.',
    securityNote:
      'Separated from safety-critical wired PLC control loops.',
  },
  {
    id: 'hmi',
    name: 'Master Control HMI',
    model: 'Allen-Bradley PanelView 5310',
    ip: '192.168.1.70',
    layer: 'core',
    connection: 'Ethernet to Master Switch',
    parent: 'Master Network Switch (192.168.1.3)',
    description:
      'Physical industrial touchscreen operator station allowing students and instructors to monitor overall lab status and issue safe local overrides.',
    securityNote:
      'Mirrors real factory and substation local HMI consoles.',
  },
  {
    id: 'switch-1',
    name: 'Network Switch 1 (Transit & Traffic)',
    model: 'Managed MCSESM093F1CU0',
    ip: '192.168.1.4',
    layer: 'core',
    connection: 'Ethernet to Master Switch',
    parent: 'Master Network Switch (192.168.1.3)',
    description:
      'Dedicated managed switch serving the PRT Controller, Smart Traffic Controller, ASi Gateway, and all five PowerFlex 525 variable frequency drives.',
    securityNote:
      'Supports diagnostic monitoring—critical for catching subtle packet loss or timing drift.',
  },
  {
    id: 'sel-rtac',
    name: 'Power Distribution Controller',
    model: 'SEL-RTAC (SEL-2241)',
    ip: '192.168.1.53',
    layer: 'field',
    connection: 'Ethernet to Master Switch',
    parent: 'Master Network Switch (192.168.1.3)',
    description:
      'Utility-grade Schweitzer Engineering Laboratories controller managing campus microgrid routing, backup battery dispatch, and outage protection.',
    securityNote:
      'Built to real electric-utility cybersecurity and reliability standards.',
  },
  {
    id: 'ur-robot',
    name: 'Smart Manufacturing Controller',
    model: 'UR PolyScope X',
    ip: '192.168.1.55',
    layer: 'field',
    connection: 'Ethernet to Master Switch',
    parent: 'Master Network Switch (192.168.1.3)',
    description:
      'Commands the industrial robotic arm to reach into the PRT conveyor track, grasp carts, and palletize them into five designated zones.',
    securityNote:
      'Relies on synchronized trigger and status flags with the PRT PLC to prevent collisions or mis-grabs.',
  },
  {
    id: 'switch-2',
    name: 'Network Switch 2 (Power Generation)',
    model: 'Managed MCSESM093F1CU0',
    ip: '192.168.1.5',
    layer: 'core',
    connection: 'Ethernet to Master Switch',
    parent: 'Master Network Switch (192.168.1.3)',
    description:
      'Managed industrial switch linking the Power Generation PLC and Kinetix 1300 servo drive back to the lab backbone.',
    securityNote:
      'Isolates generation relays and servo motor feedback loops.',
  },
  {
    id: 'prt-plc',
    name: 'PRT Controller + Scan Heads',
    model: 'CompactLogix 1769-L18ERM + 2× SICK CLV305',
    ip: '192.168.1.51',
    layer: 'field',
    connection: 'Ethernet to Switch 1 · Serial to SICK Scan Heads',
    parent: 'Network Switch 1 (192.168.1.4)',
    description:
      'Controls PRT conveyor routing, pneumatic sortation levers, and cart identification via two serial-connected SICK CLV305 barcode scan heads.',
    securityNote:
      'Demonstrates serial-to-Ethernet bridging and strict command validation from the web UI.',
  },
  {
    id: 'traffic-plc',
    name: 'Traffic Controller',
    model: 'CompactLogix 1769-L18ERM',
    ip: '192.168.1.54',
    layer: 'field',
    connection: 'Ethernet to Switch 1',
    parent: 'Network Switch 1 (192.168.1.4)',
    description:
      'Executes traffic signal phase timings (North/South, East/West, pedestrian crossings) and receives adaptive timing adjustments from Edge AI.',
    securityNote:
      'Maintains safe minimum yellow/all-red clearance intervals regardless of upstream ML recommendations.',
  },
  {
    id: 'asi-gateway',
    name: 'ASi Gateway + Distributed I/O',
    model: 'Bihl+Wiedemann ASi Gateway',
    ip: '192.168.1.150',
    layer: 'field',
    connection: 'Ethernet to Switch 1 · ASi Trunk Cable to Distributed I/O',
    parent: 'Network Switch 1 (192.168.1.4)',
    description:
      'Bridges Ethernet traffic commands onto the yellow ASi trunk cable powering crosswalk buttons and 24VDC LED traffic heads across campus intersections.',
    securityNote:
      'Compact industrial bus topology minimizes cabinet wiring faults.',
  },
  {
    id: 'vfds',
    name: 'Conveyor Variable Frequency Drives (U0001–U0005)',
    model: '5× Allen-Bradley PowerFlex 525',
    ip: '192.168.1.101 – 192.168.1.105',
    layer: 'field',
    connection: 'Ethernet to Switch 1',
    parent: 'Network Switch 1 (192.168.1.4)',
    description:
      'Five networked drives controlling 3-phase 240VAC motors along each conveyor straight and loop segment.',
    securityNote:
      'Key target for parameter-drift security exercises: tiny speed changes accumulate into downstream pileups.',
  },
  {
    id: 'power-plc',
    name: 'Power Generation PLC + Servo Drive',
    model: 'CompactLogix 1769-L18ERM + Kinetix 1300 (U0201)',
    ip: '192.168.1.52 & 192.168.1.110',
    layer: 'field',
    connection: 'Ethernet to Switch 2',
    parent: 'Network Switch 2 (192.168.1.5)',
    description:
      'Monitors wind turbines, solar inputs, 24VDC relays, current transducers, and the coupled servo/generator assembly (2198-C1007-ERS).',
    securityNote:
      'Operates at 24VDC generation/control voltage with relay-level isolation.',
  },
];

export const BENCHMARK_DATASETS: BenchmarkDataset[] = [
  {
    id: 'ml-high',
    title: 'Supervised ML Models vs. Static Timer (High Congestion)',
    subtitle: 'Fig. 6 · CongestionScale = 1.0 · University Ave & Oakland St SUMO Model',
    unitNote: 'Higher positive % = greater reduction in trip/wait time compared to a static fixed-timer baseline.',
    takeaway:
      'XGBoost outperformed every other model in high congestion, improving average trip time by +37.25% and cutting average wait time by +65.96% over a fixed-timer signal.',
    items: [
      { label: 'Linear Regression', tripTimePct: -13.43, waitTimePct: -55.75 },
      { label: 'Decision Tree', tripTimePct: 16.25, waitTimePct: 22.15 },
      { label: 'Random Forest', tripTimePct: 16.25, waitTimePct: 22.15 },
      { label: 'XGBoost', tripTimePct: 37.25, waitTimePct: 65.96 },
    ],
  },
  {
    id: 'dyn-high',
    title: 'Dynamic Control Strategies A1–A4 (High Congestion)',
    subtitle: 'Fig. 3 · CongestionScale = 1.0 · Density-Based & Unconstrained Phase Tests',
    unitNote: 'Positive % indicates improvement over static baseline; negative % indicates worse performance than static baseline.',
    takeaway:
      'Under heavy rush-hour traffic, Strategy A4 led all dynamic rules (+30.43% trip time, +51.02% wait time), whereas A3 degraded flow (-51.04% / -86.08%)—proving why algorithms must be tested across regimes.',
    items: [
      { label: 'Strategy A1', tripTimePct: 25.07, waitTimePct: 40.35 },
      { label: 'Strategy A2', tripTimePct: 23.33, waitTimePct: 40.32 },
      { label: 'Strategy A3', tripTimePct: -51.04, waitTimePct: -86.08 },
      { label: 'Strategy A4', tripTimePct: 30.43, waitTimePct: 51.02 },
    ],
  },
  {
    id: 'dyn-med',
    title: 'Dynamic Control Strategies A1–A4 (Medium Congestion)',
    subtitle: 'Fig. 4 · CongestionScale = 0.75 · Density-Based & Unconstrained Phase Tests',
    unitNote: 'Positive % indicates improvement over static baseline; negative % indicates worse performance than static baseline.',
    takeaway:
      'At medium traffic volume, all four uncalibrated dynamic rules underperformed the fixed baseline on wait times (-81.58% to -142.47%), motivating the lab’s shift toward congestion-aware supervised ML.',
    items: [
      { label: 'Strategy A1', tripTimePct: -14.47, waitTimePct: -89.95 },
      { label: 'Strategy A2', tripTimePct: -19.21, waitTimePct: -126.48 },
      { label: 'Strategy A3', tripTimePct: -25.59, waitTimePct: -142.47 },
      { label: 'Strategy A4', tripTimePct: -14.45, waitTimePct: -81.58 },
    ],
  },
  {
    id: 'dyn-low',
    title: 'Dynamic Control Strategies A1–A4 (Low Congestion)',
    subtitle: 'Fig. 5 · CongestionScale = 0.50 · Density-Based & Unconstrained Phase Tests',
    unitNote: 'Positive % indicates improvement over static baseline; negative % indicates worse performance than static baseline.',
    takeaway:
      'In light traffic, only Strategy A3 improved average wait time (+23.50%) by immediately serving whichever lane detected a vehicle, while fixed-cycle density rules added delay.',
    items: [
      { label: 'Strategy A1', tripTimePct: -4.34, waitTimePct: -32.26 },
      { label: 'Strategy A2', tripTimePct: -4.35, waitTimePct: -27.65 },
      { label: 'Strategy A3', tripTimePct: -0.03, waitTimePct: 23.5 },
      { label: 'Strategy A4', tripTimePct: -3.71, waitTimePct: -29.95 },
    ],
  },
];

export const LAB_DOCUMENTS: LabDocument[] = [
  {
    id: 'ccidl-report',
    title: 'CCIDL Summary Report (September 2025)',
    dateOrContext: 'Technical Progress Report · Dr. Mohamed Hefeida & Lab Team',
    description:
      'Detailed subsystem engineering status, SUMO/ML traffic graphs, PRT user interface design, power cabinet schematics, and IEEE citation.',
    href: `${import.meta.env.BASE_URL}assets/aistudio/CCIDL_Summary_report_Sep_2025_V1_MH_9cd35aa1.pdf`,
    kind: 'pdf',
    buttonLabel: 'Open PDF Report',
  },
  {
    id: 'statler-mag',
    title: 'From Capstone Project to Real-World Resource',
    dateOrContext: 'Engineering WV Magazine · Fall 2025',
    description:
      'Statler College feature covering alumnus Michael Barchett’s initial PRT capstone replication and how it evolved into a permanent living lab.',
    href: 'https://media.statler.wvu.edu/engineering-wv-magazine/fall-2025/from-capstone-project-to-real-world-resource-student-s-prt-replication-to-shape-future-learning',
    kind: 'external',
    buttonLabel: 'Read Statler Article',
  },
  {
    id: 'speakwrite',
    title: 'Beyond the Fixed Timer — SpeakWrite Contest Winners',
    dateOrContext: 'WVU SpeakWrite · Tiago Breunig, Jerin Adkins & Nathanson Gageby',
    description:
      'Award-winning Mountaineer Week Writing Appalachia project applying Evansdale 2050 AI signal modeling to Appalachian intersections.',
    href: 'https://speakwrite.wvu.edu/writing-appalachia-contest/tiago-breunig-jerin-adkins-and-nathanson-gageby',
    kind: 'external',
    buttonLabel: 'View WVU SpeakWrite',
  },
  {
    id: 'prt-github',
    title: 'PRT User Interface Source Repository',
    dateOrContext: 'GitHub · Open-Source Lab Software',
    description:
      'Student-developed operator interface code for continuous event logging and PLC-safe PRT cart station routing.',
    href: 'https://github.com/gribelUS/PRT_UI',
    kind: 'external',
    buttonLabel: 'View GitHub Repo',
  },
];
