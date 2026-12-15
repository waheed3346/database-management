import React from 'react';
import { LABORATORIES } from '../data/courseData';

interface LabsPageProps {
  completedLabs: number[];
  onToggleLab: (id: number, done: boolean) => void;
}

export const LabsPage: React.FC<LabsPageProps> = ({
  completedLabs,
  onToggleLab,
}) => {
  return (
    <section className="space-y-5">
      <div>
        <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#087e72]">
          Hands-on PostgreSQL
        </p>
        <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#163247]">
          15 progressive laboratory experiences
        </h1>
        <p className="mt-1.5 text-sm text-[#567080] max-w-[75ch]">
          Use a development database, preserve executable scripts and retain
          evidence of successful and failed tests. SQL snippets are starting
          points and may require your own schema or privileges.
        </p>
      </div>

      <div className="rounded-xl bg-[#fff9eb] border border-[#edd49d] px-4 py-3 text-sm text-[#6a542e]">
        The handbook’s weekly lecture plan sometimes associates different lab
        numbers with topics from those in its detailed lab list. The list below
        follows Part III; the instructor can adjust the sequence.
      </div>

      <div className="grid gap-3">
        {LABORATORIES.map((lab) => {
          const done = completedLabs.includes(lab.id);
          return (
            <details
              key={lab.id}
              className="group bg-white border border-[#d6e2e6] rounded-2xl overflow-hidden"
            >
              <summary className="px-5 py-4 font-bold text-[#17475b] flex items-center justify-between gap-3 group-open:border-b group-open:border-[#d6e2e6] group-open:bg-[#f4faf8] hover:bg-[#f7fbfb]">
                <span className="flex items-center gap-3">
                  <span className="font-mono text-xs font-semibold text-[#087e72] tabular-nums">
                    Lab {String(lab.id + 1).padStart(2, '0')}
                  </span>
                  <span>{lab.title}</span>
                </span>
                {done && (
                  <span className="text-xs font-bold text-[#087e72] whitespace-nowrap">
                    ✓ Complete
                  </span>
                )}
              </summary>

              <div className="p-5 space-y-4">
                <div>
                  <h2 className="text-sm font-bold text-[#163247]">Core task</h2>
                  <p className="mt-1 text-sm text-[#567080] leading-relaxed">
                    {lab.coreTask}
                  </p>
                </div>

                <div>
                  <h2 className="text-sm font-bold text-[#163247]">
                    Required evidence
                  </h2>
                  <p className="mt-1 text-sm text-[#567080] leading-relaxed">
                    {lab.requiredEvidence}
                  </p>
                </div>

                <div>
                  <h2 className="text-sm font-bold text-[#163247]">
                    Starting example
                  </h2>
                  <p className="mt-0.5 mb-2 text-xs text-[#567080]">
                    Adapt to your schema; execute and validate in PostgreSQL.
                  </p>
                  <pre className="overflow-x-auto whitespace-pre-wrap break-words bg-[#102a3c] text-[#d9f6ef] p-4 rounded-xl font-mono text-[13px] leading-relaxed">
                    {lab.exampleSql}
                  </pre>
                </div>

                <div className="pt-2 border-t border-[#e4edf0]">
                  <label className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#163247] cursor-pointer min-h-[44px]">
                    <input
                      type="checkbox"
                      checked={done}
                      onChange={(e) => onToggleLab(lab.id, e.target.checked)}
                      className="w-4 h-4 accent-[#087e72] rounded"
                    />
                    <span>Mark lab complete in this browser</span>
                  </label>
                </div>
              </div>
            </details>
          );
        })}
      </div>
    </section>
  );
};
