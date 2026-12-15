import React, { useEffect, useState } from 'react';
import type { StudioKind } from '../data/courseData';
import {
  loadJournal,
  saveJournal,
  type StudioJournalData,
} from '../utils/storage';

interface ScenarioJournalProps {
  kind: StudioKind;
  studioTitle: string;
  onCaptureSnapshot: () => string;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
}

export const ScenarioJournal: React.FC<ScenarioJournalProps> = ({
  kind,
  studioTitle,
  onCaptureSnapshot,
  canvasRef,
}) => {
  const [journal, setJournal] = useState<StudioJournalData>(() =>
    loadJournal(kind)
  );
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    setJournal(loadJournal(kind));
    setStatusMessage('');
  }, [kind]);

  const handleCapture = (slot: 'a' | 'b') => {
    const snapshot = onCaptureSnapshot();
    const updated = { ...journal, [slot]: snapshot };
    setJournal(updated);
    const saved = saveJournal(kind, updated);
    setStatusMessage(
      saved
        ? `Scenario ${slot.toUpperCase()} saved.`
        : 'Scenario captured for this page; browser storage is unavailable.'
    );
  };

  const handleNotesChange = (notes: string) => {
    const updated = { ...journal, notes };
    setJournal(updated);
    const saved = saveJournal(kind, updated);
    setStatusMessage(
      saved
        ? 'Notes saved in this browser.'
        : 'Storage unavailable; notes remain on this page only.'
    );
  };

  const handleDownloadNotes = () => {
    const text = [
      studioTitle,
      'SCENARIO A',
      journal.a || 'Not captured.',
      'SCENARIO B',
      journal.b || 'Not captured.',
      'NOTES',
      journal.notes || '',
    ].join('\n\n');
    const url = URL.createObjectURL(
      new Blob([text], { type: 'text/plain;charset=utf-8' })
    );
    const a = document.createElement('a');
    a.href = url;
    a.download = 'database-experiment-notes.txt';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleSaveChart = () => {
    try {
      const canvas = canvasRef.current;
      if (!canvas) throw new Error('Canvas not mounted');
      const a = document.createElement('a');
      a.href = canvas.toDataURL('image/png');
      a.download = 'database-experiment.png';
      a.click();
      setStatusMessage('Chart downloaded.');
    } catch {
      setStatusMessage('Chart download is unavailable in this browser.');
    }
  };

  return (
    <div className="pt-6 border-t border-[#d6e2e6] space-y-4">
      <div>
        <h3 className="text-base font-bold text-[#163247]">Scenario journal</h3>
        <p className="mt-1 text-sm text-[#567080]">
          Capture two configurations and results, then record your prediction
          and explanation. Notes are stored locally when browser storage is
          available.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => handleCapture('a')}
          className="rounded-lg border border-[#b9ced3] bg-white px-3.5 py-2 text-xs font-bold text-[#214759] hover:bg-[#e8f6f3] hover:border-[#087e72] whitespace-nowrap shrink-0"
        >
          Capture A
        </button>
        <button
          type="button"
          onClick={() => handleCapture('b')}
          className="rounded-lg border border-[#b9ced3] bg-white px-3.5 py-2 text-xs font-bold text-[#214759] hover:bg-[#e8f6f3] hover:border-[#087e72] whitespace-nowrap shrink-0"
        >
          Capture B
        </button>
        <button
          type="button"
          onClick={handleDownloadNotes}
          className="rounded-lg border border-[#b9ced3] bg-white px-3.5 py-2 text-xs font-bold text-[#214759] hover:bg-[#e8f6f3] hover:border-[#087e72] whitespace-nowrap shrink-0"
        >
          Download notes
        </button>
        <button
          type="button"
          onClick={handleSaveChart}
          className="rounded-lg border border-[#b9ced3] bg-white px-3.5 py-2 text-xs font-bold text-[#214759] hover:bg-[#e8f6f3] hover:border-[#087e72] whitespace-nowrap shrink-0"
        >
          Save chart
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <p className="text-xs font-bold text-[#163247] mb-1.5">Scenario A</p>
          <pre
            id="sim-a"
            className="overflow-auto whitespace-pre-wrap break-words bg-[#102a3c] text-[#d9f6ef] p-3.5 rounded-xl font-mono text-xs leading-relaxed min-h-[84px]"
          >
            {journal.a || 'Not captured.'}
          </pre>
        </div>
        <div>
          <p className="text-xs font-bold text-[#163247] mb-1.5">Scenario B</p>
          <pre
            id="sim-b"
            className="overflow-auto whitespace-pre-wrap break-words bg-[#102a3c] text-[#d9f6ef] p-3.5 rounded-xl font-mono text-xs leading-relaxed min-h-[84px]"
          >
            {journal.b || 'Not captured.'}
          </pre>
        </div>
      </div>

      <div>
        <label
          htmlFor={`sim-notes-${kind}`}
          className="block text-sm font-bold text-[#163247] mb-1.5"
        >
          Prediction, observation and explanation
        </label>
        <textarea
          id={`sim-notes-${kind}`}
          rows={3}
          value={journal.notes}
          onChange={(e) => handleNotesChange(e.target.value)}
          placeholder="I predict … I observed … because …"
          className="w-full rounded-xl border border-[#b8ccd1] bg-white p-3 text-sm text-[#163247] placeholder:text-[#6f8996]"
        />
        <p
          role="status"
          className="mt-1.5 min-h-[20px] text-xs font-bold text-[#086e62]"
        >
          {statusMessage}
        </p>
      </div>
    </div>
  );
};
