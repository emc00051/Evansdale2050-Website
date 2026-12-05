import type { PageId } from '../data/labData';

interface FooterProps {
  onNavigate: (page: PageId, anchor?: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#002855] text-[#E6ECF5] border-t border-[#0F3C70] mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5 space-y-3">
          <p className="font-display text-lg font-bold text-white tracking-tight">
            Critical Infrastructure Lab (Evansdale 2050)
          </p>
          <p className="text-sm text-[#C7D3E3] leading-relaxed max-w-md">
            Cyber-physical Critical Infrastructure and Defense Lab (CCIDL) in the Lane Department of
            Computer Science and Electrical Engineering, Benjamin M. Statler College of Engineering
            and Mineral Resources, West Virginia University.
          </p>
          <p className="text-xs text-[#EAAA00] font-medium pt-1">
            Morgantown, West Virginia · Evansdale Campus
          </p>
        </div>

        <div className="md:col-span-3 space-y-2.5">
          <h2 className="text-sm font-semibold text-white">Explore Sections</h2>
          <ul className="space-y-2 text-sm text-[#C7D3E3]">
            <li>
              <a
                href="#overview"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('overview');
                }}
                className="hover:text-white underline-offset-4 hover:underline"
              >
                Overview &amp; Plain-Language Guide
              </a>
            </li>
            <li>
              <a
                href="#systems"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('systems');
                }}
                className="hover:text-white underline-offset-4 hover:underline"
              >
                Five Campus Subsystems
              </a>
            </li>
            <li>
              <a
                href="#architecture"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('architecture');
                }}
                className="hover:text-white underline-offset-4 hover:underline"
              >
                Network Architecture &amp; AI Data
              </a>
            </li>
            <li>
              <a
                href="#research"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('research');
                }}
                className="hover:text-white underline-offset-4 hover:underline"
              >
                Research, Security &amp; Honors
              </a>
            </li>
            <li>
              <a
                href="#people"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('people');
                }}
                className="hover:text-white underline-offset-4 hover:underline"
              >
                People, Contact &amp; Documents
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4 space-y-2.5">
          <h2 className="text-sm font-semibold text-white">Faculty Lead &amp; Verified Sources</h2>
          <div className="text-sm text-[#C7D3E3] space-y-1.5 leading-relaxed">
            <p className="text-white font-medium">Dr. Mohamed Hefeida</p>
            <p>Advanced Engineering Research Building (AERB), Room 255</p>
            <p>
              <a
                href="mailto:mohamed.hefeida@mail.wvu.edu"
                className="hover:text-white underline underline-offset-4"
              >
                mohamed.hefeida@mail.wvu.edu
              </a>{' '}
              <span aria-hidden="true">·</span>{' '}
              <a href="tel:+13042934326" className="hover:text-white underline underline-offset-4">
                304-293-4326
              </a>
            </p>
          </div>
          <div className="pt-2 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#C7D3E3]">
            <a
              href="https://directory.statler.wvu.edu/faculty-staff-directory/mohamed-hefeida"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white underline underline-offset-4"
            >
              Statler Faculty Directory
            </a>
            <a
              href="https://github.com/gribelUS/PRT_UI"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white underline underline-offset-4"
            >
              PRT UI GitHub
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-[#0F3C70]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#B6C5D9]">
          <p>
            West Virginia University · Statler College of Engineering and Mineral Resources · LCSEE
          </p>
          <p>Compiled from verified WVU lab briefings, reports, and public university archives.</p>
        </div>
      </div>
    </footer>
  );
}
