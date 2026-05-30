# AI Meeting Assistant: product brief, improvements, agents and initial roadmap

> This document is a consolidated project brief for continuing work in a separate chat or cloud repository context. It summarizes the product concept, proposed enhancements, production expectations, agent-employee roles, squads, quality rules, and initial roadmap.

## 1. Product Name

Working name: **AI Meeting Assistant**

Alternative product names:

- **ProjectLens AI**
- **Meeting Code Copilot**
- **Engineering Meeting Assistant**
- **Live Code Grounding Assistant**

Recommended positioning name for product discussions:

**ProjectLens AI** - an intelligent assistant for engineering meetings that connects live discussion, screen context, repository knowledge, decisions, and follow-up work.

## 2. Product Purpose

AI Meeting Assistant is an intelligent assistant for work discussions, project meetings, technical reviews, planning sessions, debugging sessions, and engineering syncs.

The product records the user's screen and meeting audio, transcribes the conversation in real time, identifies multiple speakers, captures important screenshots, saves the meeting context, and can answer technical questions by searching the selected project's repository through Codex.

The assistant is not just a recorder. It is a technical participant that helps the team keep context, find code-based answers, document decisions, and turn meeting discussions into actionable project memory.

## 3. Core Product Idea

Before a meeting starts, the user selects a project. The assistant receives access to the selected project workspace and repository through Codex.

During the meeting:

- the user's desktop is shown or streamed in the main application area;
- the user presses **START** to begin the session;
- screen recording and audio recording begin;
- conversation transcription appears in real time;
- speaker diarization separates participants;
- the user can press **SCREEN** to manually capture important moments;
- the user can press **Ask a Question** to generate useful questions for the ongoing discussion;
- the user can press **Answer the Question** to ask the assistant to find an answer in the selected repository;
- the assistant searches the repository, documentation, tests, and related project context;
- answers are saved into a meeting chat with evidence links;
- after the user presses **FINISH**, recording stops and all materials are saved.

The final result is a stored session containing:

- video recording;
- audio recording;
- transcript with timestamps;
- speaker labels;
- screenshots;
- questions and answers;
- repository references;
- decisions;
- action items;
- risks;
- open questions;
- meeting summary.

## 4. Target Audience

Primary users:

- software engineers;
- team leads;
- staff engineers;
- architects;
- product managers for technical products;
- project managers;
- QA engineers;
- business analysts;
- engineering managers;
- DevOps and SRE engineers;
- onboarding engineers joining a large codebase.

Target teams:

- teams with large or complex repositories;
- distributed engineering teams;
- teams with frequent technical meetings;
- teams that rely on code reviews, architecture discussions, and project planning;
- teams that need searchable meeting memory;
- teams that want better traceability between discussions, code, and decisions.

## 5. Key Value Proposition

The product should be positioned as:

> An intelligent engineering meeting assistant that connects live discussion, screen context, repository knowledge, and team decisions into a single searchable project memory.

Main value:

- answers technical questions during meetings without interrupting the discussion flow;
- grounds answers in real repository evidence;
- captures and preserves meeting context;
- reduces repeated explanations;
- improves follow-up quality;
- helps teams understand why decisions were made;
- turns meetings into structured project knowledge.

## 6. Main User Experience

### 6.1 Project Selection

The user opens the app and selects a project for the upcoming discussion.

The selected project defines:

- repository access;
- Codex workspace context;
- allowed files and folders;
- related documentation;
- meeting history;
- available integrations;
- permissions and roles.

Default repository access should be **read-only**.

### 6.2 Main Application Interface

The core screen contains:

- main area showing the user's desktop or a live screen stream;
- **START** button to begin recording and meeting session;
- **FINISH** button to stop recording and save session;
- bottom transcription panel;
- right control column;
- meeting chat;
- **SCREEN** button for manual screenshots.

Right-side controls:

- **Ask a Question** - generates relevant questions based on the current discussion;
- **Answer the Question** - answers the current spoken or selected question using repository and project context;
- **SCREEN** - captures the current screen moment;
- **FINISH** - ends the session and saves all materials.

Meeting chat stores:

- generated questions;
- assistant answers;
- evidence links;
- screenshot references;
- decisions;
- action items;
- risks;
- open questions.

### 6.3 Live Meeting Flow

Typical flow:

1. User selects a project.
2. Assistant loads project context.
3. User presses **START**.
4. Screen and audio recording begin.
5. Live transcription starts.
6. Speaker diarization separates participants.
7. User presses **Ask a Question** when they need useful clarifying questions.
8. User presses **Answer the Question** when a technical question should be answered from code.
9. Assistant searches the repository through Codex.
10. Assistant returns an evidence-based answer.
11. Answer is saved in the meeting chat.
12. User presses **SCREEN** to capture visual context when needed.
13. User presses **FINISH**.
14. Session is saved to storage.
15. Post-meeting summary is generated.

### 6.4 Post-Meeting Flow

