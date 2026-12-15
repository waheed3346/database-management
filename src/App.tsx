import React, { useState } from 'react';
import type { PageId, StudioKind } from './data/courseData';
import { loadProgress, saveProgress, type SavedProgress } from './utils/storage';
import { Sidebar } from './components/Sidebar';
import { OverviewPage } from './components/OverviewPage';
import { LecturesPage } from './components/LecturesPage';
import { LabsPage } from './components/LabsPage';
import { StudiosPage } from './components/StudiosPage';
import { ProjectPage } from './components/ProjectPage';
import { AssessmentPage } from './components/AssessmentPage';
import { ResourcesPage } from './components/ResourcesPage';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('overview');
  const [activeStudio, setActiveStudio] = useState<StudioKind>('join');
  const [progressState, setProgressState] = useState<{
    data: SavedProgress;
    storageAvailable: boolean;
  }>(() => loadProgress());

  const updateList = (
    key: keyof SavedProgress,
    index: number,
    checked: boolean
  ) => {
    setProgressState((prev) => {
      const nextSet = new Set(prev.data[key]);
      if (checked) nextSet.add(index);
      else nextSet.delete(index);
      const nextData: SavedProgress = {
        ...prev.data,
        [key]: [...nextSet],
      };
      const storageAvailable = saveProgress(nextData);
      return { data: nextData, storageAvailable };
    });
  };

  const handleSelectPage = (page: PageId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenStudio = (studio: StudioKind) => {
    setActiveStudio(studio);
    handleSelectPage('studios');
  };

  const completedCount =
    progressState.data.lectures.length + progressState.data.labs.length;

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-[256px_minmax(0,1fr)] bg-[#f2f6f8] text-[#163247]">
      <Sidebar
        activePage={activePage}
        onSelectPage={handleSelectPage}
        completedCount={completedCount}
        storageAvailable={progressState.storageAvailable}
      />

      <main className="min-w-0 w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10 py-6 pb-16">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-[#d6e2e6] text-xs text-[#567080]">
          <span className="font-semibold tracking-wide uppercase">
            Student Learning Environment · 2 + 1 Credit Hours
          </span>
          <span>Interactive browser edition</span>
        </div>

        {activePage === 'overview' && (
          <OverviewPage onNavigate={handleSelectPage} />
        )}
        {activePage === 'lectures' && (
          <LecturesPage
            completedLectures={progressState.data.lectures}
            onToggleLecture={(id, done) => updateList('lectures', id, done)}
            onOpenStudio={handleOpenStudio}
          />
        )}
        {activePage === 'labs' && (
          <LabsPage
            completedLabs={progressState.data.labs}
            onToggleLab={(id, done) => updateList('labs', id, done)}
          />
        )}
        {activePage === 'studios' && (
          <StudiosPage
            activeStudio={activeStudio}
            onSelectStudio={setActiveStudio}
          />
        )}
        {activePage === 'project' && (
          <ProjectPage
            completedGates={progressState.data.gates}
            onToggleGate={(id, done) => updateList('gates', id, done)}
          />
        )}
        {activePage === 'assessment' && <AssessmentPage />}
        {activePage === 'resources' && <ResourcesPage />}

        <footer className="mt-10 pt-5 border-t border-[#d6e2e6] text-xs text-[#567080] leading-relaxed">
          COMP 351 · Database Management Systems · Course structure based on the
          supplied student handbook. Simulations run locally with synthetic
          examples. No server, account, external library or API key is required.
        </footer>
      </main>
    </div>
  );
}
