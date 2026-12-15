import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { StudioKind } from '../data/courseData';
import {
  CLOSURE_UNIVERSE,
  buildTransactionEvents,
  computeIndexCosts,
  computeJoinRows,
  createInitialClosureState,
  isSuperkey,
  stepClosure,
  type JoinType,
  type TxSchedulingMode,
} from '../utils/simulations';
import { StudioCanvas, type StudioCanvasData } from './StudioCanvas';
import { ScenarioJournal } from './ScenarioJournal';

interface StudiosPageProps {
  activeStudio: StudioKind;
  onSelectStudio: (kind: StudioKind) => void;
}

const STUDIO_META: Record<
  StudioKind,
  { tabLabel: string; title: string; subtitle: string }
> = {
  join: {
    tabLabel: '1. Join explorer',
    title: 'Join explorer',
    subtitle:
      'Compare the exact rows produced by an inner or left join. The quantity filter is placed in the ON condition.',
  },
  closure: {
    tabLabel: '2. Attribute closure',
    title: 'Attribute closure',
    subtitle:
      'Apply functional dependencies to an initial set of attributes until no new attribute can be inferred.',
  },
  transaction: {
    tabLabel: '3. Concurrent transactions',
    title: 'Concurrent transactions',
    subtitle:
      'Step through a controlled interleaving of two sales and compare stale writes with a row-locking sequence.',
  },
  index: {
    tabLabel: '4. Index cost explorer',
    title: 'Index cost explorer',
    subtitle:
      'Compare a simple hypothetical cost model for scanning and indexed lookup. It does not predict a real PostgreSQL plan.',
  },
};