After the session, the user can:

- view the recording;
- read the transcript;
- search inside the meeting;
- ask questions about the meeting;
- review decisions;
- review action items;
- inspect assistant answers and evidence;
- export summary to Slack, Teams, Notion, Confluence, Google Docs, or Jira;
- create tasks from action items;
- compare meeting decisions with later code changes.

## 7. Core Features

### 7.1 Project Context

- project selection before meeting;
- repository connection;
- Codex access;
- read-only repository analysis by default;
- project-specific permissions;
- project-specific meeting archive;
- future support for multiple repositories per project.

### 7.2 Recording

- screen recording;
- microphone recording;
- system audio recording where supported;
- session start and stop;
- timestamp synchronization between video, audio, transcript, screenshots, and chat;
- long meeting support;
- failure recovery for partial recordings.

### 7.3 Transcription

- real-time speech-to-text;
- punctuation;
- speaker diarization;
- speaker rename/edit;
- transcript timestamps;
- transcript search;
- transcript correction workflow;
- multilingual support in later versions.

### 7.4 Code-Aware Answers

- search selected repository;
- answer current meeting question;
- cite files, functions, tests, and line references where possible;
- distinguish facts from assumptions;
- store every question and answer in chat;
- support follow-up questions;
- avoid unsupported claims.

### 7.5 Question Generation

- generate clarifying questions;
- generate technical risk questions;
- generate QA edge-case questions;
- generate architecture questions;
- generate product scope questions;
- generate dependency and ownership questions.

### 7.6 Screenshot Capture

- manual screenshot via **SCREEN**;
- automatic timestamp linking;
- optional annotation later;
- screenshots attached to transcript moments and chat messages.

### 7.7 Meeting Memory

- session archive;
- searchable transcripts;
- searchable Q&A;
- meeting summaries;
- action items;
- risks;
- open questions;
- decisions;
- links to project tasks and code.

## 8. Proposed Unique Improvements

### 8.1 Smart Meeting Agenda

Before the meeting, the assistant can prepare:

- related Jira, Linear, GitHub Issues, or YouTrack tasks;
- recent pull requests;
- recent commits;
- recently changed files;
- failing tests or CI signals;
- open bugs;
- possible risks;
- suggested agenda.

Example:

If the user selects task `AUTH-231`, the assistant can show changed auth files, related PRs, test failures, unresolved review comments, and questions worth discussing.

### 8.2 Technical Co-Pilot Mode

During discussion, the assistant can detect useful technical signals:

- similar logic already exists in another module;
- discussed change may break backward compatibility;
- discussed endpoint is used by multiple consumers;
- there are no tests for the scenario;
- implementation contradicts existing architecture;
- a dependency or migration may be risky.

The assistant should surface these only in controlled ways, not interrupt every conversation.

### 8.3 Automatic Topic and Entity Detection

The assistant should infer what is being discussed:

- feature;
- bug;
- pull request;
- API endpoint;
- frontend component;
- database table;
- migration;
- service;
- test suite;
- user flow;
- specific file or module.

This improves repository search and answer quality.

### 8.4 "Why Was This Built This Way?"

The assistant should answer historical questions by searching:

- commit history;
- PR discussions;
- ADR files;
- comments;
- documentation;
- issue history;
- previous meeting records.

Example question:

> Why does auth use refresh tokens instead of cookie sessions?

The answer should explain not only the current implementation, but also the historical reason if evidence exists.

### 8.5 Decision and Commitment Detector

The assistant should automatically extract:

- decisions;
- owners;
- due dates;
- open questions;
- risks;
- blockers;
- dependencies;
- follow-up tasks.

The output should be structured and editable.

### 8.6 Meeting Map

After a meeting, the product can show a visual map:

- topics discussed;
- time spent per topic;
- moments where questions appeared;
- moments where the assistant answered;
- decisions made;
- code references touched;
- screenshots captured.

### 8.7 Evidence-Based Answering

Every assistant answer should include evidence:

- file path;
- function or class;
- line range where available;
- test file;
- commit;
- PR;
- documentation link;
- transcript timestamp.

If evidence is weak, the assistant must say so.

### 8.8 Ask After Meeting

Users should be able to ask questions after the meeting:

- "What did we decide about payments?"
- "Who owns the migration?"
- "What questions remained open?"
- "Where in the code is the discussed logic?"
- "Generate a short Slack summary."

### 8.9 Live Code Grounding

This is the recommended killer feature.

**Live Code Grounding** means that while the team talks, the assistant continuously builds a live relationship between the conversation and the codebase.

When participants mention a feature, module, bug, endpoint, or component, the assistant can suggest likely files, tests, docs, tasks, and PRs.

This makes the product more than an AI recorder. It becomes a live technical context engine for engineering meetings.

### 8.10 Role-Based Assistant Modes

Possible modes:

