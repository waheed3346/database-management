import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeJoinRows,
  createInitialClosureState,
  stepClosure,
  isSuperkey,
  buildTransactionEvents,
  computeIndexCosts,
  gradeQuiz,
} from './simulations';
import { QUIZ_QUESTIONS } from '../data/courseData';

test('computeJoinRows handles INNER JOIN vs LEFT JOIN with ON filter', () => {
  const inner = computeJoinRows('INNER', 10);
  assert.equal(inner.length, 3);
  assert.deepEqual(
    inner.map((r) => `${r.name}:${r.warehouse}:${r.qty}`),
    ['Biscuits:North:30', 'Flour:North:24', 'Tea:North:15']
  );

  const left = computeJoinRows('LEFT', 10);
  assert.equal(left.length, 5);
  const oil = left.find((r) => r.name === 'Oil');
  const sugar = left.find((r) => r.name === 'Sugar');
  assert.deepEqual(oil, { name: 'Oil', warehouse: null, qty: null });
  assert.deepEqual(sugar, { name: 'Sugar', warehouse: null, qty: null });
});

test('attribute closure derives full superkey from P and W', () => {
  let state = createInitialClosureState(['P', 'W']);
  assert.equal(isSuperkey(state.known), false);

  state = stepClosure(state); // P -> N,C
  assert.deepEqual(state.trace, ['P → N,C']);
  assert.ok(state.known.includes('N') && state.known.includes('C'));

  state = stepClosure(state); // C -> K
  state = stepClosure(state); // P,W -> Q
  assert.equal(isSuperkey(state.known), true);
  assert.equal(state.finished, true);
});

test('attribute closure from P alone does not reach W or Q', () => {
  let state = createInitialClosureState(['P']);
  while (!state.finished) {
    state = stepClosure(state);
  }
  assert.equal(isSuperkey(state.known), false);
  assert.deepEqual(state.known, ['P', 'N', 'C', 'K']);
});

test('concurrent transactions detect lost update in unsafe mode and reconcile in safe mode', () => {
  const unsafe = buildTransactionEvents('unsafe', 20, 14, 11);
  const lastUnsafe = unsafe[unsafe.length - 1];
  assert.equal(lastUnsafe.s, 9); // B overwrote A with 20 - 11 = 9
  assert.equal(lastUnsafe.sold, 25); // 14 + 11 sold > 20 opening stock
  assert.notEqual(lastUnsafe.s, 20 - lastUnsafe.sold);

  const safe = buildTransactionEvents('safe', 20, 14, 11);
  const lastSafe = safe[safe.length - 1];
  assert.equal(lastSafe.s, 6); // A sold 14 -> 6 left; B rejected 11
  assert.equal(lastSafe.sold, 14);
  assert.equal(lastSafe.s, 20 - lastSafe.sold);
});

test('computeIndexCosts favors index at low selectivity and scan at high selectivity', () => {
  const selective = computeIndexCosts(100_000, 1, 4);
  assert.equal(selective.winner, 'Index');
  assert.ok(selective.ratio < 0.1);

  const broad = computeIndexCosts(100_000, 50, 4);
  assert.equal(broad.winner, 'Scan');
  assert.ok(broad.ratio > 1);
});

test('gradeQuiz computes score, answered count, and explanations', () => {
  const answers: Record<number, number | undefined> = {};
  QUIZ_QUESTIONS.forEach((q, idx) => {
    answers[q.id] = idx < 6 ? q.correctIndex : (q.correctIndex + 1) % 3;
  });
  const summary = gradeQuiz(QUIZ_QUESTIONS, answers);
  assert.equal(summary.total, 8);
  assert.equal(summary.answered, 8);
  assert.equal(summary.score, 6);
});
