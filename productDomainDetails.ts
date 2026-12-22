export interface ModuleDetail {
  slug?: string
  problem: string
  benefit: string
  aiUse: string
  businessValue: string
  workflowSteps: string[]
  exampleTitle: string
  exampleRows: { label: string; value: string }[]
  relatedSlugs: string[]
  techSpecs: string[]
}


export interface DomainDetail {
  slug: string
  buyerProblem: string
  rationale: string
  availability: string
  futureNote?: string
  exampleTitle: string
  exampleRows: { label: string; value: string }[]
  relatedModuleSlugs: string[]
}

export const MODULE_DETAILS: Record<string, ModuleDetail> = {
  'pv-case-management': {
    problem: 'Fragmented intake and manual follow-ups delay serious adverse event processing and medical review.',
    benefit: 'Manage complete case lifecycles from receipt through follow-up and medical sign-off in one workspace.',
    aiUse: 'PVOne.AI assists with duplicate detection, narrative drafting, and MedDRA coding suggestions with human approval.',
    businessValue: 'Up to 50% faster case cycle times with complete 21 CFR Part 11 audit trails.',
    workflowSteps: [
      '1. Case Receipt: Initial adverse event captured with source validation.',
      '2. Follow-Up Request: Missing dosage and outcome details requested automatically.',
      '3. Medical Review: Safety physician verifies seriousness, causality, and expectedness.',
    ],
    exampleTitle: 'Synthetic Case Lifecycle Trace (MOD-01)',
    exampleRows: [
      { label: 'Initial Receipt', value: 'Case #SYN-1042 received via literature feed — missing concomitant medication dates.' },
      { label: 'Follow-Up Response', value: 'Reporter confirmed concomitant statin started 14 days prior to event onset.' },
      { label: 'Reviewed Outcome', value: 'Medically confirmed serious event; locked for 15-day expedited reporting.' },
    ],
    relatedSlugs: ['pv-triage', 'pv-gateway', 'pv-portal', 'pv-datahub'],
    techSpecs: ['ICH E2B(R3) compliant data model', 'Automated MedDRA & WHO Drug dictionary versioning', 'Role-based blind/unblind clinical trial controls'],
  },
  'pv-triage': {
    problem: 'High-volume safety inboxes overwhelm intake teams when urgent serious cases sit behind routine reports.',
    benefit: 'Automatically classify, deduplicate, and route incoming safety reports by clinical urgency.',
    aiUse: 'PVOne.AI scores seriousness indicators from unstructured attachments to flag urgent cases immediately.',
    businessValue: 'Reduces manual intake triage effort by 60% while protecting 24-hour/15-day regulatory clocks.',
    workflowSteps: [
      '1. Multi-Channel Intake: Ingest E2B XML, PDF, email, and portal submissions.',
      '2. Duplicate & Priority Check: Match patient/event attributes and assign SLA priority.',
      '3. Queue Routing: Dispatch high-priority cases directly to senior case processors.',
    ],
    exampleTitle: 'Two Sample Prioritized Intake Reports (MOD-02)',
    exampleRows: [
      { label: 'Report A — HIGH PRIORITY', value: 'Hospitalization reported (Serious) -> Reason: 7-day fatal/life-threatening clock -> Next Action: Immediate assignment to Senior Safety Specialist.' },
      { label: 'Report B — STANDARD PRIORITY', value: 'Mild transient headache (Non-serious) -> Reason: Expected non-serious event -> Next Action: Queued for standard batch coding.' },
    ],
    relatedSlugs: ['pv-case-management', 'pv-gateway', 'pv-datahub'],
    techSpecs: ['Configurable probabilistic duplicate matching', 'OCR + NLP extraction for unstructured PDFs', 'Real-time SLA countdown timers'],
  },
  'pv-gateway': {
    problem: 'Point-to-point regulatory submissions and partner exchanges create manual tracking gaps and failed acknowledgements.',
    benefit: 'Automate secure electronic E2B safety data exchange with global health authorities and partners.',
    aiUse: 'Automated pre-transmission schema validation prevents common gateway rejection errors.',
    businessValue: '100% electronic transmission traceability with real-time ACK receipt verification.',
    workflowSteps: [
      '1. Package Generation: Format case into regional ICH E2B(R2/R3) XML.',
      '2. Encrypted Transmission: Dispatch via AS2/SFTP gateway to regulator or partner.',
      '3. Acknowledgement Reconciliation: Capture ACK1/ACK2/ACK3 and update case status.',
    ],
    exampleTitle: 'Sample Electronic Safety Data Exchange (MOD-03)',
    exampleRows: [
      { label: 'Sender', value: 'RxLogix Enterprise Safety Gateway (Routing ID: RX-GLOBAL-PROD)' },
      { label: 'Recipient', value: 'Health Authority E2B(R3) Electronic Submissions Gateway (FDA FAERS / EMA EV)' },
      { label: 'Acknowledgement', value: 'ACK-01 Received in 42 seconds — Batch #E2B-8891 Accepted (Zero schema errors).' },
    ],
    relatedSlugs: ['pv-case-management', 'pv-agreements', 'pv-central'],
    techSpecs: ['Supports FDA, EMA, PMDA, MHRA, and Health Canada profiles', 'AS2, SFTP, and API transport protocols', 'Automated retry and transmission audit logs'],
  },
  'pv-portal': {
    problem: 'Phone calls and unencrypted emails delay follow-up data collection from investigators and healthcare professionals.',
    benefit: 'Collect missing safety details through guided, secure external follow-up forms.',
    aiUse: 'Generates targeted follow-up questions based strictly on missing mandatory case fields.',
    businessValue: 'Increases follow-up response rates by 35% and eliminates manual re-entry into cases.',
    workflowSteps: [
      '1. Targeted Questionnaire: Generate role-specific follow-up form for reporter.',
      '2. Secure External Submission: Reporter completes missing fields via authenticated link.',
      '3. Direct Case Return: Validated answers route straight back to medical review.',
    ],
    exampleTitle: 'Synthetic Follow-Up Collection Trace (MOD-04)',
    exampleRows: [
      { label: 'Requested Item', value: 'Exact batch/lot number and lab liver enzyme (ALT/AST) values for Case #SYN-2108.' },
      { label: 'External Response', value: 'Investigator submitted Lot #B492A and ALT 142 U/L via secure web form.' },
      { label: 'Return to Review', value: 'Data merged into Case #SYN-2108 and flagged ready for medical reviewer sign-off.' },
    ],
    relatedSlugs: ['pv-case-management', 'pv-triage', 'pv-clinical'],
    techSpecs: ['Zero-footprint browser access for investigators', 'Multi-language questionnaire templates', 'Complete chain-of-custody audit log'],
  },
  'pv-reports': {
    problem: 'Building periodic aggregate reports and answering urgent regulator queries across disconnected tools takes weeks.',
    benefit: 'Run scheduled aggregate reports and ad hoc safety queries from one validated reporting engine.',
    aiUse: 'Natural-language query assistance helps safety teams build complex line listings rapidly.',
    businessValue: 'Cuts PBRER/PSUR and DSUR data assembly time from weeks to hours.',
    workflowSteps: [
      '1. Schedule or Query: Configure periodic PBRER/DSUR templates or ad hoc filters.',
      '2. Line Listing & Tabulation: Generate validated summary tabulations from PV DataHub.',
      '3. Review & Export: Publish submission-ready outputs to PV Publisher.',
    ],
    exampleTitle: 'Periodic Summary vs. Ad Hoc Query Comparison (MOD-05)',
    exampleRows: [
      { label: 'Periodic Summary (PBRER)', value: '6-month interval tabulation: 1,240 cumulative cases across 18 countries — Scheduled every 180 days.' },
      { label: 'One-Off Ad Hoc Query', value: 'Filter: Patients >= 65 yrs + Renal Impairment -> Result: 14 cases identified in 8 seconds.' },
    ],
    relatedSlugs: ['pv-publisher', 'pv-central', 'pv-datahub'],
    techSpecs: ['Pre-built PBRER, PSUR, DSUR, PADER, and CIOMS templates', 'Drill-down from summary counts to individual cases', '21 CFR Part 11 electronic signatures'],
  },
  'pv-central': {
    problem: 'Global safety leaders lack real-time visibility into upcoming submission deadlines across affiliates and partners.',
    benefit: 'Track global compliance calendars, team workloads, and pending regulatory deliverables in one view.',
    aiUse: 'Predictive bottleneck alerts highlight submissions at risk of missing regional deadlines.',
    businessValue: 'Eliminates late submission surprises across local and global pharmacovigilance teams.',
    workflowSteps: [
      '1. Global Calendar: Centralize all regional aggregate and expedited due dates.',
      '2. Workload Balancing: Assign authoring, QC, and approval tasks across teams.',
      '3. Exception Monitoring: Escalate overdue milestones before regulatory windows close.',
    ],
    exampleTitle: 'Operational Oversight Snapshot (MOD-06)',
    exampleRows: [
      { label: 'Pending Workload', value: '28 active submissions scheduled across US, EU, and Japan over the next 30 days.' },
      { label: 'Task Requiring Attention', value: 'EU PSUR Medical Review due in 48 hours — Escalated to Lead Safety Physician.' },
    ],
    relatedSlugs: ['pv-reports', 'pv-agreements', 'pv-quality'],
    techSpecs: ['Affiliate-level compliance dashboards', 'Automated email & in-app escalation rules', 'Audit-ready submission proof archive'],
  },
  'pv-quality': {
    problem: 'Tracking late case root causes and CAPAs in spreadsheets exposes organizations during regulatory inspections.',
    benefit: 'Trace quality deviations from initial finding through root cause investigation and CAPA closure.',
    aiUse: 'Clusters recurring deviation patterns to surface systemic process or partner training gaps.',
    businessValue: 'Inspection-ready quality governance with 100% traceable CAPA effectiveness checks.',
    workflowSteps: [
      '1. Deviation Capture: Log late case or data quality finding automatically.',
      '2. Root Cause & CAPA: Assign investigation owner and corrective action plan.',
      '3. Verification & Closure: Confirm effectiveness before closing quality record.',
    ],
    exampleTitle: 'Quality Issue Traceability Example (MOD-07)',
    exampleRows: [
      { label: 'Initial Finding', value: 'Deviation #DEV-319: Local affiliate translated report received 2 days past internal SLA.' },
      { label: 'Responsible Role', value: 'Regional PV Quality Lead (Assigned owner with 10-day investigation window).' },
      { label: 'Resolution', value: 'Updated affiliate intake routing rule; verified zero delays across next 50 cases.' },
    ],
    relatedSlugs: ['pv-central', 'pv-case-management', 'pv-agreements'],
    techSpecs: ['Linked directly to late cases and submissions', 'Configurable CAPA workflows and due dates', 'Inspection readiness metrics'],
  },
  'pv-publisher': {
    problem: 'Manually assembling tables, narratives, and appendices into regulatory dossiers introduces formatting errors.',
    benefit: 'Author, assemble, and publish compliant aggregate safety reports from live validated data.',
    aiUse: 'Automated narrative generation drafts consistent clinical summaries from structured line listings.',
    businessValue: 'Reduces final report publishing and QC cycles by up to 45%.',
    workflowSteps: [
      '1. Data Binding: Link validated PV Reports tables directly into report sections.',
      '2. Collaborative Authoring: Medical writers and reviewers annotate in parallel.',
      '3. Regulatory Publishing: Export hyperlinked, bookmark-compliant PDF/eCTD packages.',
    ],
    exampleTitle: 'Report Authoring & Publishing Flow (MOD-08)',
    exampleRows: [
      { label: 'Input Table', value: 'Validated Serious Unlisted Events Summary Table (from PV Reports #RPT-55).' },
      { label: 'Report Section', value: 'Section 16.3 Cumulative Tabulation & Benefit-Risk Evaluation Narrative.' },
      { label: 'Final Output', value: 'eCTD-ready hyperlinked PDF dossier approved with electronic sign-off.' },
    ],
    relatedSlugs: ['pv-reports', 'pv-central', 'pv-datahub'],
    techSpecs: ['Dynamic refresh when underlying data updates', 'Automated bookmarks, TOC, and cross-references', 'Word and eCTD-compliant PDF outputs'],
  },
  'pv-agreements': {
    problem: 'Missed Safety Data Exchange Agreement (SDEA) obligations with licensing partners create compliance exposure.',
    benefit: 'Centralize partner SDEA terms, reconciliation schedules, and exchange obligations in one register.',
    aiUse: 'Extracts key exchange timelines and obligations from partner agreement documents.',
    businessValue: 'Ensures zero missed partner safety exchanges and effortless SDEA audit reconciliation.',
    workflowSteps: [
      '1. Agreement Register: Store partner territories, products, and exchange clocks.',
      '2. Automated Reminders: Trigger alerts ahead of monthly/quarterly reconciliations.',
      '3. Compliance Audit: Log proof of timely partner data exchange.',
    ],
    exampleTitle: 'Partner Obligation Record (MOD-09)',
    exampleRows: [
      { label: 'Parties', value: 'RxLogix Client (MAH) <-> NordBio Therapeutics (EU Licensing Partner)' },
      { label: 'Obligation & Due Date', value: 'Exchange serious ICSRs within 3 calendar days; quarterly line-listing reconciliation due Dec 31.' },
      { label: 'Responsible Role', value: 'Alliance PV Manager — Status: On Track (Q4 reconciliation verified).' },
    ],
    relatedSlugs: ['pv-gateway', 'pv-central', 'pv-quality'],
    techSpecs: ['Territory- and product-level SDEA matrix', 'Automated reconciliation tracking', 'Linked to PV Gateway exchange logs'],
  },
  'pv-signal': {
    problem: 'Manual spreadsheet signal tracking lacks statistical rigor and transparent decision governance.',
    benefit: 'Detect, assess, and govern potential safety signals with full scientific traceability.',
    aiUse: 'PVOne.AI highlights emerging disproportionality trends and summarizes supporting case evidence.',
    businessValue: 'Accelerates signal validation while maintaining complete inspection-ready governance.',
    workflowSteps: [
      '1. Statistical Detection: Run PRR, ROR, EBGM, and BCPNN algorithms across data sources.',
      '2. Clinical Assessment: Review supporting case series, literature, and exposure data.',
      '3. Governance Disposition: Record validated signal decision and label/RMP actions.',
    ],
    exampleTitle: 'Sample Signal Alert & Disposition (MOD-10)',
    exampleRows: [
      { label: 'Alert & Supporting Cases', value: 'Drug X + Hepatotoxicity (EBGM 2.84) — 19 supporting cases identified across clinical & post-market sources.' },
      { label: 'Clinical Assessment', value: '11 cases show positive dechallenge; temporal onset clustered between Days 14–28.' },
      { label: 'Recorded Disposition', value: 'Validated Signal — Escalated to Safety Committee for SmPC labeling update.' },
    ],
    relatedSlugs: ['pv-risk-manager', 'pv-analytics', 'pv-clinical', 'pv-datahub'],
    techSpecs: ['Configurable quantitative signal algorithms', 'Integrated FAERS, EudraVigilance, and WHO VigiBase support', 'Full signal history and committee sign-off'],
  },
  'pv-risk-manager': {
    problem: 'Tracking Risk Management Plan (RMP) commitments and effectiveness metrics across countries is complex.',
    benefit: 'Link identified safety risks directly to mitigation actions, local rollouts, and effectiveness outcomes.',
    aiUse: 'Monitors post-implementation event trends to evaluate risk minimization effectiveness.',
    businessValue: 'Provides clear visibility into global RMP compliance and risk reduction outcomes.',
    workflowSteps: [
      '1. Risk Definition: Link validated signal to formal RMP safety concern.',
      '2. Mitigation Execution: Track educational materials, DHPCs, and registry milestones.',
      '3. Effectiveness Check: Measure post-mitigation incidence rates.',
    ],
    exampleTitle: 'Risk Mitigation & Follow-Up Pair (MOD-11)',
    exampleRows: [
      { label: 'Identified Risk', value: 'Important Identified Risk: Severe Photosensitivity during initial 4 weeks of therapy.' },
      { label: 'Mitigation Action', value: 'Distributed Prescriber Guide and Patient Alert Card across 24 EU member states.' },
      { label: 'Follow-Up Measure', value: '6-month post-distribution survey + 42% reduction in severe rash reports.' },
    ],
    relatedSlugs: ['pv-signal', 'pv-analytics', 'pv-central'],
    techSpecs: ['EU RMP and US REMS tracking structures', 'Country-by-country implementation status', 'Linked directly to PV Signal dispositions'],
  },
  'pv-analytics': {
    problem: 'Safety scientists wait weeks for custom IT queries to compare adverse event rates across patient subgroups.',
    benefit: 'Run interactive visual comparisons across demographics, indications, and time periods in seconds.',
    aiUse: 'Guided cohort comparison highlights statistically notable shifts across patient populations.',
    businessValue: 'Empowers self-service scientific analysis without writing SQL or waiting on BI queues.',
    workflowSteps: [
      '1. Cohort Selection: Define product, indication, age group, and observation period.',
      '2. Visual Comparison: Compare event incidence rates across cohorts side by side.',
      '3. Drill-Down & Share: Export validated charts directly into signal or report reviews.',
    ],
    exampleTitle: 'Scientific Cohort Comparison (MOD-12)',
    exampleRows: [
      { label: 'Population & Period', value: 'Adult Cohort (Ages 18–64, n=4,200) vs. Older Adult Cohort (Ages >=65, n=1,850) · Jan–Jun 2026.' },
      { label: 'Chart & Text Result', value: 'Dizziness incidence: 1.4% in Adults vs. 3.1% in Older Adults (+1.7% difference; p < 0.05).' },
    ],
    relatedSlugs: ['pv-signal', 'pv-clinical', 'pv-datahub'],
    techSpecs: ['Interactive drill-down charts and heatmaps', 'Direct query over PV DataHub', 'Exportable to PV Publisher & PV Signal'],
  },
  'pv-clinical': {
    problem: 'Siloed clinical trial and post-market safety databases slow down ongoing study medical monitoring.',
    benefit: 'Monitor clinical trial adverse events, SUSARs, and blinded study trends alongside post-market data.',
    aiUse: 'Flags unexpected serious clinical events and potential SUSAR reporting obligations early.',
    businessValue: 'Accelerates clinical safety reviews and strengthens DSUR and DMC readiness.',
    workflowSteps: [
      '1. EDC & Safety Sync: Ingest clinical trial SAE reports into unified review queue.',
      '2. Medical Surveillance: Review event trends by protocol, site, and blinded arm.',
      '3. SUSAR & DSUR Action: Trigger expedited investigator notifications and DSUR tables.',
    ],
    exampleTitle: 'Synthetic Clinical Trial Safety Review (MOD-13)',
    exampleRows: [
      { label: 'Event & Study Group', value: 'Grade 3 Neutropenia reported in Protocol ONC-302 (Blinded Arm A vs. Arm B, n=340).' },
      { label: 'Review Question', value: 'Does cumulative Grade 3 neutropenia rate exceed expected protocol safety threshold?' },
      { label: 'Medical Finding', value: 'Rate within expected protocol bounds (2.1%); scheduled for upcoming DMC review packet.' },
    ],
    relatedSlugs: ['pv-case-management', 'pv-signal', 'pv-reports'],
    techSpecs: ['EDC integration (Medidata Rave, Veeva Vault)', 'Blinded and unblinded role segregation', 'Direct feed to DSUR aggregate reporting'],
  },
  'pv-datahub': {
    problem: 'Duplicate data extracts across case processing, reporting, and signal tools cause reconciliation discrepancies.',
    benefit: 'Unify safety data from multiple sources on one governed foundation powering reporting and signal analysis.',
    aiUse: 'Automated data lineage and harmonization checks keep downstream analytics consistent.',
    businessValue: 'Single source of truth across all 14 RxLogix modules with zero manual reconciliation.',
    workflowSteps: [
      '1. Multi-Source Ingestion: Harmonize internal safety cases, clinical EDC, and external feeds.',
      '2. Standardized Data Layer: Apply common coding and longitudinal patient views.',
      '3. Downstream Delivery: Power PV Reports, PV Signal, and PV Analytics simultaneously.',
    ],
    exampleTitle: 'Shared Data Lineage Trace (MOD-14)',
    exampleRows: [
      { label: 'Source 1 -> Downstream', value: 'PV Case Management (Validated ICSRs) -> Feeds PV Reports periodic tabulations.' },
      { label: 'Source 2 -> Downstream', value: 'Clinical Trial EDC + External FAERS Feed -> Feeds PV Signal quantitative detection.' },
      { label: 'Shared Architecture Role', value: 'Common data foundation shared across all RxLogix products (counted once in the 14 modules).' },
    ],
    relatedSlugs: ['pv-case-management', 'pv-reports', 'pv-signal', 'pv-analytics'],
    techSpecs: ['Unified longitudinal safety warehouse', 'Real-time incremental synchronization', 'Full data lineage and audit logging'],
  },
}

