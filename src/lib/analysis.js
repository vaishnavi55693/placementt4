const SKILL_CATALOG = {
  "Core CS": [
    { name: "DSA", pattern: /\b(dsa|data structures?|algorithms?)\b/i },
    { name: "OOP", pattern: /\b(oop|object[- ]oriented)\b/i },
    { name: "DBMS", pattern: /\bdbms\b/i },
    { name: "OS", pattern: /\b(os|operating systems?)\b/i },
    { name: "Networks", pattern: /\b(networks?|computer networks?)\b/i }
  ],
  Languages: [
    { name: "Java", pattern: /\bjava\b/i },
    { name: "Python", pattern: /\bpython\b/i },
    { name: "JavaScript", pattern: /\bjavascript\b/i },
    { name: "TypeScript", pattern: /\btypescript\b/i },
    { name: "C", pattern: /(^|[^a-zA-Z0-9])(c)([^a-zA-Z0-9]|$)/i },
    { name: "C++", pattern: /\b(c\+\+|cpp)\b/i },
    { name: "C#", pattern: /\b(c#|csharp)\b/i },
    { name: "Go", pattern: /\b(go|golang)\b/i }
  ],
  Web: [
    { name: "React", pattern: /\breact\b/i },
    { name: "Next.js", pattern: /\bnext(\.js)?\b/i },
    { name: "Node.js", pattern: /\bnode(\.js)?\b/i },
    { name: "Express", pattern: /\bexpress\b/i },
    { name: "REST", pattern: /\b(rest|restful)\b/i },
    { name: "GraphQL", pattern: /\bgraphql\b/i }
  ],
  Data: [
    { name: "SQL", pattern: /\bsql\b/i },
    { name: "MongoDB", pattern: /\bmongodb\b/i },
    { name: "PostgreSQL", pattern: /\b(postgresql|postgres)\b/i },
    { name: "MySQL", pattern: /\bmysql\b/i },
    { name: "Redis", pattern: /\bredis\b/i }
  ],
  "Cloud/DevOps": [
    { name: "AWS", pattern: /\baws\b/i },
    { name: "Azure", pattern: /\bazure\b/i },
    { name: "GCP", pattern: /\bgcp\b/i },
    { name: "Docker", pattern: /\bdocker\b/i },
    { name: "Kubernetes", pattern: /\bkubernetes\b/i },
    { name: "CI/CD", pattern: /\b(ci\/cd|cicd)\b/i },
    { name: "Linux", pattern: /\blinux\b/i }
  ],
  Testing: [
    { name: "Selenium", pattern: /\bselenium\b/i },
    { name: "Cypress", pattern: /\bcypress\b/i },
    { name: "Playwright", pattern: /\bplaywright\b/i },
    { name: "JUnit", pattern: /\bjunit\b/i },
    { name: "PyTest", pattern: /\bpytest\b/i }
  ]
};

const QUESTION_BANK = {
  DSA: "How would you optimize search in sorted data?",
  OOP: "How do abstraction and encapsulation reduce system complexity?",
  DBMS: "What is normalization, and when do you denormalize?",
  OS: "How do processes and threads differ in memory behavior?",
  Networks: "What happens across layers when loading a web page?",
  Java: "How does the JVM memory model affect performance tuning?",
  Python: "When would you choose generators over lists in Python?",
  JavaScript: "How do closures impact asynchronous code behavior?",
  TypeScript: "How do union and generic types improve API safety?",
  C: "How do you prevent memory leaks in C programs?",
  "C++": "How does RAII help manage resources in C++?",
  "C#": "How does dependency injection improve testability in C#?",
  Go: "How would you design safe concurrent workers in Go?",
  React: "Explain state management options and when to use each.",
  "Next.js": "When would you use SSR vs static rendering in Next.js?",
  "Node.js": "How do you prevent event-loop blocking in Node.js?",
  Express: "How do middleware chains affect request handling in Express?",
  REST: "How do you design idempotent REST endpoints?",
  GraphQL: "How do you prevent over-fetching and n+1 queries in GraphQL?",
  SQL: "Explain indexing and when it helps.",
  MongoDB: "When should you embed documents versus reference them?",
  PostgreSQL: "Which PostgreSQL features improve data integrity at scale?",
  MySQL: "How do transaction isolation levels affect correctness in MySQL?",
  Redis: "When is Redis a cache versus a primary data structure store?",
  AWS: "How would you secure an AWS app with least privilege?",
  Azure: "How do you design high availability on Azure services?",
  GCP: "Which GCP services fit a containerized web API stack?",
  Docker: "How do you optimize Docker images for size and security?",
  Kubernetes: "How would you debug a crashing pod in Kubernetes?",
  "CI/CD": "What checks should block deployment in a CI/CD pipeline?",
  Linux: "Which Linux commands do you use for production triage?",
  Selenium: "How do you stabilize flaky Selenium tests?",
  Cypress: "How do you mock APIs effectively in Cypress tests?",
  Playwright: "How would you parallelize Playwright suites safely?",
  JUnit: "How do parameterized tests improve JUnit coverage?",
  PyTest: "How do fixtures reduce duplication in PyTest suites?"
};

const BASE_CHECKLIST = {
  round1: [
    "Revise percentages, probability, and logical reasoning sets.",
    "Practice 2 timed aptitude sections with accuracy tracking.",
    "Review language fundamentals and syntax edge-cases.",
    "Prepare concise self-introduction and career summary.",
    "Solve one basic debugging challenge under time limit."
  ],
  round2: [
    "Practice array, string, and hashmap problem patterns.",
    "Solve one medium-level problem with complexity analysis.",
    "Revise DBMS transaction, indexing, and normalization concepts.",
    "Review OS scheduling, memory, and process/thread models.",
    "Revise networking basics: HTTP, DNS, TCP/UDP, and latency."
  ],
  round3: [
    "Map JD stack to your top 2 projects with measurable impact.",
    "Prepare architecture walkthrough for one end-to-end project.",
    "Document trade-offs, failures, and optimizations you handled.",
    "Practice explaining APIs, data flow, and deployment setup.",
    "Prepare 3 behavioral stories linked to technical ownership."
  ],
  round4: [
    "Prepare role-fit narrative aligned to company goals.",
    "Draft responses for strengths, weaknesses, and conflict handling.",
    "Prepare salary/location/flexibility discussion boundaries.",
    "List 5 thoughtful questions to ask manager or HR.",
    "Rehearse closing statement with confidence and clarity."
  ]
};

function dedupe(items) {
  return [...new Set(items)];
}

export function extractSkills(jdText) {
  const grouped = {};

  Object.entries(SKILL_CATALOG).forEach(([category, skills]) => {
    const found = skills.filter((skill) => skill.pattern.test(jdText)).map((skill) => skill.name);
    if (found.length > 0) {
      grouped[category] = dedupe(found);
    }
  });

  if (Object.keys(grouped).length === 0) {
    grouped.General = ["General fresher stack"];
  }

  return grouped;
}

function flattenSkills(extractedSkills) {
  return Object.values(extractedSkills).flat();
}

function includeWhenSkill(skills, targetSkills, item) {
  if (targetSkills.some((skill) => skills.includes(skill))) return item;
  return null;
}

export function buildChecklist(extractedSkills) {
  const skills = flattenSkills(extractedSkills);

  const round1 = dedupe(
    BASE_CHECKLIST.round1.concat([
      includeWhenSkill(skills, ["Python", "Java", "C++", "Go", "JavaScript"], "Do one language-specific basics sprint for interview speed."),
      includeWhenSkill(skills, ["PyTest", "JUnit", "Selenium", "Cypress", "Playwright"], "Revise testing vocabulary for screening and QA rounds.")
    ].filter(Boolean))
  );

  const round2 = dedupe(
    BASE_CHECKLIST.round2.concat([
      includeWhenSkill(skills, ["DSA"], "Solve binary search, two pointers, and DP starter problems."),
      includeWhenSkill(skills, ["SQL", "PostgreSQL", "MySQL", "MongoDB"], "Practice 10 data-model and query optimization questions."),
      includeWhenSkill(skills, ["OOP", "OS", "Networks", "DBMS"], "Prepare quick definitions and real examples for core CS topics.")
    ].filter(Boolean))
  );

  const round3 = dedupe(
    BASE_CHECKLIST.round3.concat([
      includeWhenSkill(skills, ["React", "Next.js"], "Prepare component lifecycle, rendering, and state management explanations."),
      includeWhenSkill(skills, ["Node.js", "Express", "REST", "GraphQL"], "Prepare API design and error-handling walkthroughs from your project."),
      includeWhenSkill(skills, ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "CI/CD", "Linux"], "Explain deployment flow, monitoring, and rollback strategy.")
    ].filter(Boolean))
  );

  const round4 = dedupe(
    BASE_CHECKLIST.round4.concat([
      includeWhenSkill(skills, ["Communication"], "Practice concise STAR responses with measurable outcomes."),
      "Prepare relocation and joining timeline response."
    ].filter(Boolean))
  );

  return {
    "Round 1: Aptitude / Basics": round1.slice(0, 8),
    "Round 2: DSA + Core CS": round2.slice(0, 8),
    "Round 3: Tech interview (projects + stack)": round3.slice(0, 8),
    "Round 4: Managerial / HR": round4.slice(0, 8)
  };
}

export function buildPlan(extractedSkills) {
  const skills = flattenSkills(extractedSkills);
  const frontendFocus = skills.includes("React") || skills.includes("Next.js");
  const backendFocus = skills.includes("Node.js") || skills.includes("Express") || skills.includes("REST") || skills.includes("GraphQL");
  const dataFocus = skills.includes("SQL") || skills.includes("PostgreSQL") || skills.includes("MySQL") || skills.includes("MongoDB");
  const cloudFocus = skills.includes("AWS") || skills.includes("Azure") || skills.includes("GCP") || skills.includes("Docker") || skills.includes("Kubernetes");

  return [
    { day: "Day 1", focus: "Basics + core CS", tasks: ["Revise OOP/OS/DBMS/network fundamentals.", "Create quick-reference notes for weak theory topics."] },
    { day: "Day 2", focus: "Basics + core CS", tasks: ["Solve 20 mixed aptitude questions.", "Practice concise explanations for core CS concepts."] },
    { day: "Day 3", focus: "DSA + coding practice", tasks: ["Solve 3 timed coding problems.", "Review complexity trade-offs for each solution."] },
    { day: "Day 4", focus: "DSA + coding practice", tasks: ["Practice recursion/DP and debugging patterns.", "Re-attempt one previously failed problem set."] },
    {
      day: "Day 5",
      focus: "Project + resume alignment",
      tasks: dedupe([
        "Align resume bullets with JD skills and outcomes.",
        frontendFocus ? "Revise frontend architecture and state decisions from your project." : null,
        backendFocus ? "Revise API contracts, auth flow, and error handling choices." : null,
        dataFocus ? "Review schema design, joins/indexing, and query optimization examples." : null,
        cloudFocus ? "Prepare deployment, CI/CD, and infra reliability walkthrough." : null
      ].filter(Boolean))
    },
    { day: "Day 6", focus: "Mock interview questions", tasks: ["Run one mock technical interview.", "Run one HR/managerial mock and refine answers."] },
    { day: "Day 7", focus: "Revision + weak areas", tasks: ["Revisit mistakes from the week.", "Do final revision of weak topics and confidence set."] }
  ];
}

export function buildQuestions(extractedSkills) {
  const skills = flattenSkills(extractedSkills).filter((skill) => QUESTION_BANK[skill]);
  const chosen = dedupe(skills).map((skill) => QUESTION_BANK[skill]);

  const fallback = [
    "How do you prioritize problems when deadlines are tight?",
    "Describe a project trade-off you made and why.",
    "How do you debug production issues systematically?",
    "What metrics define a successful feature release?",
    "How do you improve code quality in team projects?",
    "How would you explain your strongest project to a non-technical interviewer?",
    "Which part of your resume best matches this role and why?",
    "How do you handle conflicting feedback from reviewers?",
    "What would your 30-60-90 day onboarding plan look like?",
    "What weaknesses are you currently improving and how?"
  ];

  return dedupe(chosen.concat(fallback)).slice(0, 10);
}

export function calculateReadinessScore({ company, role, jdText, extractedSkills }) {
  const hasCompany = Boolean(company?.trim());
  const hasRole = Boolean(role?.trim());
  const hasLongJd = jdText.length > 800;
  const categoryCount = Object.keys(extractedSkills).filter((category) => category !== "General").length;

  let score = 35;
  score += Math.min(categoryCount * 5, 30);
  if (hasCompany) score += 10;
  if (hasRole) score += 10;
  if (hasLongJd) score += 10;

  return Math.min(score, 100);
}

export function runAnalysis({ company, role, jdText }) {
  const extractedSkills = extractSkills(jdText);
  const checklist = buildChecklist(extractedSkills);
  const plan = buildPlan(extractedSkills);
  const questions = buildQuestions(extractedSkills);
  const readinessScore = calculateReadinessScore({ company, role, jdText, extractedSkills });

  return {
    extractedSkills,
    checklist,
    plan,
    questions,
    readinessScore
  };
}
