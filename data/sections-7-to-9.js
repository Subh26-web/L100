/* SCIP L100 — Sections 7 to 9: topic dictionary entries and exam questions.
   Grounded in the Saviynt IGA L100 Lecture Manual and Lab Manual.
   src: "manual" = stated in the manuals; "mixed" = manual core plus a verify note; "verify" = beyond the manuals. */
window.SCIP = window.SCIP || { sections: [] };

window.SCIP.sections.push({
  id: 7,
  short: "Certifications",
  title: "Access Certifications & Governance Campaigns",
  blurb: "Campaigns versus certifications, the certification types and their actions, and trust scores built from dynamic peer groups.",
  topics: [
    {
      n: 45,
      title: "Campaign vs. Certification",
      tags: ["campaign", "certification", "1:n", "campaign owner", "certifier", "lifecycle", "preview mode", "template", "lock"],
      src: "manual",
      def: "<p>A <b>Campaign</b> is the configured container: type, scope, certifiers, schedule, notifications and template. It groups similar access reviews. A <b>Certification</b> is the individual review instance assigned to one certifier inside the campaign. <b>Campaign : Certification = 1 : n.</b></p>",
      how: "<ul><li><b>Lifecycle</b>: <b>Preview and Launch</b> (pick data, certifiers and campaign owner; launch in active or <b>preview</b> mode, or schedule later) → <b>Manage</b> (certifiers review; Step 1 employment/ownership verification, Step 2 access review; certifier locks the certification) → <b>Review</b> (revocations execute, e-signature, reports, audit proofing).</li><li><b>People</b>: <b>Campaign Owner</b> (absolute rights over the campaign); <b>Primary certifier</b> (can act and <b>lock</b>); <b>Secondary certifier</b> (can act, cannot lock); <b>Consultee</b> (suggests actions).</li><li>Save configurations as a <b>campaign template</b> for reuse. If not locked, a campaign <b>expires</b> at the end of its validity period.</li><li>Path: Certifications › Campaign List; create as Campaign Admin.</li></ul>",
      trap: "<p>“Campaign is a collection of similar certifications.” Only the <b>primary</b> certifier can lock; the secondary can act but not lock. A Campaign Owner locks the campaign after all line items are actioned.</p>",
      ref: "Lecture: Certifications › Campaign Feature, Campaign Lifecycle, Who Is Involved in Reviewing Certifications; User Manager Access Review.",
      qs: [
        { t: "mcq", q: "What is the relationship between a campaign and its certifications?", o: ["One campaign contains many certifications (1 : n)", "One certification contains many campaigns", "They are the same object", "Each campaign has exactly one certification"], a: [0], e: "The lecture diagram shows CAMPAIGN 1:n CERTIFICATION." },
        { t: "mcq", q: "Which reviewer can take actions on a certification but cannot lock it?", o: ["Secondary certifier", "Primary certifier", "Campaign owner", "User manager"], a: [0], e: "Only the primary certifier can lock; the secondary can act." },
        { t: "scn", q: "The Internal Audit team wants an Entitlement Owner campaign for Oracle ERP launched at the start of every month with the same settings. What should the admin use?", o: ["A campaign template with scheduled launch", "A new manual campaign built from scratch each month", "A technical rule", "A Transport package each month"], a: [0], e: "Save the configuration as a template and schedule the launch so it repeats consistently." }
      ]
    },
    {
      n: 46,
      title: "Types of Certification Campaigns",
      tags: ["User Manager", "Application Owner", "Entitlement Owner", "Service Account Owner", "Role Owner", "Organization Owner", "Self-Certification", "Works for me", "Does not belong to me", "reassign"],
      src: "manual",
      def: "<p>Saviynt supports these certification types: <b>User Manager</b>, <b>Service Account Owner</b>, <b>Entitlement Owner</b>, <b>Role Owner</b>, <b>Organization Owner</b>, <b>Application Owner</b>, <b>Application Owner Metadata</b> and <b>Self-Certification</b>. All except self-certification can be grouped as campaigns.</p>",
      how: "<div class='tbl'><table><tr><th>Type</th><th>Who reviews what</th></tr><tr><td>User Manager</td><td>Managers review direct reports’ accounts, entitlements, roles. Step 1: <b>Works for me / Does not work for me</b> (Consult, Terminated by config).</td></tr><tr><td>Application Owner</td><td>Endpoint owner reviews users’ accounts, entitlements and app roles for one endpoint.</td></tr><tr><td>Entitlement Owner</td><td>Owners review entitlements, child entitlements and their accounts. Actions: <b>Belongs To Me, Does not belong to me, Decommission, Consult, History</b>.</td></tr><tr><td>Service Account Owner</td><td>Owners certify service accounts and their access.</td></tr><tr><td>Role Owner</td><td>Owners review role ownership, entitlements and assigned users.</td></tr><tr><td>Organization Owner</td><td>Certify, revoke or decommission vendors; organization memberships.</td></tr></table></div><p><b>Step-off / reassignment</b>: a manager can mark “Does not work for me” and reassign to the correct manager; owners use “Does not belong to me”. An inactive or missing certifier is covered by the <b>Default Certifier</b>. Rejected items create revoke tasks if “Create revoke task for rejected entitlement and account” is set.</p>",
      trap: "<p>User Manager step 1 is <b>employment verification</b>; for other types step 1 is <b>ownership verification</b>. Certifiers who can’t open the attestation page usually lack the right <b>SAV role</b> (for example Role_Access_Certifier).</p>",
      ref: "Lecture: Certification Types Supported in Saviynt; User Manager, Entitlement Owner, Application Owner Access Review; Troubleshoot Use Case 2 (Default Certifier); Best Practices use cases.",
      qs: [
        { t: "mcq", q: "In a User Manager certification, what does the manager verify in Step 1?", o: ["Employment: whether each reportee works for them", "Entitlement ownership", "SoD rulesets", "Connection credentials"], a: [0], e: "Step 1 for User Manager is employment verification (Works for me / Does not work for me)." },
        { t: "multi", q: "Which actions are available to an Entitlement Owner certifier? (Select 3)", o: ["Belongs To Me", "Does not belong to me", "Decommission", "Works for me"], a: [0, 1, 2], e: "Works for me is a User Manager action." },
        { t: "scn", q: "When a User Manager campaign launches, one manager is inactive. Who certifies that manager’s reportees?", o: ["The Default Certifier", "Nobody; the items are skipped", "The reportees themselves", "The SoD owner"], a: [0], e: "If the certifier is inactive or absent at launch, the Default Certifier certifies those accounts." },
        { t: "mcq", q: "Which certification type focuses each reviewer on one specific endpoint?", o: ["Application Owner", "User Manager", "Self-Certification", "Organization Owner"], a: [0], e: "In Application Owner certifications each reviewer focuses on one endpoint." }
      ]
    },
    {
      n: 47,
      title: "Trust Scores (0 to 1 Scale) & Dynamic Peer Groups",
      tags: ["trust score", "0 to 1", "Trust Modelling", "signals", "weights", "dynamic peer group", "Recommendations job", "Likely Approvals", "Possible Approvals"],
      src: "manual",
      def: "<p>The <b>Trust Modelling Framework</b> gives each access item a holistic <b>trust score from 0 to 1</b> (higher = more trusted) from weighted <b>signals</b>. One signal is peer confidence from <b>Dynamic Peer Groups</b>, which Saviynt builds automatically by analyzing user attributes and access, so outliers stand out in reviews.</p>",
      how: "<ul><li><b>Signals for access</b>: Recently Certified; Peer Access Analytics Confidence; <b>In Band Access</b> (binary 1/0, managed in Saviynt vs. out-of-band); SOD Compliant (more violations → lower); SOX Criticality (more critical → lower).</li><li><b>Signals for roles</b>: Recently Certified; Peer Access Analytics Confidence; <b>Role Access Composition</b> (minimum score of parent/child access); SOX Criticality.</li><li><b>Weights</b> range 1–100 and must total <b>100</b> for each of Account Entitlements and Role Association.</li><li><b>Setup</b>: (1) Global Configuration › Intelligence: Enable Intelligence / Savi; set default ranges for <b>Likely Approvals, Possible Approvals, Rejections</b>. (2) Trust Model Configuration: signal weights. (3) Schedule the <b>Trust Modelling Job</b> (after business hours, daily or several times a week).</li><li>Peer groups: Manual → Static → <b>Dynamic</b> (automated). The <b>Recommendations job</b> must run first to generate dynamic peer groups.</li></ul>",
      trap: "<p>Order of jobs: <b>Recommendations job</b> (creates dynamic peer groups, trigger Recommendation_SystemDefault) → <b>Trust Modelling job</b>. Both are needed for recommendations in access reviews. Leave “Trust Score for Rejections” blank to show only positive recommendations.</p>",
      ref: "Lecture: Trust Modelling (signals, weights, setup steps); Recommendations in Certifications; Dynamic Peer Groups. Lab 8 UC1–UC2.",
      qs: [
        { t: "mcq", q: "What range do Saviynt trust scores use?", o: ["0 to 1, higher meaning more trusted", "1 to 100, lower meaning more trusted", "−1 to 1", "A to F grades"], a: [0], e: "Trust scores range from 0 to 1, with higher scores indicating more trust." },
        { t: "mcq", q: "When weighting several trust signals, what must the weights total?", o: ["100", "1", "10", "Any value"], a: [0], e: "Weights range from 1 to 100 and must total 100." },
        { t: "scn", q: "Recommendations don’t appear in access reviews. The Trust Modelling job has run. What else is required?", o: ["Run the Recommendations job to generate dynamic peer groups", "Create a new SAV role", "Enable Show Breadcrumbs", "Run WSRETRY"], a: [0], e: "Both the Recommendation_SystemDefault (Recommendations) job and the Trust Modelling job are needed." },
        { t: "tf", q: "True or False: The In Band Access signal is binary, scoring either 1 or 0.", a: [0], e: "True; the lecture warns to weight it carefully so it doesn’t dominate the score." }
      ]
    }
  ]
});

