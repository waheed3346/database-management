import type { QuizQuestion, StudioKind } from '../data/courseData';

export type JoinType = 'INNER' | 'LEFT';

export interface JoinRow {
  name: string;
  warehouse: 'North' | 'South' | null;
  qty: number | null;
}

export const JOIN_PRODUCTS: ReadonlyArray<readonly [string, number]> = [
  ['Flour', 1],
  ['Tea', 2],
  ['Oil', 3],
  ['Sugar', 4],
  ['Biscuits', 5],
];

export const JOIN_STOCK: ReadonlyArray<readonly [number, 'North' | 'South', number]> = [
  [1, 'North', 24],
  [1, 'South', 8],
  [2, 'North', 15],
  [3, 'South', 4],
  [5, 'North', 30],
];

export function computeJoinRows(joinType: JoinType, minQty: number): JoinRow[] {
  const out: JoinRow[] = [];
  for (const [name, id] of JOIN_PRODUCTS) {
    const matches = JOIN_STOCK.filter((s) => s[0] === id && s[2] >= minQty);
    if (matches.length > 0) {
      for (const s of matches) {
        out.push({ name, warehouse: s[1], qty: s[2] });
      }
    } else if (joinType === 'LEFT') {
      out.push({ name, warehouse: null, qty: null });
    }
  }
  return out.sort(
    (a, b) =>
      a.name.localeCompare(b.name) ||
      (a.warehouse || '').localeCompare(b.warehouse || '')
  );
}

export interface FunctionalDependency {
  lhs: string[];
  rhs: string[];
  label: string;
}

export const CLOSURE_FDS: FunctionalDependency[] = [
  { lhs: ['P'], rhs: ['N', 'C'], label: 'P → N,C' },
  { lhs: ['C'], rhs: ['K'], label: 'C → K' },
  { lhs: ['P', 'W'], rhs: ['Q'], label: 'P,W → Q' },
];

export const CLOSURE_UNIVERSE = ['P', 'N', 'C', 'K', 'W', 'Q'] as const;

export interface ClosureState {
  known: string[];
  trace: string[];
  finished: boolean;
}

export function createInitialClosureState(selectedAttrs: string[]): ClosureState {
  const valid = new Set(selectedAttrs);
  return {
    known: CLOSURE_UNIVERSE.filter((a) => valid.has(a)),
    trace: [],
    finished: false,
  };
}

export function stepClosure(state: ClosureState): ClosureState {
  if (state.finished) return state;
  const knownSet = new Set(state.known);
  const fd = CLOSURE_FDS.find(
    (f) =>
      f.lhs.every((x) => knownSet.has(x)) &&
      f.rhs.some((x) => !knownSet.has(x))
  );
  if (!fd) {
    return { ...state, finished: true };
  }
  for (const x of fd.rhs) {
    knownSet.add(x);
  }
  const hasMore = CLOSURE_FDS.some(
    (f) =>
      f.lhs.every((x) => knownSet.has(x)) &&
      f.rhs.some((x) => !knownSet.has(x))
  );
  return {
    known: CLOSURE_UNIVERSE.filter((a) => knownSet.has(a)),
    trace: [...state.trace, fd.label],
    finished: !hasMore,
  };
}

export function isSuperkey(known: string[]): boolean {
  const knownSet = new Set(known);
  return CLOSURE_UNIVERSE.every((attr) => knownSet.has(attr));
}

export type TxSchedulingMode = 'unsafe' | 'safe';

export interface TxEvent {
  s: number;
  sold: number;
  msg: string;
}

export function buildTransactionEvents(
  mode: TxSchedulingMode,
  openingStock: number,
  saleA: number,
  saleB: number
): TxEvent[] {
  let s = openingStock;
  let sold = 0;
  const readA = openingStock;
  const readB = openingStock;

  const events: TxEvent[] = [
    { s, sold, msg: 'Opening stock. No transaction has written yet.' },
  ];
  const add = (msg: string) => events.push({ s, sold, msg });

  if (mode === 'unsafe') {
    add(`A reads ${readA}.`);
    add(`B reads ${readB} before A writes.`);
    if (saleA <= readA) {
      s = readA - saleA;
      sold += saleA;
      add(`A validates the stale snapshot and commits a sale of ${saleA}.`);
    } else {
      add('A rejects its sale because its read was insufficient.');
    }
    if (saleB <= readB) {
      s = readB - saleB;
      sold += saleB;
      add(
        `B validates its stale read and overwrites the balance after selling ${saleB}.`
      );
    } else {
      add('B rejects its sale because its read was insufficient.');
    }
  } else {
    add(`A locks the stock row and reads ${s}.`);
    if (saleA <= s) {
      s -= saleA;
      sold += saleA;
      add('A updates the balance, records a movement and commits.');
    } else {
      add('A rejects the sale and releases the lock.');
    }
    add(`B obtains the row lock and reads the current balance ${s}.`);
    if (saleB <= s) {
      s -= saleB;
      sold += saleB;
      add('B updates the balance, records a movement and commits.');
    } else {
      add(
        'B rejects the sale because the current balance is insufficient.'
      );
    }
  }

  return events;
}

export interface IndexCostResult {
  scan: number;
  index: number;
  ratio: number;
  winner: 'Index' | 'Scan';
}

export function computeIndexCosts(
  rows: number,
  selectivityPct: number,
  fetchMultiplier: number
): IndexCostResult {
  const safeRows = Math.max(1, rows);
  const scan = safeRows;
  const index = Math.log2(safeRows) + (fetchMultiplier * safeRows * selectivityPct) / 100;
  const ratio = index / scan;
  return {
    scan,
    index,
    ratio,
    winner: index < scan ? 'Index' : 'Scan',
  };
}

export function project3D(
  x: number,
  y: number,
  z: number,
  az: number,
  tilt: number,
  width: number,
  height: number,
  kind: StudioKind
): [number, number] {
  const divisor = kind === 'closure' ? 5 : kind === 'index' ? 7 : 6;
  const scale = Math.min(width / 8.5, height / divisor);
  const X = x * Math.cos(az) - y * Math.sin(az);
  const Y = x * Math.sin(az) + y * Math.cos(az);
  return [
    width / 2 + scale * X,
    height * 0.66 + scale * (Y * Math.sin(tilt) - z * Math.cos(tilt)),
  ];
}

export interface QuizResultItem {
  questionId: number;
  selected: number | null;
  correct: boolean;
  explanation: string;
}

export interface QuizGradeSummary {
  score: number;
  answered: number;
  total: number;
  items: QuizResultItem[];
}

export function gradeQuiz(
  questions: QuizQuestion[],
  answers: Record<number, number | undefined>
): QuizGradeSummary {
  let score = 0;
  let answered = 0;
  const items = questions.map((q) => {
    const selected = answers[q.id] ?? null;
    if (selected !== null) answered++;
    const correct = selected === q.correctIndex;
    if (correct) score++;
    return {
      questionId: q.id,
      selected,
      correct,
      explanation: q.explanation,
    };
  });
  return {
    score,
    answered,
    total: questions.length,
    items,
  };
}