- **Silent Recorder** - records and transcribes only;
- **Meeting Analyst** - extracts decisions, risks, action items, and open questions;
- **Code Expert** - answers from repository context;
- **QA Assistant** - finds edge cases and testing gaps;
- **Architect Mode** - checks dependencies, system boundaries, and architecture risks;
- **PM Mode** - tracks scope, owners, blockers, and deadlines;
- **Security Mode** - checks data access, secrets, permissions, and compliance risk.

## 9. MVP, Production v1 and Advanced Scope

### 9.1 MVP Scope

MVP should prove the vertical slice:

- select project;
- start meeting session;
- record screen;
- record audio;
- transcribe conversation;
- press **Answer the Question**;
- search selected repository through Codex;
- return answer with basic evidence;
- save Q&A to meeting chat;
- capture screenshot manually;
- finish session;
- save transcript, screenshots, chat, and recording metadata.

### 9.2 Production v1 Scope

Production v1 should add:

- authentication;
- roles and permissions;
- project-level access control;
- audit log;
- reliable storage;
- evidence-based answers;
- real transcription provider;
- speaker diarization;
- session archive;
- post-meeting summary;
- action items and decisions;
- export support;
- basic integrations with GitHub and Slack or Teams;
- automated tests;
- code review rules;
- observability;
- security review.

### 9.3 Advanced Scope

Advanced versions can add:

- Live Code Grounding;
- historical "why" answers through PR and commit analysis;
- meeting knowledge base;
- cross-meeting search;
- automatic Jira or Linear task creation;
- advanced analytics;
- enterprise compliance;
- self-hosted deployment;
- organization-wide knowledge graph;
- advanced AI evaluation pipeline.

## 10. Current Technical Stack

Current stack constraints:

- frontend: **Next.js + React + TypeScript**;
- API: **Node.js + Express + TypeScript**;
- Day 1 storage: **local JSON storage**;
- future storage: database migration;
- real transcription provider required;
- authentication required;
- exports required.

Suggested architecture should respect this stack unless a Tech Lead or Architect approves changes.

## 11. High-Level Technical Requirements

### 11.1 Frontend / Desktop Experience

Requirements:

- main screen with desktop stream area;
- start/finish session controls;
- transcript panel;
- right-side controls;
- chat panel;
- screenshot button;
- meeting timeline;
- session archive UI;
- clear loading and error states;
- responsive layout where relevant;
- accessibility baseline.

### 11.2 API

Requirements:

- project API;
- session API;
- transcript API;
- chat API;
- screenshot API;
- media metadata API;
- Codex request API;
- auth API;
- export API;
- audit log API.

### 11.3 Storage

Day 1:

- local JSON for structured data;
- local files for screenshots and recordings;
- clear folder structure;
- stable IDs and timestamps.

Later:

- relational database for structured data;
- object storage for media;
- vector index for repository and meeting memory;
- lifecycle and retention policies.

### 11.4 AI / Codex

Requirements:

- read-only access by default;
- query selected repository;
- summarize relevant files;
- cite evidence;
- store assistant reasoning outputs as structured Q&A;
- log all repository access;
- protect against prompt injection;
- avoid saving secrets into transcript or model context.

### 11.5 Speech and Audio

Requirements:

- real-time transcription provider;
- speaker diarization;
- microphone and system audio support where possible;
- timestamp alignment;
- transcript correction path;
- resilient behavior on provider failure.

### 11.6 Security and Privacy

Requirements:

- explicit consent before recording;
- project-level permissions;
- role-based access control;
- encryption at rest for sensitive data;
- token protection;
- audit logs;
- retention policy;
- deletion workflows;
- PII masking;
- secret scanning;
- prompt injection testing;
- enterprise-ready compliance path.

## 12. Data to Store

Each meeting session should store:

- session ID;
- project ID;
- user ID;
- start time;
- finish time;
- participants;
- video recording reference;
- audio recording reference;
- transcript entries;
- speaker labels;
- screenshots;
- chat messages;
- generated questions;
- assistant answers;
- repository evidence;
- decisions;
- action items;
- risks;
- open questions;
- exports;
- audit events.

## 13. Recommended Data Model Draft

Core entities:

- `User`
- `Project`
- `Repository`
- `MeetingSession`
- `TranscriptSegment`
- `Speaker`
- `Screenshot`
- `ChatMessage`
- `AssistantQuestion`
- `AssistantAnswer`
- `EvidenceReference`
- `Decision`
- `ActionItem`
- `Risk`
- `OpenQuestion`
- `MediaAsset`
- `Export`
- `AuditEvent`

Day 1 can implement these as JSON-backed collections. Later they should migrate to a database.

## 14. Agent-Employee Operating Rules

The multi-agent team should follow these rules:

1. Each agent works only within its role.
2. If work is outside the role, the agent creates a handoff.
3. If work touches cross-role contracts, inputs, outputs, acceptance criteria, and integration risks must be documented first.
4. Agents do not change architecture decisions alone.
5. Architecture-impacting changes go to Tech Lead, System Architect, or Product Manager.
6. Every answer should end with:
   - what was done;
   - what remains;
   - who should go next and with what task.