window.SCIP.sections.push({
  id: 8,
  short: "Intelligence & AI",
  title: "Saviynt Intelligence, Analytics & AI",
  blurb: "Intelligent recommendations, Control Center, SQL (V2) analytics with guardrails, and the difference between Dry Run, Run Now and Runtime Analytics.",
  topics: [
    {
      n: 48,
      title: "Intelligent Recommendations",
      tags: ["recommendations", "role mining", "access request recommendations", "approval confidence", "dynamic peer groups", "inlier", "Savi", "Recommendation_SystemDefault"],
      src: "manual",
      def: "<p><b>Intelligent Recommendations</b> use machine learning and dynamic peer group analysis to suggest the right access. They focus on <b>inlier detection</b>: access that matches patterns of similar users. Three uses: (1) <b>Role recommendations</b> (role mining), (2) <b>Access request recommendations</b> (cart suggestions in request for self/others), (3) <b>Approval confidence recommendations</b> (guiding approvers and certifiers).</p>",
      how: "<ol><li>Enable Intelligent Recommendations and Trust Modelling: <b>Admin › Global Configuration › Intelligence</b>.</li><li>Schedule the <b>Recommendations job</b>, which creates the reserved <code>Recommendation_SystemDefault</code> trigger (don’t schedule it alongside conflicting jobs). Custom trigger: Job Control Panel › add job › type Recommendations › Dynamic Recommendations toggle.</li><li>The job generates <b>Dynamic Peer Groups</b>, a measurable, configurable model.</li><li>View results under <b>Recommendation Rulesets › Intelligent Recommendations</b>; recommendations show in access requests and approvals.</li></ol><p>Critical settings: user attributes for recommendation (choose <b>7–8</b>; more adds computation without accuracy), confidence threshold for possible approval, minimum user threshold. Savi AI Companion explains smart approvals and rejections (for example “92% of peers have this access”).</p>",
      trap: "<p>Recommendations are <b>inlier</b>-based (fit the peer pattern). More attributes isn’t better: the guideline is <b>7–8 key attributes</b>. The final certification decision still needs a human.</p>",
      ref: "Lecture: Intelligent Recommendations Using Dynamic Peer Groups; Recommendations in Access Request; Role Mining; Recommendations in Certifications. Lab 6 UC1–UC2.",
      qs: [
        { t: "mcq", q: "How many user attributes does the lecture recommend selecting for recommendation results?", o: ["7–8 relevant attributes", "As many as possible", "Exactly 2", "Only the username"], a: [0], e: "Choose 7–8 relevant attributes; more increases computation without improving accuracy." },
        { t: "mcq", q: "Running the Recommendations job creates which reserved trigger?", o: ["Recommendation_SystemDefault", "WSRETRYJOB", "DetectiveProvisioningRulesJob", "RunAllAnalyticsJob"], a: [0], e: "The Recommendations job creates the reserved Recommendation_SystemDefault trigger." },
        { t: "multi", q: "Which are uses of Saviynt intelligent recommendations? (Select 3)", o: ["Role recommendations (role mining)", "Access request recommendations", "Approval confidence for approvers and certifiers", "Generating SAML certificates"], a: [0, 1, 2], e: "Recommendations support role mining, request suggestions and approval/certification confidence." }
      ]
    },
    {
      n: 49,
      title: "Control Center & Saviynt Intelligence Dashboard",
      tags: ["Control Center", "KPI", "dashboard", "breach", "persona home page", "Duplicate Identity Management", "Access Modeling"],
      src: "manual",
      def: "<p>The <b>Control Center</b> organizes and visualizes controls, tracks KPIs and highlights breaches, giving executives and operators one command view of identity risk. It is part of Saviynt Intelligence alongside Analytics, Intelligent and Access Recommendations, Trust Scoring, Intelligent Requests and Certifications, Duplicate Identity Management and Access Modeling.</p>",
      how: "<ul><li><b>Capture trends</b>: track data rows in reports to monitor critical KPIs.</li><li><b>Define and identify KPI breaches</b>.</li><li><b>Personalized home page</b>: breached KPIs shown on persona-based home pages.</li><li><b>Get relevant data</b>: fetch records and violation counts.</li><li>Business value: faster decisions, least privilege by design (Zero Trust), improved compliance posture (for example SoD alerts), productivity, fewer duplicates (<b>Duplicate Identity Management</b> finds and merges duplicate identities after manual review).</li></ul>",
      trap: "<p>Control Center <b>visualizes and monitors</b> controls and KPIs; Analytics <b>defines and runs</b> the controls (SQL/Elasticsearch). Duplicate Identity Management merges only after <b>manual review</b>.</p>",
      ref: "Lecture: Intelligence Overview › Business Value, Key Features, Control Center, Duplicate Identity Management, Role Mining.",
      qs: [
        { t: "mcq", q: "Which Saviynt Intelligence feature displays breached KPIs on persona-based home pages?", o: ["Control Center", "Data Analyzer", "Transport", "Log Viewer"], a: [0], e: "The Control Center defines KPIs, detects breaches and shows them on personalized home pages." },
        { t: "mcq", q: "How does Duplicate Identity Management resolve duplicates?", o: ["It compares and merges identities after a manual review", "It deletes the older identity automatically", "It disables both identities", "It sends them to certification"], a: [0], e: "Users find duplicates and resolve them by comparing and merging after manual review." },
        { t: "tf", q: "True or False: The Control Center is where you write SQL for analytics controls.", a: [1], e: "False. Controls are created in Analytics; the Control Center organizes and visualizes them and their KPIs." }
      ]
    },
    {
      n: 50,
      title: "SQL Analytics (V2 Analytics)",
      tags: ["Analytics", "V2", "SQL", "Elasticsearch", "guardrails", "4,000,000 rows", "1200 seconds", "${ANALYTICSDATA}", "Save Data", "dynamic attributes"],
      src: "manual",
      def: "<p><b>Analytics</b> lets you build controls and reports with built-in queries or custom <b>SQL</b> (MySQL) and Elasticsearch queries over the Saviynt database, with actionable results (for example map orphan accounts), email alerts and run history. <b>V2</b> controls save results to Elasticsearch and use the richer Analytics History V2 page.</p>",
      how: "<ul><li><b>Three methods</b>: SQL Query (direct DB, results stored back); Data Query (indexes SQL records into Elasticsearch, fast); <b>SQL Runtime Analytics</b> (on the fly, results stored, V1 and V2).</li><li><b>Guardrails</b>: max returned rows <b>4,000,000</b>; query time <b>1200 seconds</b>; heavy usage pauses execution and retries <b>10 times over 256 minutes</b> before failing.</li><li><b>Saving output</b>: Send Email as Attachment (with <code>${ANALYTICSDATA}</code>); <b>Save Data</b> (to Elasticsearch, <b>mandatory for V2</b>); Save to File.</li><li><b>Jobs</b>: Analytics Reminder Notification (v2), Email Control Results, <b>RunAllAnalyticsJob</b>, Summary Control Job, Upgrade Job.</li><li><b>Prerequisites</b>: SAV role and feature access for analytics, email notifications and templates, Global Configuration, basic MySQL.</li><li><b>Dynamic attributes</b>: runtime filter values entered in the UI; for SQL Query controls the saved default value is always used (no prompt).</li></ul>",
      trap: "<p>Know the numbers: <b>4,000,000 rows</b>, <b>1200 s</b>, <b>10 retries / 256 min</b>. Save Data is <b>mandatory for V2</b>. Best practices: filter with WHERE, return only needed columns, use a set timeline; keep about 5 run histories and enable archival.</p>",
      ref: "Lecture: Types of Analytics (Analytics Controls, Guardrails, Dynamic Attributes, Methods to Save, Jobs, Prerequisites); Best Practices. Lab 9.",
      qs: [
        { t: "mcq", q: "What is the maximum number of rows an analytics control may return?", o: ["4,000,000", "1,200", "100,000", "Unlimited"], a: [0], e: "Saviynt won’t allow controls whose returned rows exceed 4,000,000." },
        { t: "mcq", q: "Which save option is mandatory for creating V2 analytics controls?", o: ["Save Data (to Elasticsearch)", "Save to File", "Send Email as Attachment", "Export to CSV"], a: [0], e: "Save Data (previously Save to Elastic or DB) is mandatory for V2 controls." },
        { t: "scn", q: "An analytics query runs for 25 minutes and is then terminated. Which guardrail applied?", o: ["The query time guardrail of 1200 seconds", "The maximum rows guardrail", "The heavy usage guardrail", "The Transport queue"], a: [0], e: "Execution is terminated when it exceeds 1200 seconds (20 minutes)." },
        { t: "mcq", q: "Which variable must an email template use to include analytics results?", o: ["${ANALYTICSDATA}", "${task.accountName}", "SOXCRITICALCOUNT", "EVENTSOURCE"], a: [0], e: "Emails with results use the ${ANALYTICSDATA} variable." }
      ]
    },
    {
      n: 51,
      title: "Dry Run vs. Run Now vs. Runtime Analytics",
      tags: ["Dry Run", "Run Now", "Runtime Analytics", "preview", "Run History", "real-time", "dynamic attributes"],
      src: "manual",
      def: "<p><b>Dry Run</b> previews a control: it shows the number of matching records without saving them or triggering alerts or actions. <b>Run Now</b> executes the control live: it saves the records to run history and triggers configured emails and actions. <b>Runtime Analytics</b> fetches data from the database in real time while the application runs, with filter values (dynamic attributes) supplied at run time.</p>",
      how: "<ul><li>Lab 9 UC1: Run › <b>Dry Run</b> → verify record count → Run › <b>Run Now</b> → verify → <b>Run History</b>. Lab note: <i>Dry Run will give a preview of the number of records and Run Now will save the records.</i></li><li>Lab 9 UC2: create a <b>Runtime Analytics</b> control (select <b>Save Data</b> before the category), then Run Now and view Intelligence › Analytics History › Analytics History V2.</li><li>Lab glossary: Runtime Analytics data is fetched from the DB in real time while the application is running and displayed graphically by the condition or keyword set.</li><li>Runtime analytics supports dynamic attributes and preventive controls.</li></ul>",
      trap: "<p>Use <b>Dry Run</b> to test a new control safely before alerting anyone. Only <b>Run Now</b> creates run history and fires actions. Runtime Analytics is about <b>real-time data with runtime inputs</b>, not a test mode.</p>",
      ref: "Lab 9 UC1 Task 2 (Dry Run vs Run Now note), UC2; Lab glossary (Runtime Analytics); Lecture: Analytics Controls, Why Saviynt Analytics.",
      qs: [
        { t: "mcq", q: "According to the L100 lab, what is the difference between Dry Run and Run Now?", o: ["Dry Run previews the number of records; Run Now saves the records", "Dry Run deletes records; Run Now restores them", "They are identical", "Dry Run sends emails; Run Now does not"], a: [0], e: "The lab note: Dry Run gives a preview of the number of records and Run Now saves them." },
        { t: "scn", q: "You built a new orphan-account control with a Map action and email alerts. You want to check the row count without notifying anyone. What do you do?", o: ["Run › Dry Run", "Run › Run Now", "Schedule RunAllAnalyticsJob", "Transport it to production"], a: [0], e: "Dry Run previews safely; Run Now executes live with saving and alerting." },
        { t: "mcq", q: "Which statement describes Runtime Analytics?", o: ["Data is fetched from the database in real time while the application runs, with values supplied at run time", "A preview mode that never stores results", "A certification campaign type", "A Transport object"], a: [0], e: "This matches the lab glossary and the runtime/dynamic attribute description." }
      ]
    }
  ]
});

