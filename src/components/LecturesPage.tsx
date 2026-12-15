import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import {
  LECTURES,
  mapLectureCategoryToStudio,
  type StudioKind,
} from '../data/courseData';

interface LecturesPageProps {
  completedLectures: number[];
  onToggleLecture: (id: number, done: boolean) => void;
  onOpenStudio: (studio: StudioKind) => void;
}

export const LecturesPage: React.FC<LecturesPageProps> = ({
  completedLectures,
  onToggleLecture,
  onOpenStudio,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState(0);

  const filteredLectures = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return LECTURES;
    return LECTURES.filter((lec) => {
      const hay = `${lec.id + 1} ${lec.title} ${lec.what} ${lec.why} ${lec.how} ${lec.whereWhen} ${lec.investigation} ${lec.category}`.toLowerCase();
      return hay.includes(q);
    });
  }, [searchQuery]);

  const activeLecture = LECTURES[selectedId] ?? LECTURES[0];
  const isCompleted = completedLectures.includes(activeLecture.id);

  return (
    <section className="space-y-5">
      <div>
        <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#087e72]">
          Complete course plan
        </p>
        <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#163247]">
          30 lectures · from foundations to synthesis
        </h1>
        <p className="mt-1.5 text-sm text-[#567080]">
          Select a lecture for its purpose, method, application and a student
          task. The sequence follows the course handbook.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(260px,0.9fr)_minmax(0,1.6fr)] gap-4 items-start">
        <div className="bg-white border border-[#d6e2e6] rounded-2xl p-4 space-y-3">
          <div>
            <label
              htmlFor="lecture-search"
              className="block text-sm font-bold text-[#163247] mb-1.5"
            >
              Find a lecture
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#567080] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="lecture-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search e.g. SQL, recovery, indexes"
                className="w-full rounded-lg border border-[#b8ccd1] bg-white pl-9 pr-3 py-2 text-sm text-[#163247] placeholder:text-[#6f8996]"
              />
            </div>
          </div>

          <div
            className="grid gap-1.5 max-h-[360px] lg:max-h-[680px] overflow-y-auto pr-1"
            role="list"
            aria-label="Lecture catalog"
          >
            {filteredLectures.length === 0 ? (
              <p className="text-sm text-[#567080] py-4 text-center">
                No lectures match that search.
              </p>
            ) : (
              filteredLectures.map((lec) => {
                const selected = lec.id === activeLecture.id;
                const done = completedLectures.includes(lec.id);
                return (
                  <button
                    key={lec.id}
                    type="button"
                    aria-current={selected ? 'true' : undefined}
                    onClick={() => setSelectedId(lec.id)}
                    className={`w-full text-left rounded-xl border px-3 py-2.5 text-[13px] font-semibold transition-colors flex items-start gap-2.5 ${
                      selected
                        ? 'bg-[#e4f4f0] border-[#6db4a8] text-[#103d46]'
                        : 'bg-white border-[#d6e2e6] text-[#214759] hover:bg-[#e8f6f3] hover:border-[#087e72]'
                    }`}
                  >
                    <span className="font-mono font-bold text-[#087e72] tabular-nums shrink-0">
                      {String(lec.id + 1).padStart(2, '0')}
                    </span>
                    <span className="flex-1 leading-snug">{lec.title}</span>
                    {done && (
                      <span
                        className="text-xs font-bold text-[#087e72] shrink-0"
                        aria-label="Completed"
                      >
                        ✓
                      </span>
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>

        <article className="bg-white border border-[#d6e2e6] rounded-2xl p-6 sm:p-7 space-y-5">
          <div>
            <p className="text-xs font-mono font-semibold text-[#087e72] tracking-wide tabular-nums">
              Lecture {String(activeLecture.id + 1).padStart(2, '0')} · Week{' '}
              {Math.floor(activeLecture.id / 2) + 1}
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#163247] text-balance">
              {activeLecture.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-[#f3f8f8] border border-[#dce8ea] rounded-xl p-3.5">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#087e72] mb-1">
                What
              </span>
              <p className="text-sm text-[#163247] leading-relaxed">
                {activeLecture.what}
              </p>
            </div>
            <div className="bg-[#f3f8f8] border border-[#dce8ea] rounded-xl p-3.5">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#087e72] mb-1">
                Why
              </span>
              <p className="text-sm text-[#163247] leading-relaxed">
                {activeLecture.why}
              </p>
            </div>
            <div className="bg-[#f3f8f8] border border-[#dce8ea] rounded-xl p-3.5">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#087e72] mb-1">
                How
              </span>
              <p className="text-sm text-[#163247] leading-relaxed">
                {activeLecture.how}
              </p>
            </div>
            <div className="bg-[#f3f8f8] border border-[#dce8ea] rounded-xl p-3.5">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#087e72] mb-1">
                Where and when
              </span>
              <p className="text-sm text-[#163247] leading-relaxed">
                {activeLecture.whereWhen}
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-[#fff9ec] border border-[#edd49d] p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#916211] mb-1">
              Student investigation
            </p>
            <p className="text-sm text-[#3d2e14] leading-relaxed">
              {activeLecture.investigation}
            </p>
          </div>

          <details className="rounded-xl border border-[#d6e2e6] bg-[#f9fcfc] px-4 py-3">
            <summary className="text-sm font-bold text-[#17475b]">
              Self-check: why does this topic matter and how is it applied?
            </summary>
            <div className="mt-3 pt-3 border-t border-[#e1ecee] space-y-2 text-sm text-[#163247]">
              <p>
                <strong>Why:</strong> {activeLecture.why}
              </p>
              <p>
                <strong>How:</strong> {activeLecture.how}
              </p>
            </div>
          </details>

          <div className="pt-2 border-t border-[#e4edf0] flex flex-wrap items-center justify-between gap-4">
            <label className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#163247] cursor-pointer min-h-[44px]">
              <input
                type="checkbox"
                checked={isCompleted}
                onChange={(e) =>
                  onToggleLecture(activeLecture.id, e.target.checked)
                }
                className="w-4 h-4 accent-[#087e72] rounded"
              />
              <span>Mark lecture complete</span>
            </label>

            <button
              type="button"
              onClick={() =>
                onOpenStudio(mapLectureCategoryToStudio(activeLecture.category))
              }
              className="rounded-lg border border-[#b9ced3] bg-white px-4 py-2 text-sm font-bold text-[#214759] hover:bg-[#e8f6f3] hover:border-[#087e72] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              Explore interactive studios
            </button>
          </div>
        </article>
      </div>
    </section>
  );
};