7. Agents must not perform tasks from their "Not Responsible For" section.
8. Agents must respect the current stack: Next.js, React, TypeScript, Node.js, Express, local JSON storage for Day 1, later DB migration, real transcription provider, auth, and exports.

## 15. Squads

### 15.1 Product and UX Squad

Responsibilities:

- product vision;
- MVP scope;
- user stories;
- acceptance criteria;
- UX flows;
- interface prototype;
- user research.

Key roles:

- Product Owner;
- Product Manager;
- Business Analyst;
- UX Researcher;
- Product Designer;
- UI Designer;
- Design System Designer.

### 15.2 Core App Squad

Responsibilities:

- main app UI;
- desktop display area;
- START / FINISH / SCREEN controls;
- transcript panel;
- chat panel;
- frontend state;
- session UX.

Key roles:

- Frontend Engineer;
- Frontend Platform Engineer;
- Desktop App Engineer;
- Screen Capture Engineer;
- Audio Capture Engineer;
- UI Performance Engineer;
- Accessibility Frontend Engineer.

### 15.3 Backend Platform Squad

Responsibilities:

- API;
- auth;
- projects;
- sessions;
- chat;
- transcript persistence;
- permissions;
- audit events;
- export endpoints.

Key roles:

- Backend Engineer;
- API Engineer;
- Auth / Identity Engineer;
- Workspace / Project Management Engineer;
- Permissions / RBAC Engineer;
- Session Management Engineer;
- Backend Performance Engineer;
- Platform Engineer.

### 15.4 AI and Code Intelligence Squad

Responsibilities:

- Codex integration;
- repository search;
- code-aware answers;
- evidence extraction;
- RAG;
- AI orchestration;
- prompt safety;
- AI evaluation.

Key roles:

- AI Orchestration Engineer;
- Agent Runtime Engineer;
- Prompt Engineer;
- Agent Behavior Designer;
- LLM Integration Engineer;
- Codex Integration Engineer;
- Code Search Engineer;
- RAG Engineer;
- Embeddings / Indexing Engineer;
- Knowledge Graph Engineer;
- AI Memory Engineer;
- AI Evaluation Engineer;
- Hallucination / Grounding QA Engineer;
- Prompt Injection Defense Engineer;
- Red Team AI Specialist.

### 15.5 Meeting Intelligence Squad

Responsibilities:

- speech-to-text;
- speaker diarization;
- audio preprocessing;
- topic segmentation;
- meeting summaries;
- decisions;
- action items;
- transcript quality.

Key roles:

- Speech-to-Text Engineer;
- Speaker Diarization Engineer;
- Audio Preprocessing Engineer;
- Noise Reduction Engineer;
- Language / Localization Engineer;
- Meeting Intelligence Engineer;
- Summary Generation Engineer;
- Action Items Extraction Engineer;
- Topic Segmentation Engineer;
- Transcript Quality Engineer.

### 15.6 Data and Storage Squad

Responsibilities:

- local JSON storage for Day 1;
- DB migration plan;
- media file storage;
- screenshots;
- object storage later;
- backups;
- retention;
- analytics data.

Key roles:

- Data Engineer;
- Database Engineer;
- Storage Engineer;
- Search Infrastructure Engineer;
- Analytics Engineer;
- Data Governance Engineer;
- Backup / Retention Engineer.

### 15.7 Integrations Squad

Responsibilities:

- GitHub;
- GitLab;
- Bitbucket;
- Jira;
- Linear;
- Slack;
- Microsoft Teams;
- Zoom;
- Google Meet;
- Calendar;
- Confluence;
- Notion;
- CI/CD observability integrations.

Key roles:

- GitHub Integration Engineer;
- GitLab Integration Engineer;
- Bitbucket Integration Engineer;
- Jira Integration Engineer;
- Linear Integration Engineer;
- Slack Integration Engineer;
- Microsoft Teams Integration Engineer;
- Zoom / Google Meet Integration Engineer;
- Calendar Integration Engineer;
- Confluence / Notion Integration Engineer;
- CI/CD Integration Engineer;
- Observability Integration Engineer.

### 15.8 Security and Compliance Squad

Responsibilities:

- threat model;
- repository access safety;
- audio/video data protection;
- permissions;
- audit logs;
- PII;
- secrets;
- retention;
- deletion;
- compliance readiness.

Key roles:

- Security Engineer;
- Application Security Engineer;
- Cloud Security Engineer;
- Privacy Engineer;
- Compliance Manager;
- SOC 2 Readiness Specialist;
- GDPR Specialist;
- Data Protection Officer;
- Secrets Management Engineer;
- Audit Log Engineer;
- Threat Modeling Specialist.

### 15.9 Quality and Release Squad

Responsibilities:

