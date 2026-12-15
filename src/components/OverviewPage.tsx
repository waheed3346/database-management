import React from 'react';
import { CLOS, type PageId } from '../data/courseData';

interface OverviewPageProps {
  onNavigate: (page: PageId) => void;
}

export const OverviewPage: React.FC<OverviewPageProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-8">
      <section className="rounded-[22px] bg-[radial-gradient(circle_at_86%_20%,#2a7b83_0,transparent_38%),linear-gradient(115deg,#102b43,#135568)] text-white p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-[1.35fr_0.65fr] gap-6 items-center">
        <div>
          <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#8ee0ce]">
            COMP 351 · Interactive Course
          </p>
          <h1 className="mt-3 mb-4 text-3xl sm:text-5xl lg:text-[56px] font-extrabold leading-[1.06] tracking-[-0.04em] text-balance max-w-2xl">
            From data to dependable decisions.
          </h1>
          <p className="max-w-[66ch] text-[#d5eaf0] text-base leading-relaxed">
            Design, query, secure and improve databases through PostgreSQL,
            mathematics, visual experiments and an industry-focused project.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('lectures')}
              className="rounded-lg bg-[#087e72] border border-[#087e72] text-white px-5 py-2.5 text-sm font-bold hover:bg-[#076c62] transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              Explore the course →
            </button>
            <button
              type="button"
              onClick={() => onNavigate('studios')}
              className="rounded-lg bg-white text-[#173955] border border-[#d6e2e6] px-5 py-2.5 text-sm font-bold hover:bg-[#e8f6f3] transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              Open interactive studios
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm max-w-xl w-full">
          <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#8ee0ce]">
            Learn by doing
          </p>
          <p className="mt-2 text-sm text-[#e1f1f5] leading-relaxed">
            Follow the path from an operational problem to an auditable database
            application.
          </p>
          <div className="mt-5 grid grid-cols-3 gap-3 pt-4 border-t border-white/15">
            <div>
              <strong className="block text-2xl font-extrabold text-[#a9f0db] tabular-nums">
                30
              </strong>
              <span className="text-xs text-[#d0e8ea]">Lectures</span>
            </div>
            <div>
              <strong className="block text-2xl font-extrabold text-[#a9f0db] tabular-nums">
                15
              </strong>
              <span className="text-xs text-[#d0e8ea]">Laboratories</span>
            </div>
            <div>
              <strong className="block text-2xl font-extrabold text-[#a9f0db] tabular-nums">
                4
              </strong>
              <span className="text-xs text-[#d0e8ea]">Visual studios</span>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#087e72]">
            Course learning outcomes
          </p>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#163247]">
            Learn to design, build and explain
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {CLOS.map((clo) => (
            <article
              key={clo.code}
              className="bg-white border border-[#d6e2e6] rounded-2xl p-5 flex flex-col gap-2"
            >
              <span className="text-xs font-mono font-semibold text-[#087e72] tracking-wide">
                {clo.code}
              </span>
              <h3 className="text-base font-bold text-[#163247] leading-snug">
                {clo.title}
              </h3>
              <p className="text-sm text-[#567080] leading-relaxed">
                {clo.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white border border-[#d6e2e6] rounded-2xl p-6 sm:p-8">
        <h2 className="text-xl font-extrabold tracking-tight text-[#163247]">
          A complete learning cycle
        </h2>
        <p className="mt-2 text-[15px] text-[#163247] font-medium">
          Motivate the problem → formalize the concept → demonstrate → apply in
          the lab → verify results → explain the evidence.
        </p>
        <p className="mt-2 text-sm text-[#567080] max-w-[75ch]">
          The visual studios are conceptual browser simulations. Practical SQL,
          locking, indexing, backups and execution plans must be tested in an
          actual PostgreSQL environment.
        </p>
      </section>
    </div>
  );
};
