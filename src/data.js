// All CV content lives here: edit this file to update the portfolio.

export const profile = {
  name: 'Nguyen Le Ngoc Bich',
  role: 'Business Analyst · AI-powered & enterprise software',
  summary:
    'Business Analyst with 2+ years of experience driving end-to-end delivery for AI-powered solutions and enterprise software projects. I bridge stakeholder needs with AI teams through Agile delivery, cross-functional alignment and rigorous business analysis, to ship user-centric AI products.',
  location: 'Ho Chi Minh City, Vietnam',
  email: 'ngocbich.892k1@gmail.com',
  phone: '0348 627 431',
  phoneHref: 'tel:+84348627431',
  linkedin: 'https://www.linkedin.com/in/bich-nguyen-97571328b',
  linkedinLabel: 'linkedin.com/in/bich-nguyen-97571328b',
};

export const figures = [
  ['2+ yrs', 'Business analysis across AI-powered and enterprise software delivery'],
  ['3', 'Core product features released at Gumi Solutions, valued at about 700M VND'],
  ['80%', 'Less manual data entry after automating bank statement integration with Odoo ERP'],
  ['815', 'TOEIC score out of 990: professional working English'],
];

// start / end are [year, monthIndex 0–11]; end: null means "Present"
export const jobs = [
  {
    company: 'Construction Corporation No. 1 – JSC',
    position: 'Business Analyst',
    when: 'June 2026 – Present',
    start: [2026, 5],
    end: null,
    tags: ['AI / LLM', 'OCR', 'BPMN', 'REST API', 'UAT'],
    points: [
      ['End-to-end business & system analysis', 'Led stakeholder workshops to analyze complex construction cost estimation workflows and pain points, identifying opportunities for 0-to-1 AI-driven automation and process standardization.'],
      ['Functional & system specification', 'Translated business requirements into comprehensive BRD, User Stories and Acceptance Criteria, supported by As-Is/To-Be BPMN diagrams, Use Cases, sequence/state flows and Figma wireframes.'],
      ['AI response flow, logic & exception handling', 'Designed end-to-end AI interaction and response workflows (intent handling, context structuring, validation, and fallback/escalation paths); specified system input/output data structures, edge-case exception handling and human-in-the-loop review mechanisms.'],
      ['Data & knowledge structuring (OCR & LLM chunking)', 'Collaborated with AI/Data Engineers to define OCR extraction rules for construction drawings and documents, LLM document chunking strategies, and mapping rules for integrating construction standards, cost norms and material price data.'],
      ['Cross-functional alignment & AI UAT validation', 'Aligned with Product Owners, UI/UX Designers and AI Engineers to clarify business logic, validate REST API / JSON contracts and manage backlog iterations; designed test scenarios, sample datasets and UAT criteria to validate AI outputs against domain rules and minimize hallucinations and context errors.'],
    ],
  },
  {
    company: 'Gumi Solutions Limited Company',
    position: 'Business Analyst',
    when: 'March 2025 – June 2026',
    start: [2025, 2],
    end: [2026, 5],
    tags: ['Web apps', 'Agile / Scrum', 'BRD / SRS', 'Figma', 'Jira'],
    points: [
      ['End-to-end product delivery', 'Led the full software development lifecycle for web applications covering employee health, nutrition, meal booking, health reports, dynamic forms and personalized recommendations, releasing 3 core product features valued at ~700M VND.'],
      ['BA artifacts & backlog management', 'Translated business objectives into product roadmap, BRD/SRS documentation, User Stories, Acceptance Criteria and Figma wireframes; managed and prioritized product backlogs.'],
      ['Technical alignment & UAT', 'Worked closely with Developers, QA/QC and UI/UX teams to clarify processing flows, database structures and API specifications; planned and executed UAT and release sign-offs.'],
      ['Agile/Scrum & data-driven optimization', 'Facilitated Scrum ceremonies (sprint planning, daily stand-ups, sprint reviews, retrospectives) and analyzed user feedback and usage data to continuously enhance workflow efficiency and UX.'],
    ],
  },
  {
    company: 'Mat Bao BPO JSC',
    position: 'Project Accountant (ERP & System Integration)',
    when: 'March 2023 – April 2024',
    start: [2023, 2],
    end: [2024, 3],
    tags: ['Odoo ERP', 'Gap analysis', 'Data mapping', 'Change management'],
    points: [
      ['ERP payment workflow digitalization', 'Partnered with Accounting, Operations and IT teams to conduct Gap Analysis on manual paper-based payment approval workflows, gathering requirements and driving the end-to-end transition to a centralized digital ERP system.'],
      ['System integration & automation', 'Defined business rules and data mapping requirements for automated bank statement integration with Odoo ERP, reducing manual data entry effort by 80% and eliminating reconciliation discrepancies.'],
      ['UAT, deployment & change management', 'Executed UAT test cases, defect validation, deployment support and end-user training across Finance, Procurement, Payment Processing and Sales Order Management modules.'],
    ],
  },
];

export const skills = [
  ['Business analysis & modeling', ['Requirement elicitation & management', 'As-Is / To-Be process modeling (BPMN/UML)', 'Sequence & state specifications', 'Gap analysis', 'BRD', 'SRS / FRD', 'User Stories', 'Use Cases', 'Acceptance Criteria']],
  ['Technical & integration', ['Database fundamentals', 'SQL (PostgreSQL)', 'REST API', 'JSON', 'Client-server architecture', 'System input/output data structures', 'API contracts & data mapping', 'Python (data preprocessing & matching logic)', 'Postman', 'Swagger']],
  ['AI & intelligent automation', ['OCR & technical document processing', 'LLM document chunking', 'Domain knowledge structuring', 'Human-in-the-loop validation']],
  ['Tools & project management', ['Agile / Scrum', 'Jira', 'Confluence', 'Figma', 'Draw.io', 'Notion', 'UAT coordination', 'Backlog prioritization', 'Sprint planning & retrospectives', 'Odoo ERP', 'SAP ERP', 'Power BI']],
  ['Languages', ['English: TOEIC 815/990, professional working proficiency; fluent in reading technical documentation']],
];

export const education = [
  ['Bachelor of Finance and Marketing', 'Ho Chi Minh City University of Finance and Marketing', '10/2019 – 03/2023'],
  ['Postman API Fundamentals Student Expert', '', '11/2025'],
  ['SAP ERP Essential Training', '', '11/2025'],
  ['Data Science Specialization', 'TTTH HCMUS', '03/2025 – 08/2025'],
  ['Business Analysis Essentials', 'Hai Lua Course', '02/2025 – 04/2025'],
  ['Business Analysis Fundamental', 'Coursera', '10/2024 – 12/2024'],
];