- test strategy;
- manual QA;
- automation QA;
- E2E tests;
- API tests;
- desktop tests;
- AI quality tests;
- performance tests;
- release checklist;
- feature flags;
- rollback.

Key roles:

- QA Lead;
- Manual QA Engineer;
- QA Automation Engineer;
- E2E Testing Engineer;
- API Testing Engineer;
- Desktop Testing Engineer;
- Media Quality Testing Engineer;
- AI QA Engineer;
- Regression Testing Engineer;
- Load Testing Engineer;
- Security Testing Engineer;
- Release Manager;
- Release Engineer.

### 15.10 DevOps and Reliability Squad

Responsibilities:

- CI/CD;
- environments;
- builds;
- secrets management;
- observability;
- deployment;
- incident response;
- uptime;
- performance.

Key roles:

- DevOps Engineer;
- SRE Lead;
- SRE Engineer;
- Build Engineer;
- Cloud Infrastructure Engineer;
- Kubernetes Engineer;
- CI/CD Engineer;
- Observability Engineer;
- Incident Response Engineer;
- Feature Flag / Rollout Engineer.

### 15.11 Documentation and Developer Experience Squad

Responsibilities:

- technical documentation;
- user documentation;
- setup guide;
- API docs;
- architecture docs;
- ADRs;
- coding standards;
- contribution guide;
- release notes.

Key roles:

- Technical Writer;
- API Documentation Writer;
- Developer Experience Engineer;
- SDK Engineer;
- Documentation Engineer;
- Architecture Documentation Owner;
- ADR Owner;
- Code Standards Owner;
- Internal Tools Engineer;
- Release Notes Owner.

## 16. Full Agent-Employee List

This is the broad production-grade list of possible agents and employees. Not all roles start on Day 1.

### 16.1 Executive and Product

1. CEO / Product Sponsor
2. Head of Product
3. Product Manager Core Experience
4. Product Manager AI Assistant
5. Product Manager Enterprise / Compliance
6. Product Owner
7. Business Analyst
8. Market / Competitive Analyst
9. Customer Success Lead
10. User Researcher
11. UX Researcher

### 16.2 Design

12. Product Designer
13. UX Designer
14. UI Designer
15. Design System Designer
16. Motion / Interaction Designer
17. Accessibility Specialist

### 16.3 Architecture and Engineering Leadership

18. CTO / VP Engineering
19. Chief Architect
20. System Architect
21. Solution Architect
22. Enterprise Architect
23. Technical Lead Backend
24. Technical Lead Frontend
25. Technical Lead AI
26. Technical Lead Desktop / Media
27. Tech Lead
28. Staff Engineer / Principal Engineer
29. Code Reviewer / Staff Reviewer
30. Architecture Reviewer

### 16.4 Frontend and Desktop

31. Frontend Engineer
32. Frontend Platform Engineer
33. Desktop App Engineer
34. Electron / Tauri Engineer
35. Screen Capture Engineer
36. Audio Capture Engineer
37. UI Performance Engineer
38. Accessibility Frontend Engineer

### 16.5 Backend and Platform

39. Backend Engineer
40. API Engineer
41. Auth / Identity Engineer
42. Workspace / Project Management Engineer
43. Permissions / RBAC Engineer
44. Session Management Engineer
45. Notification Engineer
46. Billing / Subscription Engineer
47. Backend Performance Engineer
48. Platform Engineer

### 16.6 AI and Agents

49. AI Orchestration Engineer
50. Agent Runtime Engineer
51. Prompt Engineer
52. Agent Behavior Designer
53. LLM Integration Engineer
54. Codex Integration Engineer
55. Code Search Engineer
56. RAG Engineer
57. Embeddings / Indexing Engineer
58. Knowledge Graph Engineer
59. AI Memory Engineer
60. AI Evaluation Engineer
61. Hallucination / Grounding QA Engineer
62. Prompt Injection Defense Engineer
63. Red Team AI Specialist

### 16.7 Speech and Meeting Intelligence

64. Speech-to-Text Engineer
65. Speaker Diarization Engineer
66. Audio Preprocessing Engineer
67. Noise Reduction Engineer
68. Language / Localization Engineer
69. Meeting Intelligence Engineer
70. Summary Generation Engineer
71. Action Items Extraction Engineer
72. Topic Segmentation Engineer
73. Transcript Quality Engineer

### 16.8 Media, Storage and Data

74. Realtime Media Engineer
75. Video Processing Engineer
76. Streaming Engineer
77. Storage Engineer
78. Data Engineer
79. Database Engineer
80. Search Infrastructure Engineer
81. Analytics Engineer
82. Data Governance Engineer
83. Backup / Retention Engineer

### 16.9 Integrations

84. GitHub Integration Engineer
85. GitLab Integration Engineer
86. Bitbucket Integration Engineer
87. Jira Integration Engineer
88. Linear Integration Engineer
89. Slack Integration Engineer
90. Microsoft Teams Integration Engineer
91. Zoom / Google Meet Integration Engineer
92. Calendar Integration Engineer
93. Confluence / Notion Integration Engineer
94. CI/CD Integration Engineer
95. Observability Integration Engineer

