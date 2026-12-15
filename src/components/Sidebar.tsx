import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, type PageId } from '../data/courseData';

interface SidebarProps {
  activePage: PageId;
  onSelectPage: (page: PageId) => void;
  completedCount: number;
  storageAvailable: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activePage,
  onSelectPage,
  completedCount,
  storageAvailable,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const progressPct = Math.round((100 * completedCount) / 45);

  const handleNavClick = (id: PageId) => {
    onSelectPage(id);
    setMenuOpen(false);
  };

  return (
    <aside className="bg-[#102941] text-[#e6f5f4] lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto px-4 py-5 flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#8bddca]">
              CASPAM · BZU
            </p>
            <div className="mt-1 text-xl font-extrabold tracking-tight leading-tight text-white">
              COMP 351
              <br />
              Database Studio
            </div>
            <p className="mt-2 text-xs text-[#b4d0d9] leading-relaxed">
              Database Management Systems
              <br />
              Prof. Dr. Imran Javaid
            </p>
          </div>

          <button
            type="button"
            id="menu"
            aria-expanded={menuOpen}
            aria-controls="course-nav"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center gap-2 rounded-lg border border-[#346b70] bg-[#173955] px-3 py-2 text-xs font-bold text-[#e6f5f4] hover:bg-[#1e4866] whitespace-nowrap shrink-0 min-h-[44px]"
          >
            {menuOpen ? <X className="w-4 h-4" aria-hidden="true" /> : <Menu className="w-4 h-4" aria-hidden="true" />}
            <span>Navigation</span>
          </button>
        </div>

        <nav
          id="course-nav"
          aria-label="Course navigation"
          className={`${
            menuOpen ? 'grid grid-cols-1 sm:grid-cols-2' : 'hidden'
          } lg:flex lg:flex-col gap-1.5 my-5`}
        >
          {NAV_ITEMS.map((item) => {
            const isCurrent = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                data-page={item.id}
                aria-current={isCurrent ? 'page' : undefined}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left rounded-lg px-3 py-2.5 text-[13px] font-semibold transition-colors duration-150 flex items-center gap-2.5 border whitespace-nowrap ${
                  isCurrent
                    ? 'text-[#b9f2e2] bg-[#1b4752] border-[#346b70]'
                    : 'text-[#c7dfe4] bg-transparent border-transparent hover:bg-[#1c3e59] hover:text-white'
                }`}
              >
                <span className="font-mono text-xs text-[#8bddca] tabular-nums shrink-0">
                  {item.number}
                </span>
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="pt-3 border-t border-[#224661]">
        <div
          className="h-1.5 rounded-full bg-[#315365] overflow-hidden"
          role="progressbar"
          aria-valuenow={completedCount}
          aria-valuemin={0}
          aria-valuemax={45}
          aria-label="Completed lectures and laboratories"
        >
          <div
            className="h-full bg-[#5bd1b3] transition-transform duration-300 origin-left"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-[#b4d0d9] tabular-nums">
          {completedCount} / 45 lectures and labs marked complete ·{' '}
          {storageAvailable ? 'stored in this browser' : 'browser storage unavailable'}
        </p>
      </div>
    </aside>
  );
};
