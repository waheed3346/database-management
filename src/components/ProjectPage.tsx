import React from 'react';
import { PROJECT_GATES, RUBRIC_ROWS } from '../data/courseData';

interface ProjectPageProps {
  completedGates: number[];
  onToggleGate: (id: number, done: boolean) => void;
}

export const ProjectPage: React.FC<ProjectPageProps> = ({
  completedGates,
  onToggleGate,
}) => {
  return (
    <section className="space-y-6">
      <div>
        <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#087e72]">
          Semester project
        </p>
        <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#163247]">
          Intelligent inventory and replenishment
        </h1>
        <p className="mt-1.5 text-sm text-[#567080] max-w-[75ch]">
          A recommended PostgreSQL project context. Another enterprise domain
          with comparable complexity may be approved by the instructor.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        <article className="bg-white border border-[#d6e2e6] rounded-2xl p-5">
          <h2 className="text-base font-bold text-[#163247]">
            Core business questions
          </h2>
          <p className="mt-2 text-sm text-[#567080] leading-relaxed">
            What stock is available, below reorder level, near expiry or
            overstocked? Which suppliers perform well? Can concurrent sales be
            protected and operations audited?
          </p>
        </article>

        <article className="bg-white border border-[#d6e2e6] rounded-2xl p-5">
          <h2 className="text-base font-bold text-[#163247]">
            The central invariant
          </h2>
          <p className="mt-2 text-sm text-[#567080] leading-relaxed">
            Every material stock change must have an authorized, auditable
            movement. The current balance must reconcile with valid signed
            movements.
          </p>
        </article>

        <article className="bg-white border border-[#d6e2e6] rounded-2xl p-5">
          <h2 className="text-base font-bold text-[#163247]">Minimum scope</h2>
          <p className="mt-2 text-sm text-[#567080] leading-relaxed">
            Master data, purchase orders and receipts, sales and returns,
            movement ledger and balances, reports, controls, security, testing
            and recovery.
          </p>
        </article>
      </div>

      <div className="bg-white border border-[#d6e2e6] rounded-2xl p-6 space-y-3">
        <div>
          <h2 className="text-lg font-bold text-[#163247]">
            Eight evidence gates
          </h2>
          <p className="mt-1 text-sm text-[#567080]">
            Use these checkboxes as a personal planning aid; they do not submit
            work or award marks.
          </p>
        </div>

        <div className="divide-y divide-[#edf2f1]">
          {PROJECT_GATES.map((gate, idx) => {
            const checked = completedGates.includes(idx);
            return (
              <label
                key={idx}
                className="flex items-start gap-3 py-3 text-sm text-[#163247] cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={(e) => onToggleGate(idx, e.target.checked)}
                  className="mt-1 w-4 h-4 accent-[#087e72] shrink-0"
                />
                <span>
                  <strong className="font-mono tabular-nums">
                    Gate {idx + 1}.
                  </strong>{' '}
                  {gate}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="bg-white border border-[#d6e2e6] rounded-2xl p-6 space-y-4">
        <h2 className="text-lg font-bold text-[#163247]">
          Project evaluation rubric
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-[#f0f7f7] text-[#236078]">
                <th className="text-left px-3.5 py-2.5 font-bold border-b border-[#dce8e8]">
                  Criterion
                </th>
                <th className="text-left px-3.5 py-2.5 font-bold border-b border-[#dce8e8]">
                  Weight
                </th>
                <th className="text-left px-3.5 py-2.5 font-bold border-b border-[#dce8e8]">
                  What to show
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#dce8e8]">
              {RUBRIC_ROWS.map((row) => (
                <tr key={row.criterion}>
                  <td className="px-3.5 py-2.5 font-medium text-[#163247]">
                    {row.criterion}
                  </td>
                  <td className="px-3.5 py-2.5 font-mono font-semibold text-[#087e72] tabular-nums">
                    {row.weight}
                  </td>
                  <td className="px-3.5 py-2.5 text-[#567080]">
                    {row.whatToShow}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white border border-[#d6e2e6] rounded-2xl p-6">
        <h2 className="text-lg font-bold text-[#163247]">
          Final demonstration
        </h2>
        <p className="mt-2 text-sm text-[#567080] leading-relaxed max-w-[75ch]">
          Show receiving, sales with stock checks and row locking, another
          movement, management reports, balance reconciliation, rejected
          unauthorized access, restored backup, measured query comparison and an
          individual viva.
        </p>
      </div>
    </section>
  );
};