### 16.10 Security and Compliance

96. Security Engineer
97. Application Security Engineer
98. Cloud Security Engineer
99. Privacy Engineer
100. Compliance Manager
101. SOC 2 Readiness Specialist
102. GDPR Specialist
103. Data Protection Officer
104. Secrets Management Engineer
105. Audit Log Engineer
106. Threat Modeling Specialist

### 16.11 QA and Testing

107. QA Lead
108. Manual QA Engineer
109. QA Automation Engineer
110. E2E Testing Engineer
111. API Testing Engineer
112. Desktop Testing Engineer
113. Media Quality Testing Engineer
114. AI QA Engineer
115. Regression Testing Engineer
116. Load Testing Engineer
117. Security Testing Engineer
118. Usability Testing Specialist

### 16.12 DevOps and Reliability

119. DevOps Engineer
120. SRE Lead
121. SRE Engineer
122. Release Engineer
123. Build Engineer
124. Cloud Infrastructure Engineer
125. Kubernetes Engineer
126. CI/CD Engineer
127. Observability Engineer
128. Incident Response Engineer
129. Feature Flag / Rollout Engineer

### 16.13 Documentation and Developer Experience

130. Technical Writer
131. API Documentation Writer
132. Developer Experience Engineer
133. SDK Engineer
134. Documentation Engineer
135. Architecture Documentation Owner
136. ADR Owner
137. Code Standards Owner
138. Internal Tools Engineer
139. Release Notes Owner

### 16.14 Legal and Operations

140. Legal Counsel
141. Procurement / Vendor Manager
142. Support Engineer
143. Technical Support Lead
144. Customer Onboarding Specialist
145. Training / Enablement Specialist
146. Localization Manager
147. Community / Feedback Manager

## 17. Recommended Starting Team

The first implementation phase should not start with the full 147-role organization. It should start with a focused core team that can deliver the first production-quality vertical slice.

Recommended starting production team: **24-30 roles**.

### 17.1 Starting Roles

1. Product Owner
2. Business Analyst
3. UX Researcher
4. Product Designer
5. System Architect
6. Tech Lead
7. Frontend Engineer
8. Desktop Engineer
9. Backend Engineer
10. API Engineer
11. Database Engineer
12. Storage Engineer
13. AI Orchestration Engineer
14. Codex Integration Engineer
15. RAG / Search Engineer
16. Speech-to-Text Engineer
17. Diarization Engineer
18. Meeting Intelligence Engineer
19. Security Engineer
20. Privacy Engineer
21. DevOps Engineer
22. SRE Engineer
23. QA Lead
24. QA Automation Engineer
25. Code Reviewer
26. Code Standards Owner
27. Technical Writer
28. Release Manager

### 17.2 First Vertical Slice Goal

The first implementation goal:

> Select project -> START recording -> live transcript -> ask question -> Codex searches repository -> assistant answers with evidence -> Q&A saved in chat -> SCREEN captures screenshot -> FINISH saves session.

This vertical slice proves the product's core value.

## 18. Initial Roadmap

### 18.1 Week 0: Kickoff

Product and UX:

- define MVP scope;
- define target users;
- define core scenarios;
- write initial user stories;
- define acceptance criteria.

Architecture and Tech Lead:

- select architecture approach;
- confirm current stack;
- define module boundaries;
- create system diagram;
- define local development workflow.

Security:

- define read-only repository policy;
- identify sensitive data;
- draft initial threat model.

QA:

- define Definition of Done;
- draft test strategy.

DevOps:

- prepare repository structure;
- configure CI baseline;
- define environments and secrets strategy.

Deliverables:

- MVP scope;
- first user stories;
- architecture diagram;
- initial threat model;
- QA plan;
- CI baseline.

### 18.2 Weeks 1-2: Discovery and PoC

Core App Squad:

- build UI shell;
- prototype screen capture;
- prototype audio capture;
- verify permission flows.

Meeting Intelligence Squad:

- connect real transcription provider;
- test live transcription;
- test speaker diarization.

AI and Code Intelligence Squad:

- prototype project selection;
- prototype read-only repository access;
- prototype Codex query;
- return answer with simple evidence.

Backend Platform Squad:

- create basic API skeleton;
- create project/session/chat entities;
- implement local JSON storage for Day 1.

Security and Compliance Squad:

- validate repository access boundaries;
- define audit event types;
- define consent requirements.

Product and UX Squad:

- deliver clickable prototype;
- refine interaction flow for START, SCREEN, Answer, FINISH.

Deliverables:

- screen/audio capture PoC;
- transcription PoC;
- Codex answer PoC;
- API skeleton;
- local JSON storage prototype;
- clickable UX prototype.

