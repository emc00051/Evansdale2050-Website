import { useState } from 'react';
import { ArrowUpRight, FileText, Mail, MapPin, Phone } from 'lucide-react';
import { LAB_DOCUMENTS } from '../data/labData';

export default function PeopleVisitPage() {
  const [previewPdfUrl, setPreviewPdfUrl] = useState<string | null>(
    '/assets/aistudio/CCIDL_Summary_report_Sep_2025_V1_MH_9cd35aa1.pdf'
  );
  const [previewTitle, setPreviewTitle] = useState<string>(
    'CCIDL Summary Report (September 2025)'
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 space-y-16">
      {/* Header */}
      <header className="space-y-4 max-w-3xl">
        <p className="text-xs font-semibold tracking-wider uppercase text-[#4D5B70]">
          Leadership, Students &amp; Source Library
        </p>
        <h1
          className="font-display text-3xl sm:text-4xl font-extrabold text-[#002855] leading-tight"
          style={{ textWrap: 'balance' }}
        >
          People, industry partners, and verified lab records
        </h1>
        <p className="text-base text-[#2D3748] leading-relaxed">
          Located within WVU’s Benjamin M. Statler College of Engineering and Mineral Resources,
          the Critical Infrastructure Lab brings together faculty, undergraduate capstone teams,
          graduate researchers, and utility automation partners.
        </p>
      </header>

      {/* Faculty Lead Profile & Student Involvement */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <article className="lg:col-span-6 bg-white border border-[#DCE1E8] rounded-lg p-6 sm:p-8 space-y-5">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#4D5B70]">
              Faculty Lead
            </p>
            <h2 className="font-display text-2xl font-bold text-[#002855]">
              Dr. Mohamed Hefeida
            </h2>
            <p className="text-sm font-medium text-[#2D3748]">
              Teaching Associate Professor &amp; Program Director for Undergraduate and Graduate
              Studies in Computer Engineering
            </p>
            <p className="text-xs text-[#4D5B70]">
              Lane Department of Computer Science and Electrical Engineering (LCSEE)
            </p>
          </div>

          <dl className="space-y-3 pt-4 border-t border-[#DCE1E8] text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#002855] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <dt className="sr-only">Office Location</dt>
                <dd className="text-[#141B29]">
                  Advanced Engineering Research Building (AERB), Room 255
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-[#002855] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <dt className="sr-only">Email</dt>
                <dd>
                  <a
                    href="mailto:mohamed.hefeida@mail.wvu.edu"
                    className="text-[#002855] font-medium hover:underline underline-offset-4"
                  >
                    mohamed.hefeida@mail.wvu.edu
                  </a>
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[#002855] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <dt className="sr-only">Phone</dt>
                <dd>
                  <a
                    href="tel:+13042934326"
                    className="font-mono text-xs sm:text-sm text-[#141B29] hover:text-[#002855] hover:underline underline-offset-4 tabular-nums"
                  >
                    304-293-4326
                  </a>
                </dd>
              </div>
            </div>
          </dl>

          <div className="pt-4 border-t border-[#DCE1E8] space-y-2 text-xs text-[#4D5B70]">
            <p className="font-semibold text-[#141B29]">Education</p>
            <p>Ph.D. in Electrical and Computer Engineering, University of Illinois at Chicago (2013)</p>
            <p>
              M.Sc. in Electronics and Communications Engineering, Arab Academy for Science and
              Technology (2006)
            </p>
            <div className="pt-2">
              <a
                href="https://directory.statler.wvu.edu/faculty-staff-directory/mohamed-hefeida"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#002855] hover:text-[#003E7E] underline underline-offset-4"
              >
                <span>View Official Statler Faculty Directory Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>

        <div className="lg:col-span-6 space-y-6">
          <article className="bg-[#F1F3F6] border border-[#DCE1E8] rounded-lg p-6 space-y-3">
            <h2 className="font-display text-xl font-bold text-[#002855]">
              Multidisciplinary Student Involvement
            </h2>
            <p className="text-sm text-[#2D3748] leading-relaxed">
              Roughly 75% of the Evansdale 2050 testbed has been built by students—especially
              undergraduates participating through senior capstone projects and directed research.
              Active contributors come from Electrical Engineering (EE), Computer Engineering
              (CpE), Computer Science (CS), Cybersecurity, Industrial Engineering (IE), and
              Mechanical and Aerospace Engineering (MAE), as well as collaborators from outside
              LCSEE and outside WVU.
            </p>
            <p className="text-sm text-[#2D3748] leading-relaxed">
              Students learn to read industrial electrical drawings, wire PLC cabinets to safety
              standards, debug multi-device Ethernet/serial networks, and integrate machine learning
              with physical machinery.
            </p>
          </article>

          <article className="bg-white border border-[#DCE1E8] rounded-lg p-6 space-y-3">
            <h2 className="font-display text-xl font-bold text-[#002855]">
              Industry Collaboration &amp; Support Model
            </h2>
            <p className="text-sm text-[#2D3748] leading-relaxed">
              Because the lab uses real industrial controllers and cabinets, funding totals roughly
              $1.2M–$1.5M across research grants (including a ~$300k portion of a $1.5M project and a
              $200k solo award) and approximately ~$700k in industrial donations and support.
            </p>
            <p className="text-sm text-[#2D3748] leading-relaxed">
              Partners such as <strong>Schweitzer Engineering Laboratories (SEL)</strong>—whose
              donated equipment includes a ~$50k protection/automation cabinet—enable a mutually
              beneficial cycle: companies donate real hardware, students master their firmware and
              tools in class, and employers gain hire-ready graduates.
            </p>
          </article>
        </div>
      </section>

      {/* Lab Documents & External References */}
      <section id="lab-documents" className="space-y-8 scroll-mt-24">
        <div className="space-y-1.5 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#4D5B70]">
            Primary Sources &amp; Lab Archives
          </p>
          <h2 className="font-display text-2xl font-bold text-[#002855]">
            Lab documents, presentations, and university publications
          </h2>
          <p className="text-sm text-[#4D5B70]">
            Every technical specification and project story on this website is drawn directly from
            these verified documents and WVU sources.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {LAB_DOCUMENTS.map((doc) => (
            <article
              key={doc.id}
              className="bg-white border border-[#DCE1E8] rounded-lg p-5 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <p className="text-xs font-medium text-[#4D5B70]">{doc.dateOrContext}</p>
                <h3 className="font-display text-base font-bold text-[#002855] leading-snug">
                  {doc.title}
                </h3>
                <p className="text-sm text-[#2D3748] leading-relaxed">{doc.description}</p>
              </div>

              <div className="pt-3 border-t border-[#EBEEF3] flex flex-wrap items-center gap-3">
                {doc.kind === 'pdf' ? (
                  <>
                    <a
                      href={doc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#002855] hover:underline underline-offset-4"
                    >
                      <span>{doc.buttonLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </>
                ) : (
                  <a
                    href={doc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#002855] hover:text-[#003E7E] underline underline-offset-4"
                  >
                    <span>{doc.buttonLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
