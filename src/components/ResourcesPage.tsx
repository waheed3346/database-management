import React from 'react';

export const ResourcesPage: React.FC = () => {
  return (
    <section className="space-y-6">
      <div>
        <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#087e72]">
          Work habits and references
        </p>
        <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#163247]">
          Portfolio, tools and responsible AI
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        <article className="bg-white border border-[#d6e2e6] rounded-2xl p-5">
          <h2 className="text-base font-bold text-[#163247]">Required tools</h2>
          <p className="mt-2 text-sm text-[#567080] leading-relaxed">
            PostgreSQL, pgAdmin or DBeaver, and a code editor. Git and Python
            are recommended for reproducible application work.
          </p>
        </article>

        <article className="bg-white border border-[#d6e2e6] rounded-2xl p-5">
          <h2 className="text-base font-bold text-[#163247]">
            Portfolio evidence
          </h2>
          <p className="mt-2 text-sm text-[#567080] leading-relaxed">
            Course notes, requirements and ERD, SQL scripts, transaction tests,
            plans, security and restore proof, project work and an AI-use log.
          </p>
        </article>

        <article className="bg-white border border-[#d6e2e6] rounded-2xl p-5">
          <h2 className="text-base font-bold text-[#163247]">
            Verify AI assistance
          </h2>
          <p className="mt-2 text-sm text-[#567080] leading-relaxed">
            Attempt first; use AI for narrow questions; test suggestions, edge
            cases and constraints; document substantial assistance and explain
            the result.
          </p>
        </article>
      </div>

      <div className="bg-white border border-[#d6e2e6] rounded-2xl p-6 space-y-3">
        <h2 className="text-lg font-bold text-[#163247]">
          Suggested references
        </h2>
        <p className="text-sm text-[#163247] leading-relaxed max-w-[75ch]">
          Silberschatz, Korth &amp; Sudarshan, <i>Database System Concepts</i>,
          7th edition; Connolly &amp; Begg, <i>Database Systems</i>, 6th
          edition; Hoffer, Ramesh &amp; Topi, <i>Modern Database Management</i>;
          and the{' '}
          <a
            href="https://www.postgresql.org/docs/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#126c8c] underline underline-offset-2 hover:text-[#087e72]"
          >
            PostgreSQL documentation
          </a>{' '}
          matching your installed version.
        </p>
        <p className="text-sm text-[#567080] leading-relaxed max-w-[75ch]">
          Never place passwords, secrets or private data in submitted scripts.
          Use test data, parameterized queries and least-privilege roles.
        </p>
      </div>
    </section>
  );
};