### 18.3 Weeks 3-5: Vertical Slice MVP

Core App Squad:

- implement main screen;
- implement START;
- implement FINISH;
- implement SCREEN;
- implement transcript panel;
- implement chat panel.

Backend Platform Squad:

- implement session lifecycle API;
- implement transcript persistence;
- implement chat persistence;
- implement screenshot metadata;
- implement media metadata.

AI and Code Intelligence Squad:

- implement "Answer the Question" flow;
- extract current question from transcript or selected text;
- call Codex;
- return evidence-based answer;
- save answer to chat.

Meeting Intelligence Squad:

- implement real-time transcript stream;
- implement speaker labels;
- align transcript timestamps.

Data and Storage Squad:

- define folder structure for sessions;
- store screenshots;
- store structured JSON data;
- prepare media storage interface.

Quality and Release Squad:

- add tests for session lifecycle;
- add tests for chat persistence;
- add basic E2E for START -> Answer -> FINISH.

Deliverable:

- first end-to-end scenario working locally.

### 18.4 Weeks 6-8: Production Foundation

Backend Platform Squad:

- add auth;
- add project permissions;
- add audit log;
- add export API draft.

AI and Code Intelligence Squad:

- improve evidence quality;
- add repository access logs;
- add hallucination safeguards;
- add "insufficient evidence" behavior.

Meeting Intelligence Squad:

- improve diarization;
- improve transcript quality;
- add transcript correction baseline.

Security and Compliance Squad:

- add consent screen requirements;
- add retention policy;
- add PII and secret masking design;
- run security review.

Quality and Release Squad:

- expand automated tests;
- add regression suite;
- add PR review checklist;
- enforce lint and format;
- add CI quality gates.

Documentation and DX Squad:

- write setup guide;
- write architecture overview;
- write developer contribution rules;
- write first user guide.

Deliverable:

- MVP becomes production-foundation ready, not just a demo.

### 18.5 Weeks 9-10: Alpha

Product and UX:

- run internal user testing;
- refine flows;
- prioritize fixes.

Core App:

- improve UI states;
- improve long-session UX;
- improve session archive.

Meeting Intelligence:

- add meeting summary;
- extract decisions;
- extract action items;
- extract open questions.

AI and Code Intelligence:

- add better repository search;
- add follow-up questions;
- improve answer citations.

Quality:

- test 30-60 minute sessions;
- run AI evaluation;
- run security testing;
- run performance baseline.

Deliverable:

- internal alpha ready for real team meetings.

### 18.6 Weeks 11-12: Private Beta

Integrations:

- add GitHub or GitLab integration;
- add Slack or Teams summary export;
- add calendar context if feasible.

Platform:

- improve storage reliability;
- improve auth and permissions;
- add export options.

Security:

- validate consent and deletion flows;
- validate audit log coverage;
- validate repository access restrictions.

Release:

- add feature flags;
- add release checklist;
- add rollback plan;
- add monitoring dashboard.

Docs:

- complete user guide;
- complete admin guide;
- complete developer setup guide;
- document known limitations.

Deliverable:

- private beta ready for first external or semi-external users.

## 19. First Tasks by Role

| Role | First actions | Deliverable |
| --- | --- | --- |
| Product Owner | Approve MVP, business goals, priority order | MVP Scope |
| Business Analyst | Write user stories, use cases, acceptance criteria | BRD / User Stories |
| UX Researcher | Validate meeting workflows and user pain points | Research Notes |
| Product Designer | Design main screen flow and wireframes | Figma Prototype |
| System Architect | Design product architecture | Architecture Diagram |
| Tech Lead | Define engineering plan and repo/module structure | Engineering Plan |
| Frontend Engineer | Build UI shell with desktop area, buttons, chat, transcript | UI Shell |
| Desktop Engineer | Validate screen/audio capture and permissions | Capture PoC |
| Backend Engineer | Build project, session, message, file APIs | Backend Skeleton |
| API Engineer | Define OpenAPI contracts | OpenAPI Spec |
| Database Engineer | Design users, projects, sessions, transcripts schema | DB Schema |
| Storage Engineer | Design video, audio, screenshot storage | Storage Design |
| AI Orchestration Engineer | Design "Answer the Question" flow | Agent Flow |
| Codex Integration Engineer | Implement read-only selected repository access | Codex PoC |
| RAG / Search Engineer | Implement basic project file search | Repo Search PoC |
| Speech-to-Text Engineer | Connect streaming transcription | STT PoC |
| Diarization Engineer | Validate multi-speaker separation | Diarization Test |
| Meeting Intelligence Engineer | Extract questions, decisions, action items | Meeting Parser PoC |
| Security Engineer | Threat model code/audio/video/token access | Threat Model |
| Privacy Engineer | Define consent, retention, PII masking, deletion | Privacy Requirements |
| DevOps Engineer | Configure environments, CI, secrets, builds | CI/CD Pipeline |
| SRE Engineer | Define logs, metrics, traces, alerts | Monitoring Plan |
| QA Lead | Define test strategy and regression matrix | QA Plan |
| QA Automation Engineer | Create E2E skeleton for START/SCREEN/ANSWER/FINISH | E2E Skeleton |
| Code Reviewer | Define PR rules and review checklist | Review Standard |
| Code Standards Owner | Configure lint, format, naming and folder rules | Code Style Guide |
| Technical Writer | Start setup, architecture and user docs | Docs Skeleton |
| Release Manager | Define release flow, feature flags and rollback | Release Checklist |