export const DOMAIN_DETAILS: Record<string, DomainDetail> = {
  'human-health': {
    slug: 'human-health',
    buyerProblem: 'Biopharma teams must manage rising clinical and post-market case volumes under strict global timelines.',
    rationale: 'PV Case Management automates end-to-end intake, medical review, and expedited E2B reporting for human medicines.',
    availability: 'Available Globally (US, EU, Japan, APAC)',
    exampleTitle: 'Suspected Adverse Event & Next Action (DOM-01)',
    exampleRows: [
      { label: 'Event Report', value: 'Post-market report of acute dyspnea 48 hours after initiating biologic therapy.' },
      { label: 'Follow-Up Question', value: 'Request baseline pulmonary function history and exact administration timestamp.' },
      { label: 'Team Next Action', value: 'Route to Medical Reviewer for 15-day serious expedited regulatory submission.' },
    ],
    relatedModuleSlugs: ['pv-case-management', 'pv-reports', 'pv-signal'],
  },
  'animal-health': {
    slug: 'animal-health',
    buyerProblem: 'Veterinary safety teams need species-, breed-, and herd-aware adverse event workflows.',
    rationale: 'PV Case Management supports VICH GL24/GL42 standards and species-specific veterinary reporting.',
    availability: 'Available Globally (FDA CVM, EMA, MAFF)',
    exampleTitle: 'Veterinary Safety Report & Next Action (DOM-02)',
    exampleRows: [
      { label: 'Species & Reaction', value: 'Canine (Golden Retriever, 4 yrs) — Suspected acute lethargy and vomiting post-antiparasitic dose.' },
      { label: 'Team Next Action', value: 'Verify weight-based dosing calculation and submit VICH electronic report.' },
    ],
    relatedModuleSlugs: ['pv-case-management', 'pv-gateway', 'pv-reports'],
  },
  'medical-devices': {
    slug: 'medical-devices',
    buyerProblem: 'Device manufacturers must rapidly distinguish routine malfunctions from reportable serious vigilance incidents.',
    rationale: 'PV Triage prioritizes device malfunctions and routes reportable incidents for FDA eMDR and EU MDR timelines.',
    availability: 'Available Globally (FDA eMDR, EU MDR)',
    exampleTitle: 'Device Incident & Next Action (DOM-03)',
    exampleRows: [
      { label: 'Device Model & Incident', value: 'SmartInfuse Pump Model X200 — Occlusion alarm failed to trigger during infusion.' },
      { label: 'Team Next Action', value: 'Flag as High Priority vigilance event, request device return, and initiate eMDR filing.' },
    ],
    relatedModuleSlugs: ['pv-triage', 'pv-quality', 'pv-reports'],
  },
  'cosmetovigilance': {
    slug: 'cosmetovigilance',
    buyerProblem: 'Consumer beauty brands need early visibility into localized skin reactions across high-volume global markets.',
    rationale: 'PV Signal detects emerging batch or formulation reaction clusters across global consumer lines.',
    availability: 'Available Globally (EU Cosmetics Regulation, MoCRA)',
    exampleTitle: 'Cosmetic Reaction & Next Action (DOM-04)',
    exampleRows: [
      { label: 'Product & Skin Reaction', value: 'HydraGlow Facial Serum (Batch #C902) — Cluster of 14 consumer reports of contact dermatitis.' },
      { label: 'Team Next Action', value: 'Run batch-level disproportionality check and notify Quality & Regulatory teams.' },
    ],
    relatedModuleSlugs: ['pv-signal', 'pv-portal', 'pv-quality'],
  },
  'product-safety-complaints': {
    slug: 'product-safety-complaints',
    buyerProblem: 'Quality complaints and adverse events often sit in separate systems, delaying batch-defect safety assessments.',
    rationale: 'PV Quality links product defect investigations directly with adverse event records and CAPA tracking.',
    availability: 'Available Globally',
    exampleTitle: 'Product Defect & Safety Concern (DOM-05)',
    exampleRows: [
      { label: 'Quality Complaint & Safety Link', value: 'Cracked blister seal reported alongside 3 cases of reduced therapeutic efficacy in Lot #L77.' },
      { label: 'Team Next Action', value: 'Open linked deviation CAPA and evaluate batch recall impact with Quality Assurance.' },
    ],
    relatedModuleSlugs: ['pv-quality', 'pv-case-management', 'pv-central'],
  },
  'medical-affairs': {
    slug: 'medical-affairs',
    buyerProblem: 'Medical science teams need rapid, validated safety evidence to answer scientific and Congress inquiries.',
    rationale: 'PV Analytics enables self-service cohort comparisons across clinical and post-market safety data.',
    availability: 'Available Globally',
    futureNote: 'Planned Q3 enhancement: Automated slide-pack export for regional MSL field teams.',
    exampleTitle: 'Scientific Inquiry & Supporting Analysis (DOM-06)',
    exampleRows: [
      { label: 'Evidence Question', value: 'Compare hepatic lab elevation rates between monotherapy and combination therapy cohorts.' },
      { label: 'Supporting Analysis & Action', value: 'Cohort comparison confirms no statistically significant difference; share validated summary with MSL lead.' },
    ],
    relatedModuleSlugs: ['pv-analytics', 'pv-datahub', 'pv-clinical'],
  },
  'medical-inquiries': {
    slug: 'medical-inquiries',
    buyerProblem: 'Routine medical information calls often contain hidden adverse events that require immediate safety capture.',
    rationale: 'PV Portal captures structured follow-up information from medical inquiries and routes safety events into review.',
    availability: 'Available Globally',
    exampleTitle: 'Information Request & Safety Follow-Up (DOM-07)',
    exampleRows: [
      { label: 'Inquiry Details', value: 'Pharmacist asked about drug interaction after patient experienced syncope.' },
      { label: 'Team Next Action', value: 'Convert embedded adverse event into safety case and send follow-up link for concomitant drugs.' },
    ],
    relatedModuleSlugs: ['pv-portal', 'pv-triage', 'pv-case-management'],
  },
  'medication-errors': {
    slug: 'medication-errors',
    buyerProblem: 'Dosing and administration errors require structured root-cause categorization to improve packaging and labeling.',
    rationale: 'PV Reports aggregates medication error patterns by root cause, packaging, and patient age group.',
    availability: 'Available Globally',
    exampleTitle: 'Dosing Error & Next Action (DOM-08)',
    exampleRows: [
      { label: 'Intended vs. Reported Dose', value: 'Intended dose: 5 mg once weekly · Reported dose: 5 mg taken daily for 5 consecutive days.' },
      { label: 'Team Next Action', value: 'Include in monthly Medication Error aggregate tabulation and assess blister-pack labeling clarity.' },
    ],
    relatedModuleSlugs: ['pv-reports', 'pv-risk-manager', 'pv-signal'],
  },
}