export const StudiosPage: React.FC<StudiosPageProps> = ({
  activeStudio,
  onSelectStudio,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [threeD, setThreeD] = useState(false);
  const [azimuth, setAzimuth] = useState(0.7);
  const [tilt, setTilt] = useState(0.48);
  const [isAnimating, setIsAnimating] = useState(false);

  // Join explorer state
  const [joinType, setJoinType] = useState<JoinType>('INNER');
  const [joinMinQty, setJoinMinQty] = useState(10);

  // Closure explorer state
  const [selectedAttrs, setSelectedAttrs] = useState<string[]>(['P', 'W']);
  const [closureState, setClosureState] = useState(() =>
    createInitialClosureState(['P', 'W'])
  );

  // Transaction explorer state
  const [txMode, setTxMode] = useState<TxSchedulingMode>('unsafe');
  const [openingStock, setOpeningStock] = useState(20);
  const [saleA, setSaleA] = useState(14);
  const [saleB, setSaleB] = useState(11);
  const [txCursor, setTxCursor] = useState(0);

  // Index cost explorer state
  const [idxRowsThousands, setIdxRowsThousands] = useState(100);
  const [idxSelectivity, setIdxSelectivity] = useState(10);
  const [idxFetchMult, setIdxFetchMult] = useState(4);

  // Stop animations when switching studios
  useEffect(() => {
    setIsAnimating(false);
  }, [activeStudio]);

  const txEvents = useMemo(
    () => buildTransactionEvents(txMode, openingStock, saleA, saleB),
    [txMode, openingStock, saleA, saleB]
  );

  // Reset tx cursor if parameters change
  useEffect(() => {
    setTxCursor(0);
    setIsAnimating(false);
  }, [txMode, openingStock, saleA, saleB]);

  // Animation loop
  useEffect(() => {
    if (!isAnimating) return;

    const intervalMs =
      activeStudio === 'join'
        ? 250
        : activeStudio === 'closure'
          ? 650
          : activeStudio === 'transaction'
            ? 700
            : 100;

    const timer = window.setInterval(() => {
      if (activeStudio === 'join') {
        setJoinMinQty((prev) => (prev >= 30 ? 0 : prev + 1));
      } else if (activeStudio === 'closure') {
        setClosureState((prev) => {
          const next = stepClosure(prev);
          if (next.finished) {
            setIsAnimating(false);
          }
          return next;
        });
      } else if (activeStudio === 'transaction') {
        setTxCursor((prev) => {
          if (prev >= txEvents.length - 1) {
            setIsAnimating(false);
            return prev;
          }
          const next = prev + 1;
          if (next >= txEvents.length - 1) {
            setIsAnimating(false);
          }
          return next;
        });
      } else if (activeStudio === 'index') {
        setIdxSelectivity((prev) => (prev >= 100 ? 0 : prev + 1));
      }
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [isAnimating, activeStudio, txEvents.length]);

  const joinRows = useMemo(
    () => computeJoinRows(joinType, joinMinQty),
    [joinType, joinMinQty]
  );

  const indexCost = useMemo(
    () =>
      computeIndexCosts(idxRowsThousands * 1000, idxSelectivity, idxFetchMult),
    [idxRowsThousands, idxSelectivity, idxFetchMult]
  );

  const closureSuperkey = isSuperkey(closureState.known);

  const canvasData: StudioCanvasData = useMemo(() => {
    switch (activeStudio) {
      case 'join':
        return { kind: 'join', rows: joinRows };
      case 'closure':
        return { kind: 'closure', known: closureState.known };
      case 'transaction':
        return { kind: 'transaction', events: txEvents, cursor: txCursor };
      case 'index':
        return {
          kind: 'index',
          rows: idxRowsThousands * 1000,
          selectivity: idxSelectivity,
          fetchMultiplier: idxFetchMult,
        };
    }
  }, [
    activeStudio,
    joinRows,
    closureState.known,
    txEvents,
    txCursor,
    idxRowsThousands,
    idxSelectivity,
    idxFetchMult,
  ]);

  // Compute stats and explanation
  let stats: [string, string | number][] = [];
  let resultText = '';

  if (activeStudio === 'join') {
    const matched = joinRows.filter((x) => x.qty !== null).length;
    const unmatched = joinRows.filter((x) => x.qty === null).length;
    stats = [
      ['Result rows', joinRows.length],
      ['Matched rows', matched],
      ['Unmatched rows', unmatched],
    ];
    resultText =
      'Teal bars represent North and amber bars represent South. The condition is in ON, so a LEFT JOIN retains every product even when no stock row satisfies the quantity filter. NULL means no matching row; it is not zero.';
  } else if (activeStudio === 'closure') {
    stats = [
      ['Current closure', `{${closureState.known.join(', ')}}`],
      ['FDs applied', closureState.trace.length],
      [
        'Superkey?',
        closureSuperkey ? 'Yes' : closureState.finished ? 'No' : 'Not yet',
      ],
      ['Process', closureState.finished ? 'Fixed point' : 'In progress'],
    ];
    resultText = `FDs: P → N,C; C → K; P,W → Q. P = product ID, N = product name, C = category ID, K = category name, W = warehouse, Q = quantity. Applied: ${
      closureState.trace.join(' then ') || 'none'
    }. This simplified relation assumes one quantity per product and warehouse; a batch-level schema needs an additional batch identifier. For this fixed schema and FD set, {P,W} is a candidate key.`;
  } else if (activeStudio === 'transaction') {
    const evt = txEvents[txCursor] ?? txEvents[0];
    const expected = openingStock - evt.sold;
    stats = [
      ['Stored stock', evt.s],
      ['Committed sales', evt.sold],
      ['Ledger balance', expected],
      ['Reconciles?', evt.s === expected ? 'Yes' : 'No'],
    ];
    resultText = `Event ${txCursor} / ${txEvents.length - 1}: ${evt.msg} Ledger balance = opening stock − committed sales.${
      expected < 0 ? ' The recorded sales exceed opening stock.' : ''
    }`;
  } else {
    stats = [
      ['Scan cost', Math.round(indexCost.scan).toLocaleString()],
      ['Index cost', Math.round(indexCost.index).toLocaleString()],
      ['Index / scan', indexCost.ratio.toFixed(2)],
      ['Lower model cost', indexCost.winner],
    ];
    resultText =
      'Teaching model: scan cost = N; index cost = log₂N + multiplier × N × selected fraction. Units are hypothetical. A real PostgreSQL choice depends on table and index structure, statistics, caching, I/O and workload. Indexes also add write and storage costs.';
  }

  const handleCaptureSnapshot = () => {
    const meta = STUDIO_META[activeStudio];
    let configLines: string[] = [];
    if (activeStudio === 'join') {
      configLines = [
        `Join type: ${joinType}`,
        `Minimum quantity in ON: ${joinMinQty}`,
      ];
    } else if (activeStudio === 'closure') {
      configLines = [`Start attributes: ${selectedAttrs.join(', ') || 'none'}`];
    } else if (activeStudio === 'transaction') {
      configLines = [
        `Scheduling mode: ${txMode}`,
        `Opening stock: ${openingStock}`,
        `Sale A quantity: ${saleA}`,
        `Sale B quantity: ${saleB}`,
      ];
    } else {
      configLines = [
        `Rows (thousands): ${idxRowsThousands}`,
        `Rows selected (%): ${idxSelectivity}`,
        `Indexed-fetch multiplier: ${idxFetchMult}`,
      ];
    }
    const statLines = stats.map(([k, v]) => `${k}: ${v}`);
    return [meta.title, ...configLines, ...statLines, resultText].join('\n');
  };

  const toggleAttr = (attr: string, checked: boolean) => {
    setIsAnimating(false);
    const next = checked
      ? CLOSURE_UNIVERSE.filter((a) => selectedAttrs.includes(a) || a === attr)
      : selectedAttrs.filter((a) => a !== attr);
    setSelectedAttrs(next);
    setClosureState(createInitialClosureState(next));
  };

  const meta = STUDIO_META[activeStudio];

  return (
    <section className="space-y-5">
      <div>
        <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#087e72]">
          Experiment · predict · explain
        </p>
        <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#163247]">
          Interactive database studios
        </h1>
        <p className="mt-1.5 text-sm text-[#567080] max-w-[75ch]">
          Change inputs, observe the outcome and explain the mechanism. Open the
          3D view, then drag or use arrow keys to rotate. These models are
          educational and do not connect to a database.
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Database studios"
        className="flex flex-wrap gap-2"
      >
        {(Object.keys(STUDIO_META) as StudioKind[]).map((kind) => {
          const active = activeStudio === kind;
          return (
            <button
              key={kind}
              type="button"
              role="tab"
              aria-selected={active}
              aria-pressed={active}
              onClick={() => onSelectStudio(kind)}
              className={`rounded-lg border px-3.5 py-2 text-[13px] font-bold transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                active
                  ? 'bg-[#d5f1ea] border-[#108274] text-[#075c54]'
                  : 'bg-white border-[#b9ced3] text-[#214759] hover:bg-[#e8f6f3] hover:border-[#087e72]'
              }`}
            >
              {STUDIO_META[kind].tabLabel}
            </button>
          );
        })}
      </div>

      <div className="bg-white border border-[#d6e2e6] rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[#163247]">{meta.title}</h2>
            <p className="mt-1 text-sm text-[#567080] max-w-[68ch]">
              {meta.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              aria-pressed={!threeD}
              onClick={() => setThreeD(false)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 min-h-[38px] ${
                !threeD
                  ? 'bg-[#d5f1ea] border-[#108274] text-[#075c54]'
                  : 'bg-white border-[#b9ced3] text-[#214759] hover:bg-[#e8f6f3]'
              }`}
            >
              2D
            </button>
            <button
              type="button"
              aria-pressed={threeD}
              onClick={() => setThreeD(true)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 min-h-[38px] ${
                threeD
                  ? 'bg-[#d5f1ea] border-[#108274] text-[#075c54]'
                  : 'bg-white border-[#b9ced3] text-[#214759] hover:bg-[#e8f6f3]'
              }`}
            >
              3D
            </button>
            <button
              type="button"
              onClick={() => {
                setAzimuth((a) => a + 0.4);
                setThreeD(true);
              }}
              className="rounded-lg border border-[#b9ced3] bg-white px-3 py-1.5 text-xs font-bold text-[#214759] hover:bg-[#e8f6f3] hover:border-[#087e72] whitespace-nowrap shrink-0 min-h-[38px]"
            >
              Rotate
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_275px] gap-5 items-start">
          <div className="space-y-4 min-w-0">
            <StudioCanvas
              kind={activeStudio}
              threeD={threeD}
              azimuth={azimuth}
              tilt={tilt}
              data={canvasData}
              onRotate={(nextAz, nextTilt) => {
                setAzimuth(nextAz);
                setTilt(nextTilt);
              }}
              canvasRef={canvasRef}
            />

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
              {stats.map(([label, value]) => (
                <div
                  key={label}
                  className="bg-[#eff8f5] border border-[#d6ebe5] rounded-xl p-3"
                >
                  <span className="block text-xs text-[#557079]">{label}</span>
                  <strong className="mt-0.5 block text-lg font-extrabold text-[#09695e] tabular-nums leading-tight break-words">
                    {value}
                  </strong>
                </div>
              ))}
            </div>

            <div
              role="status"
              className="rounded-xl bg-[#eef6f8] border border-[#d5e5ea] p-3.5 text-sm text-[#163247] leading-relaxed"
            >
              {resultText}
            </div>

            {activeStudio === 'join' && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-base font-bold text-[#163247] mb-2">
                    Computed result
                  </h3>
                  <div className="overflow-x-auto max-h-[320px] rounded-xl border border-[#dce8e8]">
                    <table className="w-full border-collapse text-sm">
                      <thead>
                        <tr className="bg-[#f0f7f7] text-[#236078]">
                          <th className="text-left px-3 py-2 font-bold border-b border-[#dce8e8]">
                            Product
                          </th>
                          <th className="text-left px-3 py-2 font-bold border-b border-[#dce8e8]">
                            Warehouse
                          </th>
                          <th className="text-left px-3 py-2 font-bold border-b border-[#dce8e8]">
                            Quantity
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#dce8e8]">
                        {joinRows.map((row, idx) => (
                          <tr key={`${row.name}-${row.warehouse ?? 'null'}-${idx}`}>
                            <td className="px-3 py-2 text-[#163247]">
                              {row.name}
                            </td>
                            <td className="px-3 py-2 text-[#163247]">
                              {row.warehouse ?? 'NULL'}
                            </td>
                            <td className="px-3 py-2 font-mono tabular-nums text-[#163247]">
                              {row.qty ?? 'NULL'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div>
                  <h3 className="text-base font-bold text-[#163247] mb-2">
                    Equivalent SQL
                  </h3>
                  <pre className="overflow-x-auto whitespace-pre-wrap bg-[#102a3c] text-[#d9f6ef] p-4 rounded-xl font-mono text-[13px] leading-relaxed">
                    {`SELECT p.name, s.warehouse, s.quantity\nFROM products AS p\n${joinType} JOIN stock AS s\n  ON s.product_id = p.product_id\n AND s.quantity >= ${joinMinQty}\nORDER BY p.name, s.warehouse;`}
                  </pre>
                  <p className="mt-2 text-xs text-[#567080]">
                    The sample output is computed in the browser from the
                    displayed teaching dataset; run SQL in PostgreSQL to study
                    a real database.
                  </p>
                </div>
              </div>
            )}

            {activeStudio === 'transaction' && (
              <div>
                <h3 className="text-base font-bold text-[#163247] mb-2">
                  PostgreSQL pattern to investigate
                </h3>
                <pre className="overflow-x-auto whitespace-pre-wrap bg-[#102a3c] text-[#d9f6ef] p-4 rounded-xl font-mono text-[13px] leading-relaxed">
                  {`BEGIN;\nSELECT quantity FROM stock\nWHERE stock_id = 1 FOR UPDATE;\n-- Validate against the locked current quantity.\n-- Update balance and record the signed movement atomically.\nCOMMIT;`}
                </pre>
                <p className="mt-2 text-xs text-[#567080]">
                  This is a simplified teaching schedule, not a PostgreSQL
                  execution. Test locking, isolation, rollback and the actual
                  schema in two database sessions.
                </p>
              </div>
            )}

            {activeStudio === 'index' && (
              <div>
                <h3 className="text-base font-bold text-[#163247] mb-2">
                  Measure in PostgreSQL
                </h3>
                <pre className="overflow-x-auto whitespace-pre-wrap bg-[#102a3c] text-[#d9f6ef] p-4 rounded-xl font-mono text-[13px] leading-relaxed">
                  {`EXPLAIN (ANALYZE, BUFFERS)\nSELECT * FROM product\nWHERE category_id = 1;`}
                </pre>
                <p className="mt-2 text-xs text-[#567080]">
                  Compare actual plans, estimated and actual rows, timing and
                  buffers before and after a justified change. Results may
                  differ from this model.
                </p>
              </div>
            )}
          </div>

          <aside
            aria-label="Simulation controls"
            className="bg-[#eff7f7] border border-[#dbeae9] rounded-xl p-4 space-y-4"
          >
            {activeStudio === 'join' && (
              <>
                <div>
                  <label
                    htmlFor="join-type"
                    className="block text-xs font-bold text-[#163247] mb-1.5"
                  >
                    Join type
                  </label>
                  <select
                    id="join-type"
                    value={joinType}
                    onChange={(e) => setJoinType(e.target.value as JoinType)}
                    className="w-full rounded-lg border border-[#b7ccd0] bg-white px-2.5 py-2 text-sm text-[#163247]"
                  >
                    <option value="INNER">INNER JOIN</option>
                    <option value="LEFT">LEFT JOIN</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="join-min"
                    className="flex items-center justify-between text-xs font-bold text-[#163247] mb-1.5"
                  >
                    <span>Minimum quantity in ON</span>
                    <output className="font-mono text-[#087e72] tabular-nums">
                      {joinMinQty}
                    </output>
                  </label>
                  <input
                    id="join-min"
                    type="range"
                    min={0}
                    max={30}
                    step={1}
                    value={joinMinQty}
                    onChange={(e) => setJoinMinQty(Number(e.target.value))}
                    className="w-full accent-[#087e72]"
                  />
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setIsAnimating((v) => !v)}
                    className="rounded-lg border border-[#b9ced3] bg-white px-3 py-2 text-xs font-bold text-[#214759] hover:bg-[#e8f6f3] hover:border-[#087e72] whitespace-nowrap shrink-0"
                  >
                    {isAnimating ? 'Pause' : 'Sweep quantity'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsAnimating(false);
                      setJoinType('INNER');
                      setJoinMinQty(10);
                    }}
                    className="rounded-lg border border-[#b9ced3] bg-white px-3 py-2 text-xs font-bold text-[#214759] hover:bg-[#e8f6f3] hover:border-[#087e72] whitespace-nowrap shrink-0"
                  >
                    Reset
                  </button>
                </div>
              </>
            )}

            {activeStudio === 'closure' && (
              <>
                <fieldset className="space-y-2">
                  <legend className="text-xs font-bold text-[#163247] mb-1">
                    Start with attributes
                  </legend>
                  {[
                    { code: 'P', label: 'P · Product ID' },
                    { code: 'W', label: 'W · Warehouse' },
                    { code: 'C', label: 'C · Category ID' },
                    { code: 'N', label: 'N · Product name' },
                  ].map((item) => (
                    <label
                      key={item.code}
                      className="flex items-center gap-2 text-xs font-semibold text-[#163247] cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedAttrs.includes(item.code)}
                        onChange={(e) => toggleAttr(item.code, e.target.checked)}
                        className="accent-[#087e72]"
                      />
                      <span>{item.label}</span>
                    </label>
                  ))}
                </fieldset>

                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setIsAnimating(false);
                      setClosureState((prev) => stepClosure(prev));
                    }}
                    className="rounded-lg border border-[#b9ced3] bg-white px-3 py-2 text-xs font-bold text-[#214759] hover:bg-[#e8f6f3] hover:border-[#087e72] whitespace-nowrap shrink-0"
                  >
                    Apply next FD
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (closureState.finished) {
                        setClosureState(
                          createInitialClosureState(selectedAttrs)
                        );
                      }
                      setIsAnimating((v) => !v);
                    }}
                    className="rounded-lg border border-[#b9ced3] bg-white px-3 py-2 text-xs font-bold text-[#214759] hover:bg-[#e8f6f3] hover:border-[#087e72] whitespace-nowrap shrink-0"
                  >
                    {isAnimating ? 'Pause' : 'Animate closure'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsAnimating(false);
                      setClosureState(createInitialClosureState(selectedAttrs));
                    }}
                    className="rounded-lg border border-[#b9ced3] bg-white px-3 py-2 text-xs font-bold text-[#214759] hover:bg-[#e8f6f3] hover:border-[#087e72] whitespace-nowrap shrink-0"
                  >
                    Reset
                  </button>
                </div>
              </>
            )}

            {activeStudio === 'transaction' && (
              <>
                <div>
                  <label
                    htmlFor="tx-mode"
                    className="block text-xs font-bold text-[#163247] mb-1.5"
                  >
                    Scheduling mode
                  </label>
                  <select
                    id="tx-mode"
                    value={txMode}
                    onChange={(e) =>
                      setTxMode(e.target.value as TxSchedulingMode)
                    }
                    className="w-full rounded-lg border border-[#b7ccd0] bg-white px-2.5 py-2 text-sm text-[#163247]"
                  >
                    <option value="unsafe">Unsafe stale writes</option>
                    <option value="safe">Serialized with row locking</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="tx-stock"
                    className="flex items-center justify-between text-xs font-bold text-[#163247] mb-1"
                  >
                    <span>Opening stock</span>
                    <output className="font-mono text-[#087e72] tabular-nums">
                      {openingStock}
                    </output>
                  </label>
                  <input
                    id="tx-stock"
                    type="range"
                    min={10}
                    max={80}
                    step={1}
                    value={openingStock}
                    onChange={(e) => setOpeningStock(Number(e.target.value))}
                    className="w-full accent-[#087e72]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="tx-a"
                    className="flex items-center justify-between text-xs font-bold text-[#163247] mb-1"
                  >
                    <span>Sale A quantity</span>
                    <output className="font-mono text-[#087e72] tabular-nums">
                      {saleA}
                    </output>
                  </label>
                  <input
                    id="tx-a"
                    type="range"
                    min={1}
                    max={30}
                    step={1}
                    value={saleA}
                    onChange={(e) => setSaleA(Number(e.target.value))}
                    className="w-full accent-[#087e72]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="tx-b"
                    className="flex items-center justify-between text-xs font-bold text-[#163247] mb-1"
                  >
                    <span>Sale B quantity</span>
                    <output className="font-mono text-[#087e72] tabular-nums">
                      {saleB}
                    </output>
                  </label>
                  <input
                    id="tx-b"
                    type="range"
                    min={1}
                    max={30}
                    step={1}
                    value={saleB}
                    onChange={(e) => setSaleB(Number(e.target.value))}
                    className="w-full accent-[#087e72]"
                  />
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setIsAnimating(false);
                      setTxCursor((c) => Math.min(txEvents.length - 1, c + 1));
                    }}
                    className="rounded-lg border border-[#b9ced3] bg-white px-3 py-2 text-xs font-bold text-[#214759] hover:bg-[#e8f6f3] hover:border-[#087e72] whitespace-nowrap shrink-0"
                  >
                    Next event
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (txCursor >= txEvents.length - 1) setTxCursor(0);
                      setIsAnimating((v) => !v);
                    }}
                    className="rounded-lg border border-[#b9ced3] bg-white px-3 py-2 text-xs font-bold text-[#214759] hover:bg-[#e8f6f3] hover:border-[#087e72] whitespace-nowrap shrink-0"
                  >
                    {isAnimating ? 'Pause' : 'Animate events'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsAnimating(false);
                      setTxCursor(0);
                    }}
                    className="rounded-lg border border-[#b9ced3] bg-white px-3 py-2 text-xs font-bold text-[#214759] hover:bg-[#e8f6f3] hover:border-[#087e72] whitespace-nowrap shrink-0"
                  >
                    Reset
                  </button>
                </div>
              </>
            )}

            {activeStudio === 'index' && (
              <>
                <div>
                  <label
                    htmlFor="idx-rows"
                    className="flex items-center justify-between text-xs font-bold text-[#163247] mb-1"
                  >
                    <span>Rows (thousands)</span>
                    <output className="font-mono text-[#087e72] tabular-nums">
                      {idxRowsThousands}
                    </output>
                  </label>
                  <input
                    id="idx-rows"
                    type="range"
                    min={1}
                    max={1000}
                    step={1}
                    value={idxRowsThousands}
                    onChange={(e) => setIdxRowsThousands(Number(e.target.value))}
                    className="w-full accent-[#087e72]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="idx-sel"
                    className="flex items-center justify-between text-xs font-bold text-[#163247] mb-1"
                  >
                    <span>Rows selected (%)</span>
                    <output className="font-mono text-[#087e72] tabular-nums">
                      {idxSelectivity}
                    </output>
                  </label>
                  <input
                    id="idx-sel"
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    value={idxSelectivity}
                    onChange={(e) => setIdxSelectivity(Number(e.target.value))}
                    className="w-full accent-[#087e72]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="idx-fetch"
                    className="flex items-center justify-between text-xs font-bold text-[#163247] mb-1"
                  >
                    <span>Indexed-fetch cost multiplier</span>
                    <output className="font-mono text-[#087e72] tabular-nums">
                      {idxFetchMult}
                    </output>
                  </label>
                  <input
                    id="idx-fetch"
                    type="range"
                    min={1}
                    max={10}
                    step={1}
                    value={idxFetchMult}
                    onChange={(e) => setIdxFetchMult(Number(e.target.value))}
                    className="w-full accent-[#087e72]"
                  />
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setIsAnimating((v) => !v)}
                    className="rounded-lg border border-[#b9ced3] bg-white px-3 py-2 text-xs font-bold text-[#214759] hover:bg-[#e8f6f3] hover:border-[#087e72] whitespace-nowrap shrink-0"
                  >
                    {isAnimating ? 'Pause' : 'Sweep selectivity'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsAnimating(false);
                      setIdxRowsThousands(100);
                      setIdxSelectivity(10);
                      setIdxFetchMult(4);
                    }}
                    className="rounded-lg border border-[#b9ced3] bg-white px-3 py-2 text-xs font-bold text-[#214759] hover:bg-[#e8f6f3] hover:border-[#087e72] whitespace-nowrap shrink-0"
                  >
                    Reset
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>

        <ScenarioJournal
          kind={activeStudio}
          studioTitle={meta.title}
          onCaptureSnapshot={handleCaptureSnapshot}
          canvasRef={canvasRef}
        />
      </div>
    </section>
  );
};
