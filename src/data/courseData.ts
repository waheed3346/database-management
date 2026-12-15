export type PageId =
  | 'overview'
  | 'lectures'
  | 'labs'
  | 'studios'
  | 'project'
  | 'assessment'
  | 'resources';

export type StudioKind = 'join' | 'closure' | 'transaction' | 'index';

export type LectureCategory =
  | 'foundations'
  | 'design'
  | 'query'
  | 'sql'
  | 'transaction'
  | 'application'
  | 'closure'
  | 'systems'
  | 'performance'
  | 'project';

export interface LectureItem {
  id: number;
  title: string;
  what: string;
  why: string;
  how: string;
  whereWhen: string;
  investigation: string;
  category: LectureCategory;
}

export interface LabItem {
  id: number;
  title: string;
  coreTask: string;
  requiredEvidence: string;
  exampleSql: string;
}

export interface QuizQuestion {
  id: number;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CloItem {
  code: string;
  title: string;
  description: string;
}

export interface RubricRow {
  criterion: string;
  weight: string;
  whatToShow: string;
}

export interface AssessmentItem {
  title: string;
  weight: string;
  description: string;
}

export const NAV_ITEMS: { id: PageId; number: string; label: string }[] = [
  { id: 'overview', number: '01', label: 'Course overview' },
  { id: 'lectures', number: '02', label: '30-lecture plan' },
  { id: 'labs', number: '03', label: '15 PostgreSQL labs' },
  { id: 'studios', number: '04', label: 'Interactive studios' },
  { id: 'project', number: '05', label: 'Semester project' },
  { id: 'assessment', number: '06', label: 'Assessment & practice' },
  { id: 'resources', number: '07', label: 'Resources & portfolio' },
];

export const CLOS: CloItem[] = [
  {
    code: 'CLO 1',
    title: 'Design a schema',
    description:
      'Turn requirements into keys, constraints and a defensible relational design.',
  },
  {
    code: 'CLO 2',
    title: 'Use SQL effectively',
    description:
      'Construct, manipulate and retrieve data with queries and database objects.',
  },
  {
    code: 'CLO 3',
    title: 'Model systems',
    description:
      'Draw and investigate data-flow and entity-relationship diagrams.',
  },
  {
    code: 'CLO 4',
    title: 'Reason algebraically',
    description:
      'Explain relational models and compose relational algebra operations.',
  },
  {
    code: 'CLO 5',
    title: 'Manage performance',
    description:
      'Use plans and measurements to investigate physical database behavior.',
  },
];

export const LECTURES: LectureItem[] = [
  {
    id: 0,
    title: 'Why database systems exist',
    what: 'A database stores related facts; a DBMS controls their definition, retrieval and change.',
    why: 'Isolated files duplicate facts and make concurrent updates, security and recovery difficult.',
    how: 'Identify entities, users, operations and constraints before choosing technology.',
    whereWhen:
      'Retail, hospitals, universities and logistics; start with a real information problem.',
    investigation:
      'List two consequences of storing each customer address in many separate files.',
    category: 'foundations',
  },
  {
    id: 1,
    title: 'Architecture, views and data independence',
    what: 'External, conceptual and internal levels describe how users see information and how the system stores it.',
    why: 'Data independence reduces the effect of physical or logical change on applications.',
    how: 'Distinguish user views, a conceptual schema, the storage engine, database users and the DBA.',
    whereWhen: 'Use when multiple applications or roles share protected data.',
    investigation:
      'Map student, lecturer and registrar views onto one academic database.',
    category: 'foundations',
  },
  {
    id: 2,
    title: 'The relational model',
    what: 'A relation has named attributes and tuples drawn from specified domains; a schema describes its structure.',
    why: 'Keys and constraints give data a precise meaning.',
    how: 'Identify candidate, primary and foreign keys; distinguish a relation from a SQL table with duplicates.',
    whereWhen: 'Use in logical design and integrity checking.',
    investigation: 'Choose and justify a product key and a supplier foreign key.',
    category: 'design',
  },
  {
    id: 3,
    title: 'Relational algebra',
    what: 'Selection, projection, union, difference, product, rename and join transform relations into relations.',
    why: 'Algebra gives a precise basis for query reasoning and optimization.',
    how: 'Build an expression in stages and check that operands of set operations are compatible.',
    whereWhen: 'Use when translating business questions into queries.',
    investigation:
      'Write an algebra expression for products in a selected category.',
    category: 'query',
  },
  {
    id: 4,
    title: 'SQL definition and schema',
    what: 'DDL defines schemas, tables, domains, keys and constraints.',
    why: 'Rules enforced in the database protect data across applications.',
    how: 'Use CREATE TABLE, appropriate types, identity columns, ALTER and declarative constraints.',
    whereWhen:
      'Use when turning an agreed relational design into a PostgreSQL database.',
    investigation:
      'Create product and category tables with a foreign key and a nonnegative price check.',
    category: 'sql',
  },
  {
    id: 5,
    title: 'SQL retrieval',
    what: 'SELECT, FROM, WHERE, ORDER BY and LIMIT specify result columns, source, filters and ordering.',
    why: 'Filtering and ordering produce relevant answers without copying the database.',
    how: 'Build and test a query incrementally, using aliases, DISTINCT and appropriate expressions.',
    whereWhen: 'Use in reports, applications and exploratory analysis.',
    investigation:
      'Find the ten lowest-stock items and explain every clause.',
    category: 'query',
  },
  {
    id: 6,
    title: 'Set operations, NULL and aggregation',
    what: 'SQL combines sets, handles unknown values and summarizes groups.',
    why: 'NULL uses three-valued logic; WHERE and HAVING filter at different stages.',
    how: 'Compare UNION and UNION ALL; use IS NULL, GROUP BY, HAVING and aggregate functions.',
    whereWhen: 'Use for summary reports and incomplete data.',
    investigation: 'Construct a case where COUNT(*) and COUNT(column) differ.',
    category: 'query',
  },
  {
    id: 7,
    title: 'Subqueries and safe data changes',
    what: 'Subqueries express nested questions; INSERT, UPDATE and DELETE change data.',
    why: 'Uncontrolled modifications can affect more rows than intended.',
    how: 'Use IN or EXISTS where appropriate; inspect the predicate in a transaction before committing changes.',
    whereWhen:
      'Use when selection depends on related records or applying corrections.',
    investigation:
      'Write a query for products with no stock record and test an UPDATE with rollback.',
    category: 'query',
  },
  {
    id: 8,
    title: 'Joins and views',
    what: 'A join combines matching rows; a view stores a named query definition.',
    why: 'Join type and join predicate determine which rows survive.',
    how: 'Compare inner, left, self and outer joins; avoid accidental many-to-many multiplication.',
    whereWhen: 'Use for product–stock reports and reusable access interfaces.',
    investigation:
      'Compare an inner join and a left join with an unmatched product.',
    category: 'query',
  },
  {
    id: 9,
    title: 'Integrity, transactions and authorization',
    what: 'Constraints protect valid states; transactions group operations; roles limit permitted actions.',
    why: 'Applications can fail halfway or attempt actions they should not perform.',
    how: 'Use CHECK, UNIQUE, foreign keys, BEGIN, COMMIT, ROLLBACK and GRANT with least privilege.',
    whereWhen: 'Use for multi-table operations and access control.',
    investigation: 'Design a role that reads reports but cannot modify stock.',
    category: 'transaction',
  },
  {
    id: 10,
    title: 'SQL from programming languages',
    what: 'An application connects to the DBMS through a driver and sends parameterized statements.',
    why: 'String concatenation of untrusted input invites SQL injection.',
    how: 'Use configuration outside source control, parameters, explicit transactions and error handling.',
    whereWhen: 'Use in a Python application, API or web service.',
    investigation:
      'Sketch a parameterized query and explain why values are not SQL syntax.',
    category: 'application',
  },
  {
    id: 11,
    title: 'Functions, procedures, triggers and analytics',
    what: 'Database objects encapsulate reusable logic; window functions analyze related rows.',
    why: 'Consistent operations and reports reduce repeated logic, but hidden side effects need care.',
    how: 'Compare functions, procedures, triggers, recursive CTEs and window functions.',
    whereWhen:
      'Use functions for reusable calculations and carefully justified triggers for database events.',
    investigation:
      'Write a ranking query and explain why a window function retains individual rows.',
    category: 'sql',
  },
  {
    id: 12,
    title: 'Requirements and ER modelling',
    what: 'An ER model represents entities, attributes, relationships, keys and cardinalities.',
    why: 'A precise conceptual design exposes missing rules before tables are built.',
    how: 'Interview users, identify optionality and participation, and draw entities and relationships.',
    whereWhen: 'Use at the beginning of a database project.',
    investigation: 'Model products, suppliers, warehouses and stock movements.',
    category: 'design',
  },
  {
    id: 13,
    title: 'EER features and mapping',
    what: 'Weak entities, specialization and complex attributes extend conceptual models.',
    why: 'Some real domains need inheritance, ownership and more expressive structure.',
    how: 'Map entities and relationships to relations, choosing keys and resolving many-to-many links.',
    whereWhen: 'Use after conceptual modelling and before table implementation.',
    investigation:
      'Map a purchase order and its order lines into related tables.',
    category: 'design',
  },
  {
    id: 14,
    title: 'Functional dependencies and normal forms',
    what: 'A functional dependency X → Y says equal X values imply equal Y values.',
    why: 'Redundancy can cause insertion, deletion and update anomalies.',
    how: 'Compute attribute closure; identify keys; examine 1NF, 2NF and 3NF.',
    whereWhen: 'Use when reviewing relational designs with repeated attributes.',
    investigation:
      'Compute the closure of product_id under the dependencies in the closure studio.',
    category: 'closure',
  },
  {
    id: 15,
    title: 'BCNF and decomposition',
    what: 'BCNF requires every nontrivial dependency determinant to be a superkey.',
    why: 'Decomposition can reduce anomalies but may not preserve every dependency.',
    how: 'Analyze lossless join and dependency preservation separately; document trade-offs.',
    whereWhen: 'Use when 3NF still leaves meaningful redundancy.',
    investigation:
      'Give a decomposition and explain what evidence establishes a lossless join.',
    category: 'closure',
  },
  {
    id: 16,
    title: 'Higher normal forms and temporal data',
    what: 'Multivalued dependencies can create redundancy not captured by functional dependencies.',
    why: 'Independent multivalued facts and time-varying facts need appropriate representation.',
    how: 'Study 4NF and model valid time explicitly; justify deliberate denormalization.',
    whereWhen:
      'Use for independent multi-valued attributes or historical prices and relationships.',
    investigation:
      'Explain why independent supplier contacts and product categories may need separate relations.',
    category: 'design',
  },
  {
    id: 17,
    title: 'Complex and semi-structured data',
    what: 'JSONB, arrays, text and spatial types represent data beyond simple scalar attributes.',
    why: 'Flexible data is useful, but unstructured design can weaken integrity and complicate updates.',
    how: 'Retain normalized core data and choose complex types based on semantics and workload.',
    whereWhen:
      'Use for justified variable attributes, documents, search or spatial features.',
    investigation:
      'Compare a normalized table and JSONB for product specifications.',
    category: 'application',
  },
  {
    id: 18,
    title: 'Application architecture and security',
    what: 'Clients, services and databases have distinct responsibilities.',
    why: 'An application must validate requests without making the frontend the only integrity boundary.',
    how: 'Separate presentation, backend services and durable database controls; protect credentials.',
    whereWhen: 'Use when connecting web interfaces and APIs to PostgreSQL.',
    investigation:
      'Draw a request flow and identify where authentication and constraints act.',
    category: 'application',
  },
  {
    id: 19,
    title: 'Big data and distributed data',
    what: 'Distributed storage and computation partition work across machines.',
    why: 'Larger data volumes and streaming workloads can exceed the capacity of one node.',
    how: 'Contrast MapReduce, streaming, distributed storage and graph data models conceptually.',
    whereWhen:
      'Use when workload, data volume and availability justify additional complexity.',
    investigation:
      'Identify which operations in an inventory aggregation can run in parallel.',
    category: 'systems',
  },
  {
    id: 20,
    title: 'Data warehousing and analytics',
    what: 'OLTP handles operational transactions; OLAP analyzes large collections of historical data.',
    why: 'Operational schemas and analytical workloads often have different access patterns.',
    how: 'Use facts, dimensions, aggregation and materialized views where appropriate.',
    whereWhen:
      'Use for monthly sales, ABC analysis and management reporting.',
    investigation:
      'Design a sales fact and two dimensions for a simple star schema.',
    category: 'query',
  },
  {
    id: 21,
    title: 'Physical storage and media',
    what: 'Memory, disks and flash have different latency, throughput and persistence characteristics.',
    why: 'Physical access affects query cost and reliability.',
    how: 'Explain blocks, I/O, memory hierarchy, RAID trade-offs and failure domains.',
    whereWhen: 'Use when investigating slow storage or planning capacity.',
    investigation:
      'Explain why fewer page reads can improve a scan without promising a specific speedup.',
    category: 'performance',
  },
  {
    id: 22,
    title: 'Files, records and buffer management',
    what: 'DBMS storage organizes records into pages and caches pages in a buffer pool.',
    why: 'Logical rows must be placed, located and updated efficiently.',
    how: 'Compare row and column organization and explain free-space and buffer management.',
    whereWhen: 'Use when analyzing workload-dependent storage choices.',
    investigation:
      'Compare row storage and column-oriented storage for an analytical query.',
    category: 'performance',
  },
  {
    id: 23,
    title: 'Indexes and B+ trees',
    what: 'An index is an auxiliary access structure, typically balanced and ordered for B-tree indexes.',
    why: 'Selective lookups may read fewer rows, but indexes cost space and slow writes.',
    how: 'Match B-tree, hash, GIN, GiST, BRIN, partial and composite options to actual predicates.',
    whereWhen: 'Use after examining workload, selectivity and measured plans.',
    investigation:
      'Predict which index may help a selective range query and verify with EXPLAIN ANALYZE.',
    category: 'performance',
  },
  {
    id: 24,
    title: 'Query processing',
    what: 'A query plan is a tree of physical operations such as scans, joins and sorts.',
    why: 'Different execution strategies can perform differently on the same logical query.',
    how: 'Interpret estimated rows, join algorithms, filters, sorting and materialization.',
    whereWhen: 'Use while diagnosing a slow query.',
    investigation:
      'Compare nested-loop and hash-join strategies in terms of input sizes.',
    category: 'performance',
  },
  {
    id: 25,
    title: 'Query optimization and statistics',
    what: 'The optimizer estimates costs and selects among possible plans.',
    why: 'Cardinality errors or unsuitable indexes can lead to poor plan choices.',
    how: 'Compare estimates with actual rows and test a change with EXPLAIN (ANALYZE, BUFFERS).',
    whereWhen: 'Use before and after a targeted performance change.',
    investigation:
      'Record a baseline plan and explain whether the tested change improved it.',
    category: 'performance',
  },
  {
    id: 26,
    title: 'Transactions, concurrency and isolation',
    what: 'Transactions group changes while concurrent sessions may interact.',
    why: 'Unprotected read–modify–write operations can lose updates or oversell.',
    how: 'Analyze ACID, locks, MVCC, isolation, deadlocks and transaction boundaries.',
    whereWhen: 'Use when multiple users modify shared resources.',
    investigation:
      'Compare an unsafe interleaving with the row-locking scenario in the studio.',
    category: 'transaction',
  },
  {
    id: 27,
    title: 'Recovery and write-ahead logging',
    what: 'Recovery restores consistent data after failures using durable records and backups.',
    why: 'Hardware, software and operational failures can interrupt work.',
    how: 'Explain WAL, checkpoints, rollback, backup and restore; verify restoration in a clean environment.',
    whereWhen:
      'Use in administration, incident response and continuity planning.',
    investigation:
      'Design a backup and restore test with explicit verification.',
    category: 'transaction',
  },
  {
    id: 28,
    title: 'Parallel, distributed and cloud databases',
    what: 'Data may be partitioned or replicated across systems with different coordination needs.',
    why: 'Availability, geographic distribution and scale create trade-offs in latency and consistency.',
    how: 'Distinguish partitioning from replication and explain distributed query and transaction concerns.',
    whereWhen:
      'Use when workload or availability requirements justify distribution.',
    investigation:
      'Sketch a replicated database and describe a failure and recovery scenario.',
    category: 'systems',
  },
  {
    id: 29,
    title: 'Advanced topics and synthesis',
    what: 'Advanced design, indexing, object systems, blockchain approaches and PostgreSQL connect to core principles.',
    why: 'New techniques are useful only when their assumptions fit a defined problem.',
    how: 'Synthesize requirements, design, queries, transactions, performance, security and recovery.',
    whereWhen: 'Use to evaluate a complete database application.',
    investigation:
      'Demonstrate and defend the semester project with live tests.',
    category: 'project',
  },
];

export const LABORATORIES: LabItem[] = [
  {
    id: 0,
    title: 'Environment and database basics',
    coreTask:
      'Install PostgreSQL and a client; create a database, login role and schemas; inspect the catalogue.',
    requiredEvidence:
      'Connection log or screenshot, setup script and DBMS components reflection.',
    exampleSql: 'SELECT version();\nSELECT current_database(), current_user;',
  },
  {
    id: 1,
    title: 'Tables, keys and constraints',
    coreTask:
      'Create master and transaction tables with suitable types, identity keys, UNIQUE, CHECK, NOT NULL and foreign keys.',
    requiredEvidence:
      'DDL script, schema diagram and tests that intentionally violate constraints.',
    exampleSql:
      'CREATE TABLE category (\n  category_id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  name text NOT NULL UNIQUE\n);',
  },
  {
    id: 2,
    title: 'SQL fundamentals',
    coreTask:
      'Insert representative records and practice filtering, sorting, expressions, dates, patterns and safe changes.',
    requiredEvidence: 'Commented query file with expected results.',
    exampleSql:
      'SELECT product_id, name, price\nFROM product\nWHERE price >= 100\nORDER BY price DESC;',
  },
  {
    id: 3,
    title: 'Joins, aggregates and subqueries',
    coreTask:
      'Use inner, outer and self joins, GROUP BY, HAVING, CASE, set operations, EXISTS and CTEs.',
    requiredEvidence:
      'Twenty-query portfolio covering at least five business questions.',
    exampleSql:
      'SELECT category_id, COUNT(*) AS products\nFROM product\nGROUP BY category_id\nHAVING COUNT(*) > 1;',
  },
  {
    id: 4,
    title: 'Views, transactions and authorization',
    coreTask:
      'Create views and demonstrate commit, rollback, savepoints, role privileges and constraint failures.',
    requiredEvidence:
      'View definitions, transaction transcript and role-access matrix.',
    exampleSql:
      'BEGIN;\nSAVEPOINT before_change;\n-- perform and inspect a test change\nROLLBACK TO SAVEPOINT before_change;\nCOMMIT;',
  },
  {
    id: 5,
    title: 'Database programmability',
    coreTask:
      'Create a function, procedure, trigger, recursive query and window-function report.',
    requiredEvidence: 'Executable objects plus valid and invalid-case tests.',
    exampleSql:
      'SELECT product_id, price,\n       RANK() OVER (ORDER BY price DESC) AS price_rank\nFROM product;',
  },
  {
    id: 6,
    title: 'ER modelling and normalization',
    coreTask:
      'Derive an ERD, map it to relations, identify FDs and normalize to 3NF/BCNF where appropriate.',
    requiredEvidence:
      'Requirements summary, ERD, relational schema and normalization justification.',
    exampleSql:
      '-- Document: product_id -> product_name, category_id\n-- Document: category_id -> category_name',
  },
  {
    id: 7,
    title: 'Complex data',
    coreTask:
      'Use JSONB, arrays, text search or spatial data for a justified use case alongside normalized core relations.',
    requiredEvidence:
      'Schema extension, queries and short design comparison.',
    exampleSql:
      "SELECT product_id, specification ->> 'brand' AS brand\nFROM product\nWHERE specification ? 'brand';",
  },
  {
    id: 8,
    title: 'Application access',
    coreTask:
      'Connect an approved application to PostgreSQL using parameterized statements and explicit transaction boundaries.',
    requiredEvidence:
      'A working read/write operation, configuration note and injection-prevention evidence.',
    exampleSql:
      '-- Bind user input as a parameter in your driver.\nSELECT product_id, name FROM product WHERE product_id = $1;',
  },
  {
    id: 9,
    title: 'Analytics and reporting',
    coreTask:
      'Create management and materialized views, ranking or ABC analysis and an OLAP-style summary.',
    requiredEvidence: 'Report SQL, refresh evidence and interpretation.',
    exampleSql:
      'SELECT product_id, quantity,\n       SUM(quantity) OVER (ORDER BY quantity DESC) AS running_quantity\nFROM stock;',
  },
  {
    id: 10,
    title: 'Storage and index inspection',
    coreTask:
      'Inspect relation sizes and statistics; create and justify candidate indexes.',
    requiredEvidence:
      'Index script, workload rationale, size and usage evidence.',
    exampleSql:
      "SELECT pg_size_pretty(pg_total_relation_size('product')) AS total_size;",
  },
  {
    id: 11,
    title: 'Query optimization',
    coreTask:
      'Capture baseline EXPLAIN ANALYZE plans, make a justified change and compare estimates, actual rows and timings.',
    requiredEvidence: 'Before-and-after plans and concise performance report.',
    exampleSql:
      'EXPLAIN (ANALYZE, BUFFERS)\nSELECT * FROM product WHERE category_id = 1;',
  },
  {
    id: 12,
    title: 'Concurrency and deadlocks',
    coreTask:
      'Use two sessions to reproduce an anomaly, apply locking or isolation and investigate a deadlock.',
    requiredEvidence:
      'Session transcript, anomaly explanation and corrected transaction.',
    exampleSql:
      'BEGIN;\nSELECT quantity FROM stock WHERE stock_id = 1 FOR UPDATE;\n-- validate and update inside the same transaction\nCOMMIT;',
  },
  {
    id: 13,
    title: 'Security, backup and recovery',
    coreTask:
      'Apply least privilege; make a logical backup, restore into a clean database and verify critical results.',
    requiredEvidence:
      'Roles script, backup and restore commands, and a recovery checklist.',
    exampleSql:
      '-- Run with a suitable administration role:\n-- pg_dump -Fc dbname > backup.dump\n-- pg_restore -d clean_test_db backup.dump',
  },
  {
    id: 14,
    title: 'Integration and demonstration',
    coreTask:
      'Run tests, reconcile totals, package scripts and demonstrate the project and an individual viva.',
    requiredEvidence:
      'Release folder, test summary and live demonstration evidence.',
    exampleSql:
      '-- Reconcile an inventory balance to signed movements\n-- using the schema and business rules implemented by your team.',
  },
];

export const PROJECT_GATES: string[] = [
  'Problem and requirements · users, scope, business rules and report questions',
  'Conceptual design · ERD, cardinalities, keys and DFD when required',
  'Logical design · schema, dictionary, FDs, normalization and constraints',
  'Core implementation · tables, sample data, integrity and essential queries',
  'Transaction integrity · receipts, sales, transfers, locks, rollback and reconciliation',
  'Reporting and performance · views, analytics, indexes and measured plans',
  'Security and recovery · roles, audit, backup, restore and verification',
  'Integration and release · tests, documentation, application, demonstration and viva',
];

export const RUBRIC_ROWS: RubricRow[] = [
  {
    criterion: 'Requirements and modelling',
    weight: '15%',
    whatToShow: 'Scope, ERD/DFD, assumptions and business rules',
  },
  {
    criterion: 'Relational design and integrity',
    weight: '20%',
    whatToShow: 'Normalization, keys, types and constraints',
  },
  {
    criterion: 'SQL and programmability',
    weight: '20%',
    whatToShow: 'Queries, views and tested database objects',
  },
  {
    criterion: 'Transactions and business correctness',
    weight: '15%',
    whatToShow: 'Atomic operations, locking and reconciliation',
  },
  {
    criterion: 'Reporting and performance',
    weight: '10%',
    whatToShow: 'Useful reports and measured plan evidence',
  },
  {
    criterion: 'Security, audit, backup and testing',
    weight: '10%',
    whatToShow: 'Privileges, traceability and tested restore',
  },
  {
    criterion: 'Documentation, demonstration and viva',
    weight: '10%',
    whatToShow: 'Reproducibility and individual understanding',
  },
];

export const ASSESSMENTS: AssessmentItem[] = [
  {
    title: 'Quizzes',
    weight: '10%',
    description: 'Concepts, SQL reasoning and system mechanisms.',
  },
  {
    title: 'Assignments',
    weight: '10%',
    description: 'Design, normalization and SQL problem solving.',
  },
  {
    title: 'Lab portfolio',
    weight: '20%',
    description: 'Executable scripts, tests, outputs and reflection.',
  },
  {
    title: 'Midterm',
    weight: '20%',
    description: 'Foundations, relational model, SQL and design.',
  },
  {
    title: 'Project',
    weight: '15%',
    description: 'Implementation, demonstration and individual viva.',
  },
  {
    title: 'Final exam',
    weight: '25%',
    description: 'Cumulative theory and applied problem solving.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 0,
    prompt: 'Which statement about a primary key is correct?',
    options: [
      'It can identify more than one row',
      'It identifies a row and does not allow NULL',
      'It is always a person’s name',
    ],
    correctIndex: 1,
    explanation:
      'A primary key identifies rows and is constrained to be unique and not null.',
  },
  {
    id: 1,
    prompt: 'For an unmatched product, which join can retain the product row?',
    options: [
      'INNER JOIN',
      'LEFT JOIN when product is on the left',
      'CROSS JOIN only',
    ],
    correctIndex: 1,
    explanation:
      'A left join preserves left-side rows even if there is no match.',
  },
  {
    id: 2,
    prompt: 'What does a foreign key primarily enforce?',
    options: [
      'A reference to an allowed key in another table',
      'Encryption of every row',
      'Fast execution of all queries',
    ],
    correctIndex: 0,
    explanation:
      'A foreign key enforces referential integrity subject to its defined rules.',
  },
  {
    id: 3,
    prompt: 'What does X → Y mean for a functional dependency?',
    options: [
      'Y is always larger than X',
      'Equal X values imply equal Y values',
      'X and Y are always candidate keys',
    ],
    correctIndex: 1,
    explanation:
      'Functional dependency compares tuples that agree on the determinant X.',
  },
  {
    id: 4,
    prompt: 'Which example demonstrates recovery?',
    options: [
      'Creating a backup only',
      'Restoring a backup and checking it',
      'Creating another index',
    ],
    correctIndex: 1,
    explanation:
      'A backup is evidence of recovery only after a successful restore and verification.',
  },
  {
    id: 5,
    prompt: 'Why might an index be a poor choice?',
    options: [
      'It always makes every query slower',
      'It can cost writes and storage while offering little benefit for a broad scan',
      'It removes the need for statistics',
    ],
    correctIndex: 1,
    explanation:
      'Index usefulness depends on the workload, selectivity and measured plan.',
  },
  {
    id: 6,
    prompt: 'What must be tested after using AI to generate SQL?',
    options: [
      'Only whether it runs',
      'Correctness, edge cases, security and transaction behavior where relevant',
      'Nothing if the syntax is valid',
    ],
    correctIndex: 1,
    explanation:
      'Executable SQL can still produce incorrect, unsafe or inefficient behavior.',
  },
  {
    id: 7,
    prompt: 'What does the semester project reconcile?',
    options: [
      'Current balance with valid signed inventory movements',
      'Names with table colors',
      'Every query with the same execution time',
    ],
    correctIndex: 0,
    explanation:
      'The movement ledger must reconcile with the controlled current balance.',
  },
];

export function mapLectureCategoryToStudio(category: LectureCategory): StudioKind {
  switch (category) {
    case 'query':
    case 'sql':
      return 'join';
    case 'closure':
    case 'design':
      return 'closure';
    case 'transaction':
      return 'transaction';
    case 'performance':
      return 'index';
    default:
      return 'join';
  }
}
