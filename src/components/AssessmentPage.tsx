import React, { useState } from 'react';
import { ASSESSMENTS, QUIZ_QUESTIONS } from '../data/courseData';
import { gradeQuiz, type QuizGradeSummary } from '../utils/simulations';

export const AssessmentPage: React.FC = () => {
  const [answers, setAnswers] = useState<Record<number, number | undefined>>(
    {}
  );
  const [summary, setSummary] = useState<QuizGradeSummary | null>(null);

  const handleCheckAnswers = (e: React.FormEvent) => {
    e.preventDefault();
    setSummary(gradeQuiz(QUIZ_QUESTIONS, answers));
  };

  return (
    <section className="space-y-6">
      <div>
        <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#087e72]">
          Evidence and assessment
        </p>
        <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#163247]">
          Practice, demonstrate and defend
        </h1>
      </div>

      <div className="rounded-xl bg-[#fff9eb] border border-[#edd49d] px-4 py-3 text-sm text-[#6a542e]">
        The assessment distribution below is recommended in the course file and
        may be adjusted to comply with institutional examination regulations.
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {ASSESSMENTS.map((item) => (
          <article
            key={item.title}
            className="bg-white border border-[#d6e2e6] rounded-2xl p-5"
          >
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="text-base font-bold text-[#163247]">
                {item.title}
              </h2>
              <span className="font-mono text-sm font-bold text-[#087e72] tabular-nums">
                {item.weight}
              </span>
            </div>
            <p className="mt-2 text-sm text-[#567080] leading-relaxed">
              {item.description}
            </p>
          </article>
        ))}
      </div>

      <div className="bg-white border border-[#d6e2e6] rounded-2xl p-6 space-y-5">
        <div>
          <h2 className="text-lg font-bold text-[#163247]">Knowledge check</h2>
          <p className="mt-1 text-sm text-[#567080]">
            These eight formative questions support practice; they are not the
            official exam.
          </p>
        </div>

        <form onSubmit={handleCheckAnswers} className="space-y-5">
          {QUIZ_QUESTIONS.map((q, idx) => {
            const feedback = summary?.items.find((i) => i.questionId === q.id);
            return (
              <fieldset
                key={q.id}
                className="rounded-xl border border-[#e0ebee] bg-[#fafdfd] p-4 space-y-2"
              >
                <legend className="px-1.5 text-sm font-bold text-[#163247]">
                  <span className="font-mono text-[#087e72] tabular-nums">
                    {idx + 1}.
                  </span>{' '}
                  {q.prompt}
                </legend>

                <div className="space-y-1.5 pt-1">
                  {q.options.map((opt, optIdx) => (
                    <label
                      key={optIdx}
                      className="flex items-start gap-2.5 py-1 text-sm text-[#163247] cursor-pointer"
                    >
                      <input
                        type="radio"
                        name={`q${q.id}`}
                        value={optIdx}
                        checked={answers[q.id] === optIdx}
                        onChange={() =>
                          setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                        className="mt-1 accent-[#087e72]"
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>

                {feedback && (
                  <p
                    role="status"
                    className={`mt-2 pt-2 border-t border-[#e4edf0] text-xs font-medium ${
                      feedback.selected === null
                        ? 'text-[#6a542e]'
                        : feedback.correct
                          ? 'text-[#086e62]'
                          : 'text-[#9d441b]'
                    }`}
                  >
                    <strong>
                      {feedback.selected === null
                        ? 'Not answered. '
                        : feedback.correct
                          ? 'Correct. '
                          : 'Review. '}
                    </strong>
                    {feedback.explanation}
                  </p>
                )}
              </fieldset>
            );
          })}

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              className="rounded-lg bg-[#087e72] border border-[#087e72] text-white px-5 py-2.5 text-sm font-bold hover:bg-[#076c62] transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              Check answers
            </button>

            {summary && (
              <p
                role="status"
                className="text-sm font-bold text-[#086e62] tabular-nums"
              >
                {summary.score} / {summary.total} correct; {summary.answered}{' '}
                answered. Review the explanations above.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
};