window.SCIP.sections.push({
  id: 9,
  short: "Admin & troubleshooting",
  title: "Admin Functions, Transport & Troubleshooting",
  blurb: "Moving configuration between environments, reading logs, proving who changed what, and how event-based and request-based rules differ.",
  topics: [
    {
      n: 52,
      title: "Transport Feature",
      tags: ["Transport", "export", "import", "ZIP package", "dependencies", "Enhanced Transport", "Composing", "Transport History", "Dev QA Prod"],
      src: "manual",
      def: "<p><b>Transport</b> migrates and reuses Saviynt configurations across environments (Dev → QA → Prod). Admins export selected objects, optionally <b>with dependencies</b>, as a <b>ZIP package</b> and import it into the destination, where import follows a workflow-based request and approval process.</p>",
      how: "<ul><li><b>Export</b>: Admin › Transport › Export Package; select objects; include dependencies; review the export summary.</li><li><b>Import</b>: upload the ZIP; review the breakdown; <b>activate immediately</b> or keep objects in <b>Composing</b> status for review.</li><li><b>Supported objects</b>: SAV Role, Email Template, AnalyticsV1 &amp; V2, Global Configuration, Workflow, Security System, User Groups, Scan Rules, Organization, Roles, Password Policy, Connections, Application Onboarding.</li><li><b>Enhanced Transport</b> (on by default: Global Configurations › Preferences › Enable Enhanced Transport): <b>one transport request at a time</b>; new requests queue with <b>In-Queue</b> status.</li><li>Transport Owners or Members can be included; transport can be driven by <b>APIs</b>; <b>Transport History</b> tracks all imports and exports.</li><li>Best practice: test transports in a sandbox first and document imports for audit.</li></ul>",
      trap: "<p>Forgetting <b>dependencies</b> is the classic failure (for example a workflow without its security system). With Enhanced Transport, a second request isn’t parallel: it waits <b>In-Queue</b>.</p>",
      ref: "Lecture: Admin Functions › Transport (Overview, Enhanced Transport, Objects Supported, Exporting, Importing, History). Lab 10 UC1.",
      qs: [
        { t: "mcq", q: "With Enhanced Transport enabled, what happens if you submit a transport while another is In Progress?", o: ["It is queued with In-Queue status and runs after the current one completes", "Both run in parallel", "The new one is rejected", "The current one is cancelled"], a: [0], e: "Only one transport request is fulfilled at a time; new ones queue." },
        { t: "mcq", q: "During import, what lets you review objects before they take effect?", o: ["Keeping them in Composing status", "Running a Dry Run", "Locking the campaign", "Enabling instant provisioning"], a: [0], e: "You can activate immediately or keep objects in Composing status for review and edits." },
        { t: "multi", q: "Which objects does the Transport feature support? (Select 3)", o: ["SAV Role", "Workflow", "Security System", "User passwords"], a: [0, 1, 2], e: "User passwords aren’t transportable; SAV roles, workflows and security systems are." }
      ]
    },
    {
      n: 53,
      title: "Log Viewer",
      tags: ["Log Viewer", "logs", "keyword", "thread", "service name", "log levels", "WSRETRY", "provisioning comments", "ConnectionJSON"],
      src: "mixed",
      def: "<p>The <b>Log Viewer</b> is Saviynt’s troubleshooting tool for application logs from its microservices (pods). Admins search by keyword, filter by time range and service name, follow a thread, and download logs to find why a job, import, request or provisioning task failed.</p>",
      how: "<ul><li><b>Access</b>: search “Log Viewer” or <b>Admin › Admin Function › Log Viewer</b>.</li><li><b>Features</b>: infinite scrolling, keyword filtering, specific and quick time ranges, contextual search, service name filtering, download logs (CSV), download contextual logs.</li><li><b>Log levels</b>: Error, Warn, Debug, Info, Custom.</li><li><b>Threads</b>: each process runs on a thread; match the thread to the process and time; multi-threaded jobs use several threads.</li><li><b>Common keywords</b>: provisioning issues → <code>WSRETRY</code>, target hostname/URL, user/account id, request number; request → user/account id, thread id; import job → job name, error message from job history; task failure → task ID, provisioning comments.</li><li>Connector payload problems: check the connection’s JSON parameters (for REST connectors, <code>ConnectionJSON</code> and the provisioning JSONs) against the request/response in the logs. <span class='badge verify'>Verify</span></li></ul>",
      trap: "<p>Read the task’s <b>provisioning comments</b> before escalating; they often hold the root cause. Filtering by <b>thread ID</b> isolates one request among many concurrent ones.</p>",
      ref: "Lecture: Admin Functions › Log Viewer (Features, Threading, Commonly Used Keywords, Logs Generated by Pods, Logging Levels, Provisioning Comments). ConnectionJSON detail: verify.",
      qs: [
        { t: "mcq", q: "Which keyword does the lecture recommend for searching logs about provisioning issues?", o: ["WSRETRY", "Breadcrumbs", "Composing", "Recommendation_SystemDefault"], a: [0], e: "For provisioning issues, search WSRETRY, the target host, impacted user/account id or request number." },
        { t: "scn", q: "Many requests are processing at once and you need the log lines for one failing request. What is the best technique?", o: ["Find its thread ID and filter logs by that thread", "Download all logs for the month", "Restart the WSRETRY job", "Disable other users"], a: [0], e: "The lecture: identify the thread ID, then filter logs using it." },
        { t: "multi", q: "Which log levels does Saviynt use? (Select 4)", o: ["Error", "Warn", "Debug", "Info", "Fatal-Only"], a: [0, 1, 2, 3], e: "Levels are Error, Warn, Debug, Info and Custom." }
      ]
    },
    {
      n: 54,
      title: "Audit Trail",
      tags: ["Audit Trail", "who changed what", "compliance", "certificate actions", "Admin Functions"],
      src: "mixed",
      def: "<p>The <b>Audit Trail</b> records administrative and configuration activity in Saviynt Identity Cloud: who did what, to which object, and when. It is the compliance evidence for changes to the platform itself.</p>",
      how: "<ul><li><b>Path</b>: search “Audit Trail” or <b>Admin › Admin Functions › Audit Trail</b> (Lab 2 reviews recent activity there).</li><li>Examples: every certificate management action is recorded in the Audit Trail; configuration changes, global configuration toggles, SAV role edits.</li><li>Filter by user, object and date range; export for auditors. Entries include the acting user, timestamp and source details. <span class='badge verify'>Verify</span> exact columns.</li><li>Pair with Transport History (environment migrations) and campaign reports (attestation).</li></ul>",
      trap: "<p><b>Audit Trail</b> answers “who changed the configuration?”. <b>Log Viewer</b> answers “why did the process fail?”. <b>Request History</b> tracks requests; <b>Transport History</b> tracks migrations.</p>",
      ref: "Lab 2 UC1 Task 1 (Audit Trail path). Lecture: Certificate Management (actions logged in Audit Trail). Column details: verify.",
      qs: [
        { t: "mcq", q: "An auditor asks who changed a global configuration setting last Tuesday. Where do you look?", o: ["Admin › Admin Functions › Audit Trail", "Log Viewer error logs", "Campaign List", "Analytics History V2"], a: [0], e: "The Audit Trail records configuration activity by user and time." },
        { t: "tf", q: "True or False: Certificate management actions are recorded in the Audit Trail.", a: [0], e: "True. The lecture states every certificate action is recorded in the Audit Trail." },
        { t: "mcq", q: "Which tool best answers why a provisioning task failed, rather than who changed a setting?", o: ["Log Viewer", "Audit Trail", "Transport History", "Email Templates"], a: [0], e: "Log Viewer is for troubleshooting process failures; Audit Trail is for change accountability." }
      ]
    },
    {
      n: 55,
      title: "Lifecycle Rules Summary: Event-Based Rules vs. Access-Based Rules",
      tags: ["event-based rules", "access request-based rules", "Request Rules", "Technical Rules", "User Update Rules", "Entitlement Update Rules", "Organization Update Rules", "Execution Trail"],
      src: "manual",
      def: "<p>Saviynt groups identity access rules into two families. <b>Event-based rules</b> react to changes in identity objects: <b>Technical Rules, User Update Rules, Entitlement Update Rules, Organization Update Rules</b>. <b>Access request-based rules</b> act during access requests: <b>Request Rules</b>.</p>",
      how: "<div class='tbl'><table><tr><th>Rule</th><th>Family</th><th>Fires when</th></tr><tr><td>Technical Rule</td><td>Event-based</td><td>User created/imported/updated; birthright</td></tr><tr><td>User Update Rule</td><td>Event-based</td><td>User attribute changes (mover, leaver, rehire)</td></tr><tr><td>Entitlement Update Rule</td><td>Event-based</td><td>Entitlement name, value or ID changes</td></tr><tr><td>Organization Update Rule</td><td>Event-based</td><td>Organization object changes</td></tr><tr><td>Request Rule</td><td>Access request-based</td><td>ARS requests (single, multi-user, bulk); used with the <b>Organization</b> object, for example auto-adding New Delhi entitlements when the city New Delhi is selected</td></tr></table></div><p><b>Execution Trail</b> troubleshoots rules: <b>Action Trail</b> (failed actions on users), <b>Current Rule Trail</b> (failed rule triggers), <b>Archived Rule Trail</b> (successfully executed rules).</p>",
      trap: "<p>The manual’s label is <b>Access Request-Based Rules</b> (Request Rules), not generic “access-based”. Request rules pair with the <b>Organization</b> object. In Execution Trail, <b>Archived = successful</b>, Current = failed.</p>",
      ref: "Lecture: Introduction to Policies › Different Types of Rules in Saviynt; Execution Trail; Key Takeaways.",
      qs: [
        { t: "mcq", q: "Which rule is the access request-based rule in Saviynt?", o: ["Request Rule", "Technical Rule", "User Update Rule", "Entitlement Update Rule"], a: [0], e: "Request Rules are access request-based; the others are event-based." },
        { t: "multi", q: "Which are event-based rules? (Select 3)", o: ["Technical Rules", "User Update Rules", "Entitlement Update Rules", "Request Rules"], a: [0, 1, 2], e: "Organization Update Rules are also event-based; Request Rules are access request-based." },
        { t: "mcq", q: "Which Execution Trail page lists successfully executed rules?", o: ["Archived Rule Trail", "Current Rule Trail", "Action Trail", "Transport History"], a: [0], e: "Archived Rule Trail shows successfully executed rules; Current Rule Trail shows failed triggers." },
        { t: "scn", q: "When someone requests access to an endpoint and selects city = New Delhi, specific New Delhi entitlements should be added automatically. What do you configure?", o: ["A Request Rule with the Organization object", "A Technical Rule on startdate", "A User Update Rule on department", "A Transport package"], a: [0], e: "This is the lecture’s request rule example, used in conjunction with the Organization identity object." }
      ]
    }
  ]
});