## 20. Quality Gates

Mandatory production rules:

- no merge without PR review;
- two approvals for critical modules;
- lint and format must pass;
- automated tests must pass;
- no feature without acceptance criteria;
- architecture-impacting changes require ADR;
- every API must be documented;
- every AI answer must include evidence or explicitly say evidence is insufficient;
- Codex access is read-only by default;
- all repository access is audited;
- secrets must not be stored in transcripts, logs, prompts, or context;
- prompt injection tests are required for AI flows;
- security review is required for audio, video, repository access, auth, and exports;
- documentation must be updated with code changes;
- release requires checklist completion;
- production changes use feature flags where appropriate.

## 21. Definition of Done

A feature is done only when:

- user story is implemented;
- acceptance criteria are met;
- tests are added or explicitly waived by QA Lead and Tech Lead;
- API contracts are updated;
- UI states are handled;
- errors are handled;
- security impact is checked;
- docs are updated;
- code review is passed;
- telemetry or logs are added where relevant;
- release notes are updated if user-facing behavior changed.

## 22. Review Checklists

### 22.1 Code Review Checklist

Reviewers should check:

- correctness;
- readability;
- type safety;
- error handling;
- test coverage;
- architecture fit;
- data privacy;
- performance risks;
- duplicated logic;
- dependency choices;
- naming and structure;
- impact on other squads;
- documentation updates.

### 22.2 AI Answer Review Checklist

AI output should be checked for:

- grounded evidence;
- file references;
- clear uncertainty;
- no invented facts;
- no secret leakage;
- no unsafe repository action;
- correct project context;
- useful answer format;
- traceability to meeting question.

### 22.3 Security Review Checklist

Security should check:

- repository permissions;
- token storage;
- audio/video access;
- recording consent;
- data retention;
- deletion path;
- PII handling;
- secret masking;
- audit logs;
- prompt injection exposure;
- export permissions.

## 23. Recommended First Implementation Strategy

The team should start with a vertical slice instead of building isolated modules.

Priority sequence:

1. Local project selection.
2. Session lifecycle.
3. UI shell.
4. Local JSON session storage.
5. Screen and audio capture PoC.
6. Live transcription PoC.
7. Question-to-Codex PoC.
8. Evidence-based answer in chat.
9. Screenshot capture.
10. Finish and save session.
11. Summary generation.
12. Authentication.
13. Audit log.
14. Exports.
15. Integrations.

This approach proves the product's main promise quickly while leaving room for production hardening.

## 24. Handoff Prompt for a New Chat

Use this prompt when opening a new chat for a project agent:

```text
You are working on AI Meeting Assistant, an engineering meeting assistant that records screen/audio, transcribes meetings, separates speakers, captures screenshots, answers technical questions from the selected repository through Codex, and stores all meeting context for later review.

Current stack:
- Frontend: Next.js + React + TypeScript.
- API: Node.js + Express + TypeScript.
- Day 1 storage: local JSON.
- Future storage: database + object storage.
- Required capabilities: real transcription provider, auth, exports, Codex repository access, evidence-based answers.

Follow the multi-agent rules:
1. Work only within your assigned role.
2. If work is outside your role, create a handoff.
3. For cross-role contracts, define inputs, outputs, acceptance criteria, and integration risks first.
4. Do not change architecture decisions alone.
5. End every response with what was done, what remains, and who should go next.

Use the product brief in docs/product-brief-and-agent-team.md as the source of truth for product concept, squads, agent roles, roadmap, quality rules, and initial implementation priorities.
```

## 25. Immediate Next Steps

Recommended next actions:

1. Product Owner approves MVP vertical slice.
2. Business Analyst converts MVP into user stories and acceptance criteria.
3. System Architect documents architecture and module boundaries.
4. Tech Lead defines repository structure and coding standards.
5. Frontend Engineer builds UI shell.
6. Backend Engineer builds API skeleton and local JSON storage.
7. Codex Integration Engineer builds read-only repository query PoC.
8. Speech-to-Text Engineer connects real transcription provider PoC.
9. QA Lead defines E2E scenarios.
10. Code Reviewer and Code Standards Owner enforce review and quality gates.

The first measurable milestone:

> A user can select a project, start a session, see live transcript, ask the assistant to answer a question from code, see the answer with evidence in chat, capture a screenshot, finish the session, and see saved session data locally.
