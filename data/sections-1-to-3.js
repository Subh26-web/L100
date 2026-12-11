/* SCIP L100 — Sections 1 to 3: topic dictionary entries and exam questions.
   Grounded in the Saviynt IGA L100 Lecture Manual and Lab Manual.
   src: "manual" = stated in the manuals; "mixed" = manual core plus a verify note; "verify" = beyond the manuals.
   Question types: mcq, multi, tf, scn. "a" holds the indexes of correct options in "o". */
window.SCIP = window.SCIP || { sections: [] };

window.SCIP.sections.push({
  id: 1,
  short: "Building blocks",
  title: "Identity Cloud Building Blocks & Core Architecture",
  blurb: "IGA fundamentals, the converged Saviynt Identity Cloud, the layered architecture, identity types, the data model and the core tables.",
  topics: [
    {
      n: 1,
      title: "What is IGA (Identity Governance & Administration)?",
      tags: ["IGA", "compliance", "audit", "access management", "SSO", "least privilege"],
      src: "mixed",
      def: "<p><b>Identity Governance and Administration (IGA)</b> is the set of processes and controls that manage the full lifecycle of identity access, from provisioning to de-provisioning, while proving compliance. Its goal: <i>the right people get the right access to the right resources at the right time, and do the right things with that access.</i></p><p>IGA answers three questions: <b>Who has access to what? Why do they need it? What will they do with it?</b></p>",
      how: "<p>The L100 lecture lists what IGA does:</p><ul><li>Assists in auditing and meeting compliance standards (SOX, audits, regulators).</li><li>Manages the full lifecycle of identity access (provisioning to de-provisioning).</li><li>Automates access reviews, certifications and segregation of duties (SoD) checks.</li><li>Provides visibility and control over user access, improving accountability.</li><li>Prevents unauthorized access through policy enforcement.</li></ul><p>Its three verbs: <b>Apply</b> (processes across systems), <b>Define and Enforce</b> (policy for security and compliance), <b>Ensure</b> (right access, used appropriately).</p>",
      trap: "<p><b>IGA vs. Access Management (AM / SSO):</b> AM decides <i>whether a user can log in right now</i> (authentication, SSO, MFA). IGA decides <i>what access the user should hold</i> and proves it (requests, approvals, certifications, SoD, JML). In Saviynt, SAML SSO is how users <i>authenticate</i> to the Identity Cloud; SAV roles decide what they can <i>do</i> there.</p>",
      ref: "Lecture: Identity Cloud Building Blocks › Introduction to IGA. AM/SSO contrast is general IAM knowledge.",
      qs: [
        { t: "mcq", q: "Which set of questions does IGA help an organization answer?", o: ["Who has access to what, why they need it, and what they will do with it", "Which password policy, MFA factor and session timeout to use", "Which network segment, firewall rule and VPN profile a user gets", "Which SIEM alerts to raise for failed logins"], a: [0], e: "The lecture frames IGA around three questions: who has access to what resources, why users need that access, and what they will do with it. The other options describe authentication or network security." },
        { t: "multi", q: "Which of the following are core IGA capabilities described in the L100 lecture? (Select 3)", o: ["Automating access reviews, certifications and SoD checks", "Managing the identity access lifecycle from provisioning to de-provisioning", "Assisting with audit and compliance standards", "Issuing MFA push notifications at login"], a: [0, 1, 2], e: "IGA covers lifecycle management, automated reviews and SoD, and audit support. MFA at login is an access-management (authentication) function." },
        { t: "tf", q: "True or False: SSO alone satisfies an auditor’s request to show who approved a user’s access to a finance application and when it was last reviewed.", a: [1], e: "False. SSO authenticates users. Approval history and periodic certification evidence come from IGA processes (ARS and certifications)." }
      ]
    },
    {
      n: 2,
      title: "What is the Saviynt IGA Platform (EIC)?",
      tags: ["EIC", "Enterprise Identity Cloud", "converged", "SaaS", "cloud-native", "IGA PAM AAG EIM ISPM"],
      src: "manual",
      def: "<p><b>Saviynt Identity Cloud</b>, also called <b>Enterprise Identity Cloud (EIC)</b>, is a single, <b>converged</b>, cloud-native SaaS platform that unifies identity disciplines that are usually siloed: IGA, Privileged Access Management, Application Access Governance, External Identity Management and Identity Security Posture Management, under one interface and one governance model.</p>",
      how: "<p><b>Converged pillars</b> (lecture, About Saviynt):</p><ul><li><b>IGA</b> — the foundation: JML lifecycle, access requests, certifications.</li><li><b>PAM</b> — securing the most powerful accounts, governed in the same framework.</li><li><b>AAG</b> (Application Access Governance) — SoD and compliance deep inside ERP/HR apps.</li><li><b>EIM</b> (External Identity Management) — vendors, partners, contractors.</li><li><b>ISPM</b> — proactive, continuous posture monitoring.</li><li>Plus Intelligent Recommendations, a Single Interface, and Copilot/ChatOps.</li></ul><p><b>Why Saviynt</b>: Cloud Architected, Inherent Intelligence, Convergence, Compliance Controls. Business outcomes: Security (ISPM, PAM), Compliance (AAG, IGA certifications), Productivity (Copilot, single interface).</p>",
      trap: "<p>“Converged” is the keyword: one platform and one UI across IGA, PAM, AAG, EIM and ISPM, not separate products stitched together. The four differentiators are <b>Cloud Architected · Inherent Intelligence · Convergence · Compliance Controls</b>.</p>",
      ref: "Lecture: Saviynt Overview › About Saviynt; Introduction to IGA › Why Saviynt. Lab glossary: “Saviynt Identity Cloud console, AKA Enterprise Identity Cloud (EIC)”.",
      qs: [
        { t: "mcq", q: "Which statement best describes Saviynt Enterprise Identity Cloud (EIC)?", o: ["A converged, cloud-native platform that unifies IGA, PAM, AAG, EIM and ISPM in one interface", "An on-premises provisioning engine that requires a separate PAM product", "A single sign-on broker that federates users to SaaS apps", "A SIEM that correlates identity log events"], a: [0], e: "The lecture stresses convergence: IGA, PAM, AAG, EIM and ISPM on one secure, scalable, cloud-native foundation with a single interface." },
        { t: "multi", q: "Which four reasons does the L100 lecture give for Saviynt being the best IGA solution? (Select 4)", o: ["Cloud Architected", "Inherent Intelligence", "Convergence", "Compliance Controls", "On-premises appliance licensing"], a: [0, 1, 2, 3], e: "The four reasons are Cloud Architected, Inherent Intelligence, Convergence and Compliance Controls." },
        { t: "mcq", q: "Which converged pillar extends SoD enforcement deep into ERP and HR applications?", o: ["Application Access Governance (AAG)", "External Identity Management (EIM)", "Identity Security Posture Management (ISPM)", "Privileged Access Management (PAM)"], a: [0], e: "AAG extends compliance and SoD enforcement into critical business applications such as ERP and HR." }
      ]
    },
    {
      n: 3,
      title: "Saviynt Three-Layer Architecture",
      tags: ["UI layer", "Business Logic layer", "Data layer", "microservices", "architecture"],
      src: "manual",
      def: "<p>Saviynt Identity Cloud is a cloud-native <b>microservices</b> platform with a <b>layered architecture</b> of three layers: the <b>User Interface Layer</b> (interaction), the <b>Business Logic Layer</b> (processing) and the <b>Data Layer</b> (storage and retrieval).</p>",
      how: "<div class='tbl'><table><tr><th>Layer</th><th>What it handles</th></tr><tr><td>User Interface</td><td>Web UI and mobile experience, dashboards, request forms, certification screens, admin pages.</td></tr><tr><td>Business Logic</td><td>Processing: workflows and approvals, rules (technical / user update), jobs, connectors, provisioning tasks, analytics execution.</td></tr><tr><td>Data</td><td>Storage and retrieval: the identity repository schema (users, accounts, entitlements, roles) plus Elasticsearch for indexed analytics data.</td></tr></table></div><p>Microservices highlights: designed for web-scale growth, independent scaling of components, rapid feature deployment, faster time-to-value.</p>",
      trap: "<p>Know the exact layer names: <b>User Interface Layer, Business Logic Layer, Data Layer</b>. The benefit of microservices is <i>independent scaling of specific components</i>, which removes bottlenecks. It is not a monolith.</p>",
      ref: "Lecture: Introduction to IGA › Cloud-Native Microservices Architecture Highlights.",
      qs: [
        { t: "mcq", q: "Which three layers make up Saviynt’s layered architecture?", o: ["User Interface Layer, Business Logic Layer, Data Layer", "Presentation, Integration, Network layers", "Connector, Endpoint, Security System layers", "Identity, Access, Audit layers"], a: [0], e: "The lecture names the User Interface Layer for interaction, the Business Logic Layer for processing and the Data Layer for storage and retrieval." },
        { t: "mcq", q: "What is the main benefit of Saviynt being built on microservices rather than a monolith?", o: ["Specific components can scale independently, eliminating bottlenecks", "It removes the need for any database", "It allows only one release per year for stability", "It requires customers to host each service on-premises"], a: [0], e: "Microservices enable independent scaling of specific components and frequent release cycles." },
        { t: "tf", q: "True or False: Executing an approval workflow and running a provisioning job are Data Layer responsibilities.", a: [1], e: "False. Workflow execution and jobs are processing, which belongs to the Business Logic Layer. The Data Layer stores and retrieves data." }
      ]
    },
    {
      n: 4,
      title: "Human vs. Non-Human (Silicon) Identities",
      tags: ["silicon identity", "non-human", "machine identity", "bots", "IoT", "RPA", "ownership"],
      src: "mixed",
      def: "<p><b>Human identities</b> are people: employees, contractors, customers, partners, vendors, students. <b>Non-human (silicon) identities</b> are entities such as service accounts, IoT devices, bots, robotic process automation (RPA) and workloads. Both need governance to answer: <i>Who has access to what? What does the access secure? Is it used appropriately?</i></p>",
      how: "<ul><li>Humans arrive through HR/authoritative sources and follow the JML lifecycle (joiner, mover, leaver).</li><li>Silicon identities have no HR record and no manager, so governance rests on an <b>accountable owner</b> (for example a service account owner), periodic <b>Service Account Owner</b> certification, and correlation as a service/system account rather than an orphan.</li><li>ISPM trend from the lecture: a <b>45% increase in non-human accounts not under governance</b>.</li></ul>",
      trap: "<p>“Silicon” is Saviynt’s word for non-human identities. The key difference is <b>ownership</b>: a non-human identity has no manager to review it, so it must have a named owner and its own review (Service Account Owner campaign). Unowned service accounts look like orphans.</p>",
      ref: "Lecture: Introduction to IGA › Securing Diverse Identities: Human and Silicon; Introduction to ISPM › Trends. Ownership practice is standard IGA guidance.",
      qs: [
        { t: "multi", q: "Which of the following are non-human (silicon) identities? (Select 3)", o: ["A service account used by a batch job", "An IoT sensor", "An RPA bot", "A contractor on a 6-month assignment"], a: [0, 1, 2], e: "Service accounts, IoT devices and bots/RPA are non-human. A contractor is a human identity, even if temporary." },
        { t: "scn", q: "An audit finds 300 service accounts in Active Directory with no linked user and no reviewer. What is the best governance approach in Saviynt?", o: ["Assign an accountable owner to each service account and certify them in a Service Account Owner campaign", "Delete all 300 accounts immediately", "Map every service account to the CIO’s identity", "Exclude service accounts from imports so they stop appearing"], a: [0], e: "Non-human accounts need named owners and periodic review. Bulk deletion risks outages; mapping to one executive hides accountability; excluding them removes visibility." },
        { t: "tf", q: "True or False: Non-human identities follow the same HR-driven joiner-mover-leaver feed as employees.", a: [1], e: "False. Silicon identities have no HR record; they are governed through ownership and owner-based certification." }
      ]
    },
    {
      n: 5,
      title: "Privileged Accounts, Bots, Service Accounts & Workloads",
      tags: ["privileged account", "service account", "bot", "workload", "Firefighter", "JIT", "Emergency ID"],
      src: "mixed",
      def: "<p><b>Privileged accounts</b> carry elevated rights (system admins, root, DBA). <b>Service accounts</b> are non-interactive accounts used by applications or scripts. <b>Bots</b> (RPA) are software agents that act like a user. <b>Workloads</b> are cloud compute identities (VMs, containers, functions) that call other services.</p>",
      how: "<ul><li><b>Correlation type:</b> Saviynt tracks accounts not tied to a person as <b>Orphan, Service, System</b>, etc. (lecture: Access Building Blocks).</li><li><b>Certification:</b> <b>Service Account Owner</b> certification — owners review and certify service accounts and their access.</li><li><b>Privileged access requests:</b> ARS supports <b>Emergency Role</b> requests (temporary role) and <b>Emergency ID</b> requests (a privileged ID for a limited time). Firefighter is a role type.</li><li><b>Just-in-Time Access (JITA)</b> removes standing access to high-risk permissions and shared accounts, granting it on demand and revoking it after use.</li><li><b>PAM</b> pillar enforces JIT access on cloud workloads.</li></ul>",
      trap: "<p>A <b>service account is not an orphan</b> if it has a recorded owner and correct account type. <b>Emergency/Firefighter</b> access is always time-bound. JITA’s purpose is to <i>eliminate standing privilege</i>.</p>",
      ref: "Lecture: Access Building Blocks; Access Request Types (Emergency Role / Emergency ID); Introduction to JITA; Certification Types. Workload definition is general PAM knowledge.",
      qs: [
        { t: "mcq", q: "What is the main purpose of Saviynt Just-in-Time Access (JITA)?", o: ["Eliminate standing access to high-risk permissions and shared accounts by granting it only when needed", "Grant all privileged access permanently at hire", "Replace certifications for privileged users", "Synchronize passwords between AD and LDAP"], a: [0], e: "JITA grants temporary access to high-risk entitlements and shared accounts on demand and revokes it after use, removing standing privilege." },
        { t: "mcq", q: "Which certification type lets owners review and certify service accounts and the access each one holds?", o: ["Service Account Owner", "User Manager", "Self-Certification", "Organization Owner"], a: [0], e: "The Service Account Owner certification is used by service account owners to review and certify service accounts and their access." },
        { t: "scn", q: "A DBA needs elevated production access for two hours to fix an incident, outside the normal approval path. Which ARS request type fits best?", o: ["Emergency ID / Emergency Role request (time-bound privileged access)", "A permanent Enterprise Role request", "A Self-Certification", "A Technical Rule for the DBA’s department"], a: [0], e: "Emergency requests provide temporary, time-bound privileged access. Permanent roles and birthright rules would leave standing privilege." }
      ]
    },
    {
      n: 6,
      title: "Signs of a Successful IGA Program",
      tags: ["success", "least privilege", "exception-based", "TCO", "audit", "zero-day", "JML automation"],
      src: "manual",
      def: "<p>The L100 lecture lists the signs that an IGA program is working: work shifts from IT to the business, access arrives at the right time, requests become <b>exception-based</b>, <b>least privilege</b> is enforced, audits clear, <b>Total Cost of Ownership (TCO)</b> stays low, and all critical applications are cataloged and governed.</p>",
      how: "<p>Measurable outcomes to quote in interviews:</p><ul><li><b>Fewer orphan accounts</b> (correlation plus leaver automation).</li><li><b>Automated JML</b>: birthright access on day one or before (zero-day provisioning), automatic revocation for leavers.</li><li><b>Exception-based requests</b>: most access arrives through rules and roles, so ARS handles exceptions only.</li><li><b>Faster audit closure</b>: certifications with evidence and audit trail.</li><li><b>Least privilege</b>: excess access removed in reviews and through ISPM insights.</li><li>Lower TCO and broad application coverage (cataloged apps).</li></ul>",
      trap: "<p>“Access requests become <b>exception-based</b>” is a success sign, not a failure: it means birthright rules and roles cover routine access. High request volume for standard access suggests weak role/rule design.</p>",
      ref: "Lecture: Introduction to IGA › Signs of a Successful IGA.",
      qs: [
        { t: "multi", q: "Which are signs of a successful IGA program per the L100 lecture? (Select 3)", o: ["Access requests become exception-based", "Adherence to the least privilege principle", "A lower Total Cost of Ownership", "Every access change needs a helpdesk ticket"], a: [0, 1, 2], e: "Exception-based requests, least privilege and lower TCO are listed. Heavy ticket dependence indicates the opposite." },
        { t: "tf", q: "True or False: A falling number of access requests for standard job access can indicate that birthright rules are working well.", a: [0], e: "True. When technical rules and roles grant routine access automatically, requests become exception-based." },
        { t: "mcq", q: "Which metric best shows the leaver process is effective?", o: ["Fewer active accounts belonging to terminated users or no user at all (orphans)", "More SAV roles created per month", "More email templates configured", "More endpoints per security system"], a: [0], e: "Effective leaver automation removes access for terminated users and reduces orphan accounts." }
      ]
    },
    {
      n: 7,
      title: "Core Identity Objects: Identity (User), Account, Entitlement & Role",
      tags: ["user", "identity", "account", "entitlement", "role", "access building blocks"],
      src: "manual",
      def: "<p>The four <b>access building blocks</b>: a <b>User</b> is the digital representation of a person in the identity repository; an <b>Account</b> is a user’s representation in an application’s account repository; an <b>Entitlement</b> is a privilege granted (group, role, permission, responsibility); a <b>Role</b> is a collection of entitlements assigned to a user.</p>",
      how: "<ul><li><b>User</b>: one entry per identity, uniquely identified (for example by username). Users can log in to Saviynt to view and manage access according to their SAV role.</li><li><b>Account</b>: reconciled from target apps; linked to users by the <b>correlation rule</b>. Accounts not related to a user are managed as Orphan, Service, System, etc. Usually one account per app, but service/admin/secondary accounts add more.</li><li><b>Entitlement</b>: attached to accounts; Saviynt supports a hierarchical entitlement model (parent/child entitlements).</li><li><b>Role</b>: a logical Saviynt object (types such as Enterprise, Application, Firefighter).</li></ul>",
      trap: "<p>Entitlements attach to <b>accounts</b>, not directly to users. A user “has” an entitlement because one of their correlated accounts holds it. A role is a <b>collection of entitlements</b>; it is not an account.</p>",
      ref: "Lecture: IGA Concepts and Terminologies › The Access Building Blocks.",
      qs: [
        { t: "mcq", q: "______ is a collection of entitlements assigned to a user.", o: ["Role", "Account", "Endpoint", "Security System"], a: [0], e: "The lecture defines a role as a collection of entitlements assigned to a user." },
        { t: "mcq", q: "In Saviynt, how does an imported account become linked to a user?", o: ["Through the account correlation rule", "Through the SAV role", "Through the email template", "Through the Transport package"], a: [0], e: "Accounts are reconciled from target apps and associated with users based on the correlation rule." },
        { t: "tf", q: "True or False: Each identity has only one entry in the Saviynt identity repository, while that identity may own several accounts.", a: [0], e: "True. A user has one identity record; it can correlate to several accounts (one per app, plus service/admin/secondary accounts)." }
      ]
    },
    {
      n: 8,
      title: "Saviynt Data Model Hierarchy & Cardinality Ratios",
      tags: ["data model", "cardinality", "1:N", "Connection", "Security System", "Endpoint", "Entitlement Type", "Entitlement Value"],
      src: "mixed",
      def: "<p>The Saviynt data model links a <b>Connection/Connector</b> to a <b>Security System</b> (application category), which hosts <b>Endpoints</b> (actual applications). Each endpoint has <b>Entitlement Types</b> (categories of access), each holding <b>Entitlement Values</b> (specific access items), which map to <b>Accounts</b>, which correlate to <b>Users</b>.</p>",
      how: "<div class='tbl'><table><tr><th>Relationship</th><th>Cardinality</th><th>Example</th></tr><tr><td>Connection : Security System</td><td>1 : 1 (per purpose)</td><td>AD connection ↔ AD security system</td></tr><tr><td>Security System : Endpoint</td><td>1 : N</td><td>Office 365 → Word, Excel, PowerPoint; AppServer → Dev, QA, Prod</td></tr><tr><td>Endpoint : Entitlement Type</td><td>1 : N</td><td>AD endpoint → AD Group, OU</td></tr><tr><td>Entitlement Type : Entitlement Value</td><td>1 : N</td><td>AD Group → CN=Training, CN=Finance</td></tr><tr><td>Entitlement Value : Account</td><td>N : N</td><td>Many accounts in many groups (<code>account_entitlements1</code>)</td></tr><tr><td>Account : User</td><td>N : 1</td><td>jdoe → AD account + SAP account</td></tr></table></div>",
      trap: "<ul><li>The lecture says the security system to endpoint relationship <i>can be</i> one-to-many; the lab notes they <i>usually</i> map 1-1 in practice. On the exam, the structural answer is <b>1 : N</b>.</li><li>A security system can use <b>separate connections for import and provisioning</b> (hybrid model), so “1 : 1” for Connection : Security System is per purpose. <span class='badge verify'>Verify</span></li><li>Account : User is N : 1 for normal accounts, but the <code>user_accounts</code> mapping table allows a shared account to map to more than one user.</li></ul>",
      ref: "Lecture: Connected Application Onboarding › Saviynt Data Model (Examples 1 and 2), Onboard Application. Lab 2 UC2 note on 1-1 mapping.",
      qs: [
        { t: "mcq", q: "What is the cardinality between a Security System and its Endpoints?", o: ["One-to-many (1 : N)", "Many-to-one (N : 1)", "Always one-to-one", "Many-to-many with no parent"], a: [0], e: "An endpoint is a child object of a security system, and multiple endpoints can belong to the same security system (for example AppServer Dev, QA, Prod)." },
        { t: "mcq", q: "In the AD data model example, “AD Group” is a(n) ______ and “CN=Training” is a(n) ______.", o: ["Entitlement Type; Entitlement Value", "Endpoint; Account", "Security System; Entitlement Type", "Entitlement Value; Entitlement Type"], a: [0], e: "Entitlement Types are categories of access (AD Group, S3 Bucket); Entitlement Values are the specific items (CN=Training, a specific bucket)." },
        { t: "scn", q: "Your company wants AppServer Dev, QA and Prod governed with the same connection and approval workflows but tracked separately. How should you model them?", o: ["One AppServer security system with three endpoints", "Three security systems with one endpoint each, sharing nothing", "One endpoint with three entitlement types", "Three users with three accounts"], a: [0], e: "Security systems group endpoints that share the same connection and business process workflows. The lecture uses exactly this AppServer Dev/QA/Prod example." },
        { t: "tf", q: "True or False: The relationship between entitlement values and accounts is many-to-many.", a: [0], e: "True. One account can hold many entitlement values and one entitlement value can be held by many accounts; the account_entitlements1 table stores the mapping." }
      ]
    },
    {
      n: 9,
      title: "Core Database Tables & Naming Conventions",
      tags: ["users", "accounts", "user_accounts", "account_entitlements1", "entitlement_types", "entitlement_values", "schema", "Data Analyzer"],
      src: "mixed",
      def: "<p>The <b>Identity Repository Schema Model</b> is the blueprint of Saviynt’s tables, columns and relationships. Knowing the key tables lets you write analytics queries, troubleshoot and build reports.</p>",
      how: "<div class='tbl'><table><tr><th>Table</th><th>Stores</th></tr><tr><td><code>users</code></td><td>All user (identity) details: user keys, names, status, attributes, customproperty1–65.</td></tr><tr><td><code>accounts</code></td><td>Account details across applications, including account keys and endpoint association.</td></tr><tr><td><code>user_accounts</code></td><td>Which users have access to which accounts, and how many accounts a user can access.</td></tr><tr><td><code>account_entitlements1</code></td><td>Mapping of accounts to their entitlements.</td></tr><tr><td><code>entitlement_values</code></td><td>Entitlements associated with each entitlement type.</td></tr><tr><td><code>entitlement_types</code></td><td>Categories of access defined per endpoint (for example AD Group).</td></tr></table></div><p>Query them read-only through <b>Data Analyzer</b> (needs ROLE_ADMIN, ROLE_ADMIN_SAVIYNTSUPPORT, or a custom SAV role with Admin: Data Analyzer access) or in SQL analytics controls.</p>",
      trap: "<p>The account-to-entitlement mapping table is <code>account_entitlements1</code> (note the <b>1</b>). The user-to-account link is <code>user_accounts</code>, not a column on <code>accounts</code>. <code>entitlement_types</code> is not in the lecture’s key-table slide; it is in the schema reference. <span class='badge verify'>Verify</span></p>",
      ref: "Lecture: Architecture and Database Schema › Few Key Tables; Saviynt Intelligence › Data Analyzer.",
      qs: [
        { t: "mcq", q: "Which table maps which users have access to which accounts?", o: ["user_accounts", "accounts", "account_entitlements1", "entitlement_values"], a: [0], e: "user_accounts stores which users have access to which accounts and how many accounts a user can access." },
        { t: "mcq", q: "Which table holds the mapping between accounts and their entitlements?", o: ["account_entitlements1", "user_accounts", "users", "entitlement_types"], a: [0], e: "account_entitlements1 provides mapping details of access to accounts and associated entitlements." },
        { t: "scn", q: "An auditor wants a list of all active accounts with no linked user on the Siebel endpoint. Which tables must your SQL analytics query use at minimum?", o: ["accounts (filtered by endpoint and status) with a LEFT JOIN to user_accounts where no mapping exists", "users joined to entitlement_values", "entitlement_types only", "account_entitlements1 only"], a: [0], e: "Orphans are accounts with no user mapping, so you query accounts and check for missing rows in user_accounts." }
      ]
    },
    {
      n: 10,
      title: "What is ISPM (Identity Security Posture Management)?",
      tags: ["ISPM", "posture", "Zero Trust", "misconfiguration", "toxic permissions", "excessive privilege"],
      src: "manual",
      def: "<p><b>ISPM</b> is an advanced, <b>proactive, continuous-monitoring</b> layer that centralizes visibility into identity, access and related risks. It detects identity misconfigurations, policy drift, toxic or excessive permissions, and ungoverned identities before they are exploited, supporting <b>Zero Trust</b>.</p>",
      how: "<ul><li>Identify, assess and mitigate identity risks before attacks.</li><li>Automate detection of vulnerabilities; enforce policy through configuration management.</li><li>AI-powered security lake unifying identity data; interactive dashboards; self-service insights without BI tools or code.</li><li>Trends driving ISPM: 3–5 secret vaults with no visibility; fewer than 1–2% revokes on sensitive access; 60%+ entitlements and roles lacking descriptions; 52% of birthright policies outdated; 45% more non-human accounts not under governance.</li></ul>",
      trap: "<p>ISPM is <b>proactive and continuous</b> (posture), unlike a periodic certification campaign. Certifications review access at a point in time; ISPM watches for drift all the time.</p>",
      ref: "Lecture: Saviynt Intelligence › Introduction to ISPM; About Saviynt.",
      qs: [
        { t: "mcq", q: "Which description best fits ISPM?", o: ["A proactive, continuous layer that detects identity misconfigurations and risky access to enforce Zero Trust", "A quarterly access review campaign", "A connector type for HR systems", "The SAML SSO configuration page"], a: [0], e: "ISPM proactively and continuously monitors identity posture, misconfigurations and drift." },
        { t: "multi", q: "Which statistics does the L100 lecture cite as trends driving ISPM? (Select 2)", o: ["52% of birthright policies are outdated", "45% increase in non-human accounts not under governance", "90% of users have MFA disabled", "All SAV roles are unused"], a: [0, 1], e: "The lecture lists outdated birthright policies (52%) and a 45% increase in ungoverned non-human accounts, among others." },
        { t: "tf", q: "True or False: ISPM replaces the need for access certifications.", a: [1], e: "False. ISPM complements certifications with continuous posture monitoring; certifications still provide attestation evidence." }
      ]
    },
    {
      n: 11,
      title: "What is PAM (Privileged Access Management) & External Identity Management?",
      tags: ["PAM", "CPAM", "EIM", "external identity", "B2B", "vendors", "partners", "JIT"],
      src: "mixed",
      def: "<p><b>PAM</b> secures the most powerful accounts (system admins, root) and enforces Just-in-Time access on cloud workloads, governed in the same framework as IGA. <b>External Identity Management (EIM)</b> extends governance beyond employees to <b>vendors, partners and contractors</b> across the enterprise ecosystem.</p>",
      how: "<ul><li><b>PAM in EIC</b>: privileged accounts are onboarded and governed alongside regular access; JIT / emergency elevation replaces standing privilege; privileged access is reviewed in the same certification model. Saviynt markets this as Cloud PAM (CPAM). <span class='badge verify'>Verify</span></li><li><b>EIM</b>: third-party identities are onboarded and governed (sponsorship, time-bound access, Organization Owner certification to certify, revoke or decommission vendors and maintain organization memberships).</li><li>Both sit under the <b>Single Interface</b> of the converged platform.</li></ul>",
      trap: "<p>PAM is about <b>privileged accounts and elevation</b>; EIM is about <b>who the external person is and who sponsors them</b>. Vendor membership reviews use the <b>Organization Owner</b> certification type.</p>",
      ref: "Lecture: Saviynt Overview › About Saviynt (PAM, EIM); Certification Types (Organization Owner). CPAM name is product marketing, verify in docs.",
      qs: [
        { t: "mcq", q: "Which converged pillar governs third-party vendors, partners and contractors?", o: ["External Identity Management (EIM)", "Privileged Access Management (PAM)", "ISPM", "Data Analyzer"], a: [0], e: "EIM extends governance to the complete ecosystem: vendors, partners and contractors." },
        { t: "mcq", q: "Which certification type lets organization owners certify, revoke or decommission vendors and maintain organization memberships?", o: ["Organization Owner", "Entitlement Owner", "Role Owner", "Application Owner Metadata"], a: [0], e: "Organization Owner certification is used to certify, revoke or decommission vendors and maintain organization memberships." },
        { t: "tf", q: "True or False: In Saviynt’s converged model, privileged access is managed within the same governance framework as IGA.", a: [0], e: "True. The lecture states PAM is managed within the same governance framework, under a single interface." }
      ]
    }
  ]
});

window.SCIP.sections.push({
  id: 2,
  short: "Identity warehouse",
  title: "Building Identity Warehouse & SAV Roles",
  blurb: "Getting identities into Saviynt, naming and correlating accounts, orphans, and controlling who can do what in the Saviynt UI.",
  topics: [
    {
      n: 12,
      title: "Identity Warehouse Concepts",
      tags: ["identity warehouse", "identity repository", "centralized", "validate", "jdoe"],
      src: "manual",
      def: "<p>The <b>Identity Warehouse</b> (identity repository) is Saviynt’s centralized store of <b>identities, accounts, entitlements and roles</b> and the relationships among them. It is the single source that requests, rules, certifications and analytics run against.</p>",
      how: "<ul><li>Fed by user imports (HRMS, CSV, API, manual) and application imports (accounts and entitlements).</li><li>Correlation rules link accounts to identities; unlinked accounts appear as orphans.</li><li>Validate it at <b>Admin › Identity Repository › Users</b>: open a user (lab: <code>jdoe</code>) and confirm their correlated accounts across endpoints (Lab 5 UC5).</li><li>Security systems and endpoints live under <b>Admin › Identity Repository › Security System</b>.</li></ul>",
      trap: "<p>The warehouse is only as good as <b>correlation</b>. If accounts import but don’t correlate, the user appears to have no access and the accounts become orphans. Validate correlation after every import.</p>",
      ref: "Lab 5 UC5: Validate Identity Warehouse Data; Lab 2 UC2. Lecture: Introduction to User Import (Centralized Identity Governance).",
      qs: [
        { t: "mcq", q: "Where do you validate that a user’s imported accounts are correlated in the Identity Warehouse?", o: ["Admin › Identity Repository › Users, then open the user and check their accounts", "Admin › Transport › Export Package", "Admin › Log Viewer", "Certifications › Campaign List"], a: [0], e: "Lab 5 UC5 validates correlated accounts by opening the user under Admin › Identity Repository › Users." },
        { t: "multi", q: "Which object types does the Identity Warehouse centralize? (Select 4)", o: ["Identities (users)", "Accounts", "Entitlements", "Roles", "SMTP server logs"], a: [0, 1, 2, 3], e: "The warehouse holds identities, accounts, entitlements and roles plus their relationships." },
        { t: "tf", q: "True or False: An account that imports successfully but matches no correlation rule still counts as the user’s access.", a: [1], e: "False. Without correlation it is not linked to a user; it becomes an orphan account." }
      ]
    },
    {
      n: 13,
      title: "Ways to Create or Import Users (Identities)",
      tags: ["user import", "connected", "disconnected", "CSV", "REST API", "manual create", "Upload & Preview", "Import Now"],
      src: "manual",
      def: "<p>Saviynt has four methods to create users: <b>Connected</b> (a live, automated pull from an authoritative source through a connector), <b>Disconnected</b> (flat files such as CSV when no live connection exists), <b>API</b> (a real-time push from an external app) and <b>Manual</b> (one-off users created in the UI).</p>",
      how: "<ul><li><b>Connected</b>: for example the Workday connector; Saviynt pulls users and keeps them in sync, triggering provisioning or de-provisioning based on HR status.</li><li><b>Disconnected</b>: prepare the CSV, upload in the UI, map columns to the identity schema, <b>Upload &amp; Preview</b>, then <b>Import Now</b>.</li><li><b>API</b>: an external app pushes users in real time through REST.</li><li><b>Manual</b>: create the user in the UI and add it to the repository instantly.</li><li>An <b>inline preprocessor</b> can normalize data with custom code during import (special characters, lookups, avoiding DB locks).</li></ul>",
      trap: "<p><b>Import user vs. create user</b>: import brings many records from a source (connected or file); create is a single manual entry. The preview step exists to validate data before committing.</p>",
      ref: "Lecture: Identity Management – Integration with HRMS › Methods to Create Users, Data Transformation, Disconnected User Import. Lab 4.",
      qs: [
        { t: "mcq", q: "Which user creation method is a real-time push initiated by an external application?", o: ["API", "Connected", "Disconnected", "Manual"], a: [0], e: "The API method is a real-time push; connected import is a pull by Saviynt from the authoritative source." },
        { t: "mcq", q: "During a CSV user import, what lets you check the data before committing it?", o: ["Upload & Preview, then Import Now", "Dry Run in Analytics", "Send for Approval", "Transport History"], a: [0], e: "After uploading, you preview the records; selecting Import Now uploads them into Saviynt." },
        { t: "scn", q: "A legacy HR system has no connector and exports a nightly file. Which method should you use?", o: ["Disconnected (file-based) user import", "Connected Workday import", "Manual creation for each user", "Transport package"], a: [0], e: "Disconnected import uses flat files such as CSV when a live connection isn’t available." }
      ]
    },
    {
      n: 14,
      title: "Out-of-the-Box (OOTB) HRMS Connectors",
      tags: ["HRMS", "Workday", "SuccessFactors", "BambooHR", "authoritative source", "full import", "incremental import", "termination flag"],
      src: "mixed",
      def: "<p>An <b>authoritative source</b> is the system of record for identities, usually an HRMS. Saviynt provides <b>out-of-the-box connectors</b> (Workday, SAP SuccessFactors, and others) that pull users directly into the identity repository and keep them in sync.</p>",
      how: "<ul><li>Configure the connector (for example Workday) with connection parameters; schedule the user import job.</li><li><b>Full import</b> reads all records; <b>incremental import</b> reads only records changed since the last run (faster, for frequent schedules).</li><li>Best practices from the lecture: prefer OOTB connectors over custom/generic REST; use batch size for performance; map the HR unique attribute to <b>username</b> so the user-to-manager link is maintained; map the HR <b>termination flag to the status field</b> so the identity deactivates on termination; use inline processing for calculated attributes.</li><li>When several sources feed the same identity, define precedence so the authoritative source wins. <span class='badge verify'>Verify</span></li></ul>",
      trap: "<p>If terminations in HR don’t disable users in Saviynt, check that the <b>termination flag is mapped to status</b>. If manager links break, check that the HR unique ID maps to <b>username</b>.</p>",
      ref: "Lecture: User Import for Connected Applications (Workday); Best Practices and Troubleshooting. BambooHR and precedence specifics: verify in docs.",
      qs: [
        { t: "mcq", q: "Terminated employees in Workday remain active in Saviynt. Which mapping is most likely missing?", o: ["The HR termination flag mapped to the user status field", "The email generation rule", "The SAV role import parameter", "The Base Container"], a: [0], e: "The lecture’s best practice: map the HR termination flag to status so the identity is deactivated on termination." },
        { t: "mcq", q: "What is the lecture’s recommendation when choosing a connector for an HRMS?", o: ["Use the out-of-the-box connector instead of a custom or generic REST connector whenever possible", "Always use a generic REST connector", "Always use CSV files", "Use the Transport feature"], a: [0], e: "OOTB connectors are recommended where available." },
        { t: "tf", q: "True or False: Incremental imports read only records changed since the last run, while full imports read every record.", a: [0], e: "True. Incremental imports are used for frequent syncs; full imports for complete reconciliation." }
      ]
    },
    {
      n: 15,
      title: "Username Generation & Account Naming Rules",
      tags: ["System Username Generation Rule", "Account Name Rule", "Email Generation Rule", "Register User Rule", "${task.accountName}", "###", "collision"],
      src: "manual",
      def: "<p>The <b>System Username Generation Rule</b> creates a unique username for each imported user. The <b>Account Name Rule</b> (on the connection/endpoint) defines how the target account name is built during provisioning. An <b>Email Generation Rule</b> creates email addresses.</p>",
      how: "<ul><li>Path: <b>Admin › Global Configuration › Identity Lifecycle</b> → <i>System Username Generation Rule</i> → Add Rule → Advanced Config, enter SQL. Lab 4 example:<pre><code>concat(SUBSTRING(users.firstname, 1, 1), replace(users.lastname,\"'\",''), '-' , substring(md5(uuid()),1,4))</code></pre>This produces a user-friendly, unique value (first initial + last name + random suffix).</li><li>The same page has the <b>Register User Rule</b> and <b>Email Generation Rule</b>.</li><li><b>Account Name Rule</b> for AD (Lab 5): <code>CN=${task.accountName},OU=Users,...###CN=${task.accountName}1,OU=Users,...</code>. The <code>###</code> separates fallback patterns: if the first name already exists, the next pattern is tried, which handles collisions.</li><li>In the Advanced Configuration › Policies screen you can also build the account name rule with the <b>Rule Designer</b> (drag the username attribute).</li></ul>",
      trap: "<p><b>Username generation</b> (Global Configuration, identity level) is not <b>account naming</b> (connection/endpoint policy, target account level). Collision handling for account names uses <b>###-separated fallback patterns</b>; for usernames, a unique suffix (for example md5/uuid) avoids duplicates.</p>",
      ref: "Lab 4 UC1 Task 1 (System Username Generation Rule, Email Generation Rule); Lab 5 UC1 Tasks 2–3 (Account Name Rule).",
      qs: [
        { t: "mcq", q: "Where is the System Username Generation Rule configured?", o: ["Admin › Global Configuration › Identity Lifecycle", "Admin › Workflows › Workflow List", "Endpoint › Request Form", "Admin › Transport"], a: [0], e: "Lab 4 configures it under Global Configuration › Identity Lifecycle, using Advanced Config with an SQL expression." },
        { t: "mcq", q: "In an AD Account Name Rule, what does the ### separator do?", o: ["Separates fallback naming patterns, tried in order if a name already exists", "Comments out the rule", "Joins two attributes with a hash", "Marks the rule as case-sensitive"], a: [0], e: "Multiple patterns separated by ### let Saviynt try the next pattern (for example CN=name1) when the first collides." },
        { t: "scn", q: "Two new hires are both named Ana Silva. How does the Lab 4 username rule avoid a duplicate?", o: ["It appends a random 4-character suffix from md5(uuid()) to the first initial and last name", "It rejects the second user", "It uses the employee’s email", "It asks the admin to rename one"], a: [0], e: "The rule concatenates first initial, last name, a hyphen and substring(md5(uuid()),1,4), giving a unique value." }
      ]
    },
    {
      n: 16,
      title: "Correlation & Account Correlation Rules",
      tags: ["correlation", "User Account Correlation Rule", "Rule Designer", "username", "multi-attribute", "entitlement mapping"],
      src: "mixed",
      def: "<p><b>Correlation</b> links an imported target account to its owner in the Identity Warehouse. The <b>User Account Correlation Rule</b> compares a user attribute with an account attribute (for example <code>users.username</code> = AD account <code>name</code>). Matched accounts appear under the user; unmatched ones are orphans.</p>",
      how: "<ul><li>Path (Lab 5): app integration → <b>Advanced Configuration › Policies</b> → <b>User Account Correlation Rule</b> → Rule Designer → drag <b>username</b> to the Identity Repository field and pick <b>name</b> from Active Directory accounts → Done.</li><li><b>Deterministic</b> correlation: one unique attribute (employee ID, username). <b>Multi-attribute</b> correlation: several attributes combined (for example first name + last name + email) when no single unique key exists; riskier, may need review.</li><li><b>Entitlement correlation/mapping</b>: the import mapping (for AD, entitlement value = distinguishedName) and account–entitlement mapping link accounts to their access.</li><li>Correlation runs during account import; re-run the import after changing the rule.</li></ul>",
      trap: "<p>The account name rule <b>builds</b> names for new accounts (outbound); the correlation rule <b>matches</b> existing accounts to users (inbound). Both are set in the same Policies screen, so they are easy to confuse.</p>",
      ref: "Lab 5 UC1 Task 3: Advanced Integration Policies; Lab glossary (Onboarding Applications). Deterministic vs. multi-attribute wording is general practice.",
      qs: [
        { t: "mcq", q: "What does a User Account Correlation Rule do?", o: ["Matches imported accounts to existing users using attribute comparisons", "Generates new usernames", "Routes access requests to approvers", "Schedules the WSRETRY job"], a: [0], e: "Correlation links accounts to users. Username generation and workflows are separate features." },
        { t: "scn", q: "After importing AD, most accounts appear as orphans even though matching users exist. AD account names equal Saviynt usernames. What is the most likely fix?", o: ["Set the correlation rule to match users.username with the AD account name, then re-import", "Create more SAV roles", "Enable instant provisioning", "Run a certification campaign"], a: [0], e: "Orphans despite matching users point to a missing or wrong correlation rule. Fix it and re-run the import." },
        { t: "tf", q: "True or False: The Account Name Rule and the User Account Correlation Rule perform the same function.", a: [1], e: "False. The account name rule builds names for new accounts; the correlation rule links existing accounts to users." }
      ]
    },
    {
      n: 17,
      title: "Orphan Accounts & Ways to Handle Them",
      tags: ["orphan", "orphaned account", "map orphan", "accept", "decommission", "service account owner", "analytics"],
      src: "manual",
      def: "<p>An <b>orphan account</b> is an <b>active account in the accounts repository with no user associated</b> with it (lab glossary). It arises when import finds no correlation match: a leaver whose account wasn’t removed, a service account without an owner, or a bad correlation rule.</p>",
      how: "<ul><li><b>Find them</b>: an Analytics control (SQL query) on an endpoint, for example the lab’s Siebel orphan report.</li><li><b>Actions</b> (lecture use case): <b>Accept</b> the orphan account, <b>Map</b> it to an existing user, or <b>Delete</b> it if not required. Actions are chosen while configuring the actionable analytics report.</li><li>For service/bot accounts, assign an accountable <b>owner</b> and set the right account type (Service/System) so it is governed rather than orphaned.</li><li>Decommission through a certification or deprovisioning task if no one claims it.</li></ul>",
      trap: "<p>Not every unlinked account is a problem. A service account with a recorded owner is governed. A true orphan is <b>active and has no user</b>; fix correlation first, then map, accept, or delete.</p>",
      ref: "Lab glossary: Orphan Accounts. Lecture: Common Analytics Use Cases › Orphan Account. Lab 9 UC1 Task 2: Run Analytics Report and Deprovision Orphan Accounts.",
      qs: [
        { t: "mcq", q: "Which definition of an orphan account matches the L100 lab glossary?", o: ["An active account in the accounts repository with no user associated", "A disabled account belonging to a terminated user", "A user with no accounts", "An entitlement with no owner"], a: [0], e: "The glossary defines orphaned accounts as active accounts with no associated user." },
        { t: "multi", q: "Which actions can an actionable analytics report take on orphan accounts in the lecture use case? (Select 3)", o: ["Accept the orphan account", "Map the orphan account to an existing user", "Delete the orphan account", "Promote it to a SAV role"], a: [0, 1, 2], e: "The use case lists Accept, Map to an existing user, and Delete." },
        { t: "scn", q: "An orphan report shows the AD account svc_backup, used by a backup tool. What is the best action?", o: ["Assign an accountable owner and classify it as a service account", "Delete it immediately", "Map it to a random admin", "Ignore it permanently"], a: [0], e: "Service accounts need owners and the right account type; deleting would break backups." }
      ]
    },
    {
      n: 18,
      title: "SAV Roles: Definition, Types & Naming Conventions",
      tags: ["SAV role", "ROLE_ADMIN", "OOTB", "custom SAV role", "persona", "naming convention", "ROLE_ prefix"],
      src: "mixed",
      def: "<p><b>SAV roles</b> are Saviynt’s own authorization roles: they decide which <b>Saviynt UI features, menus, web services and administrative actions</b> a user can use. They do not grant access in target applications.</p>",
      how: "<ul><li><b>Out-of-the-box (OOTB)</b> SAV roles exist for common personas (admin, end user, manager, certifier, etc.). <b>OOTB roles can’t be edited</b>: copy one and modify the copy. An icon on the SAV Role list marks OOTB roles.</li><li><b>Custom SAV roles</b>: clone an existing role and change feature/web service access.</li><li><b>Naming convention</b>: prefix with <code>ROLE_</code> and use <b>UPPERCASE</b> (lab examples: <code>ROLE_ADMIN</code>, <code>ROLE_MANAGER_TRAINING</code>, <code>ROLE_END_USER_TRAINING</code>).</li><li><b>Personas</b>: Sys Admin, Helpdesk, Reporting Manager, Role Owner, Compliance Manager; each gets a role matched to their tasks.</li><li>Request scope settings in the SAV role: request for self; self and direct reports; self, direct reports and their reports; or all.</li><li>Persona categories often discussed: Admin, Application Admin, Role Admin, User/End User, Requestable, Custom. <span class='badge verify'>Verify</span> exact OOTB role names in your tenant.</li></ul>",
      trap: "<p><b>SAV role ≠ business role.</b> A SAV role controls what someone can do <i>inside Saviynt</i>. Best practice: <code>ROLE_ADMIN</code> only for a small set of super admins, never for API service accounts; create a separate API-only SAV role.</p>",
      ref: "Lecture: SAV Roles Introduction, Custom SAV Roles, Best Practices. Lab 3 UC1–UC3. Persona category list beyond the manual: verify.",
      qs: [
        { t: "mcq", q: "What do SAV roles control?", o: ["Which Saviynt features, pages and APIs a user can access", "Which AD groups a user gets on day one", "Which entitlements are SoD-conflicting", "Which endpoints share a connection"], a: [0], e: "SAV roles are Saviynt authorization roles. Target-app access comes from business roles, entitlements and rules." },
        { t: "mcq", q: "You need to change a permission on an out-of-the-box SAV role. What should you do?", o: ["Create a copy of the OOTB role and edit the copy", "Edit the OOTB role directly", "Delete and recreate the OOTB role", "Use Transport to overwrite it"], a: [0], e: "Default SAV roles can’t be edited. Copy, then modify." },
        { t: "multi", q: "Which naming conventions does the lecture require for custom SAV roles? (Select 2)", o: ["Prefix the name with ROLE_", "Use uppercase characters", "Include the creation date", "End the name with _SAV"], a: [0, 1], e: "Prefix with ROLE_ and use UPPERCASE characters to avoid errors." },
        { t: "scn", q: "Manager Peter gets a certification notification but sees an access error when opening the certification page. What is the most likely cause?", o: ["Peter lacks a SAV role with the needed certification feature access", "The campaign has too many line items", "The WSRETRY job hasn’t run", "Peter’s AD account is an orphan"], a: [0], e: "Page access in Saviynt is controlled by SAV roles and feature access." }
      ]
    },
    {
      n: 19,
      title: "Feature Accesses in SAV Roles",
      tags: ["feature access", "web service access", "Admin: Data Analyzer", "Admin: Email Templates", "least privilege"],
      src: "manual",
      def: "<p><b>Feature access</b> is the granular permission list inside a SAV role. It controls which modules, UI pages, reports, admin actions and <b>web services (APIs)</b> a role holder can use.</p>",
      how: "<ul><li>Path: <b>Admin › SAV Roles</b> → open/create role → add feature access (and web service access).</li><li>Examples from the lecture: <b>Admin: Data Analyzer</b> (run Data Analyzer queries), <b>Admin: Email Templates</b> (create/edit templates).</li><li>Lab 3 builds custom roles for a Reporting Manager and an End User by adding only the feature accesses matching their tasks.</li><li>You cannot add or remove feature or web service access on OOTB roles; copy them.</li><li>SAV roles also control request scope, whom the user can approve for, request history visibility, and delegation.</li></ul>",
      trap: "<p>If a user can log in but a menu, report or API call is missing or returns access denied, check <b>feature access</b> on their SAV role first. API service accounts should get only the web service access they need.</p>",
      ref: "Lecture: Custom SAV Roles (Access Request Customization, SAV Roles Feature Access); Email Templates; Data Analyzer. Lab 3 UC2–UC3.",
      qs: [
        { t: "mcq", q: "A custom SAV role needs to create email templates. Which feature access is required?", o: ["Admin: Email Templates", "Admin: Data Analyzer", "Admin: Transport", "End User: Request History"], a: [0], e: "The lecture states a SAV role with Admin: Email Templates feature access is required to create or edit templates." },
        { t: "mcq", q: "Which feature access must a custom SAV role have to use Data Analyzer?", o: ["Admin: Data Analyzer", "Admin: Email Templates", "Admin: Workflows", "No feature access is needed"], a: [0], e: "For custom roles, ensure the role has Admin: Data Analyzer access." },
        { t: "tf", q: "True or False: You can remove feature access from an out-of-the-box SAV role.", a: [1], e: "False. You cannot add or remove feature or web service access for OOTB SAV roles; copy them first." }
      ]
    },
    {
      n: 20,
      title: "Types of Roles in Saviynt & Assignment Methods",
      tags: ["SAV role", "Enterprise role", "business role", "Application role", "Firefighter", "Emergency role", "ARS", "Technical Rules", "User Import", "manual assignment"],
      src: "mixed",
      def: "<p>Saviynt has <b>SAV roles</b> (platform permissions inside Saviynt) and governed access roles: <b>Enterprise/Business roles</b> (bundle access across applications, often by job function), <b>Application roles</b> (bundle access within one application) and <b>Emergency/Firefighter roles</b> (temporary, elevated access).</p>",
      how: "<div class='tbl'><table><tr><th>Role type</th><th>Scope</th><th>Typical use</th></tr><tr><td>SAV role</td><td>Saviynt UI/API</td><td>Admin, manager, end-user personas</td></tr><tr><td>Enterprise role</td><td>Many apps</td><td>Birthright bundle, for example Finance User Role</td></tr><tr><td>Application role</td><td>One app</td><td>Grouped entitlements inside SAP or AD</td></tr><tr><td>Firefighter / Emergency</td><td>Elevated, temporary</td><td>Incident fixes, time-bound</td></tr></table></div><p><b>Four assignment methods</b>: <b>ARS</b> (access request), <b>Technical Rules</b> (birthright/attribute-based), <b>User Import job</b> (for example SAV roles via user import parameters or import mapping), and <b>Manual assignment</b> by an admin.</p>",
      trap: "<p>For <b>SAV roles</b> specifically the lecture lists: connection setup (user import parameters, for example AD), user import jobs, technical and user update rules, and ARS requests. Firefighter/Emergency roles are always time-bound.</p>",
      ref: "Lecture: Access Building Blocks (Enterprise, Application, Firefighter); Methods to Add SAV Roles; Access Request Types (Emergency Role); Attribute-Based Provisioning Scenarios.",
      qs: [
        { t: "mcq", q: "Which role type grants permissions inside the Saviynt UI rather than in target applications?", o: ["SAV role", "Enterprise role", "Application role", "Firefighter role"], a: [0], e: "SAV roles authorize Saviynt features; the others grant target-application access." },
        { t: "multi", q: "Which are valid ways to assign SAV roles to users according to the lecture? (Select 3)", o: ["User import parameters during connection setup (for example AD)", "Technical and User Update Rules", "Access requests through ARS", "Certification campaign reminders"], a: [0, 1, 2], e: "The lecture lists connection setup/user import, technical and user update rules, and ARS requests." },
        { t: "scn", q: "All Finance hires need an AD account, an Oracle account and the finance share. What is the recommended birthright design?", o: ["A Technical Rule that assigns a Finance Enterprise Role bundling those accounts and entitlements", "Ask each hire to raise three ARS requests", "Give finance hires ROLE_ADMIN", "Create three Firefighter roles"], a: [0], e: "The lecture calls provisioning an Enterprise Role through a technical rule the most common and recommended birthright method." }
      ]
    }
  ]
});

window.SCIP.sections.push({
  id: 3,
  short: "App onboarding",
  title: "Intelligent Application Onboarding & Connectors",
  blurb: "Security systems, endpoints and connections; connected, disconnected and hybrid apps; enrollment modes; discovery; the onboarding flow; LDAP containers and reconciliation.",
  topics: [
    {
      n: 21,
      title: "Security System vs. Endpoint vs. Connection",
      tags: ["Security System", "Endpoint", "Connection", "Connector", "1:N", "application category"],
      src: "manual",
      def: "<p>A <b>Security System</b> is the application category: it holds the connection between Saviynt and the target, and groups endpoints that share the same connection and business process workflows. An <b>Endpoint</b> is the actual target application whose accounts and entitlements are imported. A <b>Connection</b> stores connectivity details (URL, credentials, protocol) that a <b>Connector</b> uses to talk to the target.</p>",
      how: "<ul><li>Post-enrollment, Saviynt automatically creates and links: <b>Connection</b> (URL, credentials, protocol), <b>Endpoint</b> (target instance where accounts and entitlements reside), <b>Security System</b> (governance and policy framework).</li><li>Security System : Endpoint = <b>1 : N</b> (Office 365 → Word, Excel, PowerPoint).</li><li>Approval <b>workflows</b> are defined at the <b>Security System</b>; request forms are customized at the <b>Endpoint</b>.</li><li>Connected flag: <b>automated provisioning</b> enabled in the security system.</li></ul>",
      trap: "<p><b>Security System</b> = category + connection + workflows + provisioning flag. <b>Endpoint</b> = the real app with accounts and entitlements. <b>Connector</b> = the software component; <b>Connection</b> = its configured instance. Exams often swap these.</p>",
      ref: "Lecture: Connected Application Onboarding › Introduction of Concepts, Onboard Application, Post Enrollment Check; Setting up Access Request for Applications.",
      qs: [
        { t: "mcq", q: "Which object represents the actual target application from which accounts and entitlements are imported?", o: ["Endpoint", "Security System", "Connector", "SAV role"], a: [0], e: "The lecture: the actual application is represented as an Endpoint." },
        { t: "mcq", q: "At which level are approval workflows defined to make an application requestable?", o: ["Security System", "Endpoint request form", "Entitlement value", "Connection"], a: [0], e: "Application-level settings define approval workflows in the Security System; request forms are customized at the Endpoint." },
        { t: "multi", q: "After enrolling an application, which objects does Saviynt automatically create and link? (Select 3)", o: ["Connection", "Endpoint", "Security System", "Certification campaign"], a: [0, 1, 2], e: "The post-enrollment check lists Connection, Endpoint and Security System." }
      ]
    },
    {
      n: 22,
      title: "Connected vs. Disconnected vs. Hybrid Applications",
      tags: ["connected", "disconnected", "hybrid", "automated provisioning flag", "ServiceNow", "WSRETRY", "manual tasks"],
      src: "manual",
      def: "<p><b>Connected</b> apps support automated reconciliation and provisioning through a connector. <b>Disconnected</b> apps have no direct integration: data comes from files such as CSV and provisioning is manual. <b>Hybrid</b> apps use <b>separate connectors</b>: one for reconciliation and one for provisioning (for example raising ServiceNow tickets).</p>",
      how: "<div class='tbl'><table><tr><th></th><th>Connected</th><th>Disconnected</th><th>Hybrid</th></tr><tr><td>Security system flag</td><td>Automated provisioning <b>on</b></td><td>Automated provisioning <b>off</b></td><td>Typically for disconnected targets</td></tr><tr><td>Recon</td><td>Connector</td><td>File upload / manual</td><td>Reconciliation connector</td></tr><tr><td>Fulfillment</td><td>WSRETRY job runs tasks on the target</td><td>Admins complete tasks manually; WSRETRY does <b>not</b> provision</td><td>Task in Saviynt + ticket in ServiceNow (REST or SOAP); status polled on the WSRETRY schedule</td></tr><tr><td>Example</td><td>Active Directory</td><td>Amigopod (lab, CSV)</td><td>App fulfilled through ServiceNow</td></tr></table></div>",
      trap: "<p>The deciding setting is the <b>automated provisioning flag on the security system</b>. For disconnected apps, running WSRETRY does not provision anything. Hybrid ≠ connected: it still relies on people fulfilling tickets.</p>",
      ref: "Lecture: Introduction to Application Onboarding › Types of Applications, Hybrid Connected Application; Types of Applications (Building Blocks).",
      qs: [
        { t: "mcq", q: "What makes an application “connected” in Saviynt?", o: ["The automated provisioning flag is enabled in its security system", "It has more than one endpoint", "It uses a CSV import", "Its workflow is parallel"], a: [0], e: "Connected applications are those with the automated provisioning flag enabled in the security system." },
        { t: "scn", q: "Accounts for an app are imported through a database connector, but access changes must be done by the app team through ServiceNow tickets. Which model is this?", o: ["Hybrid", "Connected", "Disconnected with no connectors", "Federated"], a: [0], e: "Hybrid uses a reconciliation connector to import data and a provisioning connector to raise ServiceNow tickets." },
        { t: "tf", q: "True or False: For a disconnected application, running the WSRETRY job provisions the access in the target.", a: [1], e: "False. For disconnected apps, provisioning is not performed by WSRETRY; people complete tasks manually." }
      ]
    },
    {
      n: 23,
      title: "Application Enrollment Models: Assisted vs. Advanced",
      tags: ["Assisted Configuration", "Advanced Configuration", "enrollment", "field mapping", "policies", "Integrations"],
      src: "mixed",
      def: "<p>When enrolling an application, Saviynt offers two modes. <b>Assisted Configuration</b> is rapid enrollment: few steps, minimal setup, defaults auto-populated, features toggled on or off at any time. <b>Advanced Configuration</b> gives granular control over connection parameters, import/provisioning mappings, JSON payloads, and policies such as account name and correlation rules.</p>",
      how: "<ul><li>Path: <b>Integrations › Manage Applications</b> → Add Applications → pick the app → enroll.</li><li>Lab 5 (AD): after adding the integration, select <b>Advanced Configuration</b> to update field mappings (account and group import mapping, object filters for full and incremental import, provisioning JSON such as CreateAccountJSON) and then <b>Policies</b> to build the Account Name Rule and User Account Correlation Rule.</li><li>Use Assisted when defaults fit and speed matters; use Advanced for custom schemas, payloads, filters and rules. <span class='badge verify'>Verify</span> exact screen labels in your release.</li></ul>",
      trap: "<p>Both modes create the same objects (connection, security system, endpoint). The difference is <b>how much you control</b>. Correlation and account name rules live under Advanced Configuration › Policies.</p>",
      ref: "Lecture: Application Enrollment, Application Enrollment Modes. Lab 5 UC1 Tasks 1–3.",
      qs: [
        { t: "mcq", q: "Which enrollment mode auto-populates defaults for rapid setup with few steps?", o: ["Assisted Configuration", "Advanced Configuration", "Terraform", "Transport import"], a: [0], e: "Assisted mode is rapid enrollment with defaults auto-populated." },
        { t: "scn", q: "You must change the AD import object filter and define a custom account name rule. Which mode do you use?", o: ["Advanced Configuration", "Assisted Configuration", "Application Discovery", "Data Analyzer"], a: [0], e: "Lab 5 uses Advanced Configuration for field mappings, filters and Policies." },
        { t: "tf", q: "True or False: Assisted Configuration lets you turn features on or off later.", a: [0], e: "True. The lecture notes you can turn features on or off at any time." }
      ]
    },
    {
      n: 24,
      title: "Quick Application Onboarding & App Discovery",
      tags: ["Application Discovery", "Discovery Source", "ServiceNow CMDB", "Excel", "Brisbane", "Quick Application Onboarding", "Integration Agent", "Terraform"],
      src: "manual",
      def: "<p><b>Application Discovery</b> (from the Brisbane release) gives visibility of the application landscape, including shadow or unmanaged apps, by importing application metadata from a <b>Discovery Source</b>: <b>ServiceNow CMDB</b> or a <b>file (Excel XLSX) upload</b>. Discovered apps can then be onboarded quickly.</p>",
      how: "<ol><li>Create a Discovery Source (ServiceNow with credentials and attribute mappings, or file-based using the sample template).</li><li>Initiate import (preview and validate for files).</li><li>View apps under <b>Discovered Applications</b> in the Integrations view.</li><li>Take action: <b>Onboard</b> or <b>Hide</b>.</li></ol><p><b>Onboarding methods</b>: OOTB certified Integrations; the Admin module; <b>Agentic AI / Integration Agent</b> (a Computer Use Agent) for disconnected apps; LLM-based onboarding (Savi, coming soon); <b>Terraform</b> (infrastructure-as-code, CI/CD, test-to-production). Lab 5 UC2 is “Quick Application Onboarding – Siebel MRM”.</p>",
      trap: "<p>Onboarding is two steps: <b>Discover</b>, then <b>Onboard</b>. Discovery sources are ServiceNow CMDB or Excel only. The Integration Agent is a <b>Computer Use Agent</b> that reasons over the screen, unlike scripted RPA.</p>",
      ref: "Lecture: Application Onboarding Process, Application Onboarding Methods, Application Discovery, Integration Agent. Lab 5 UC2.",
      qs: [
        { t: "multi", q: "Which discovery sources can import application metadata into Saviynt? (Select 2)", o: ["ServiceNow CMDB", "Excel (XLSX) file upload", "Workday", "Log Viewer"], a: [0, 1], e: "Discovery sources are ServiceNow and File Upload (Excel)." },
        { t: "mcq", q: "After discovery, which actions can you take on each discovered application?", o: ["Onboard or Hide", "Certify or Revoke", "Approve or Reject", "Export or Import"], a: [0], e: "For each discovered application you can onboard it or hide it." },
        { t: "mcq", q: "Which onboarding method suits DevOps teams wanting CI/CD and test-to-production promotion?", o: ["Terraform", "Manual CSV upload", "Application Discovery", "User import"], a: [0], e: "Terraform onboarding is decoupled from the UI, automated through infrastructure-as-code and CI/CD enabled." }
      ]
    },
    {
      n: 25,
      title: "End-to-End Application Onboarding Lifecycle (15-Step Master Flow)",
      tags: ["onboarding flow", "15 steps", "import job", "correlation", "requestable", "workflow", "test provisioning"],
      src: "mixed",
      def: "<p>The master flow to take an application from nothing to governed, requestable and provisioning: build the configuration objects, import and correlate data, validate the warehouse, then expose access for requests and test fulfillment.</p>",
      how: "<ol><li>Create/configure the application (Integrations › Manage Applications).</li><li>Create the <b>Security System</b>.</li><li>Create the <b>Connection</b> (host, port, bind user, base container).</li><li>Create the <b>Endpoint</b>.</li><li>Define account and entitlement mappings/schemas (import mapping).</li><li>Define <b>correlation rules</b>.</li><li>Configure provisioning policies and <b>account name rules</b>.</li><li>Create/run <b>import jobs</b> (Job Control Panel; for example AD_Import, Full Import).</li><li>Import <b>accounts</b>.</li><li>Import <b>entitlements</b>.</li><li><b>Correlate</b> accounts to users.</li><li><b>Validate</b> the Identity Warehouse (user → accounts, endpoint → accounts/entitlements).</li><li>Make access <b>requestable</b>.</li><li>Assign <b>approval workflows</b> (security system).</li><li>Run <b>test provisioning</b> (request, approve, WSRETRY, verify).</li></ol>",
      trap: "<p>Order matters: <b>correlation rules before import</b>, or accounts land as orphans. Workflows attach to the security system <b>before</b> the app is requestable. Assisted enrollment creates connection, security system and endpoint together (steps 2–4).</p>",
      ref: "Lab 5 UC1 (AD: add integration, advanced config, policies, import, validate), Lab 6 UC3–UC12. The 15-step ordering is the syllabus framing.",
      qs: [
        { t: "mcq", q: "Why should correlation rules be defined before the first account import?", o: ["So imported accounts link to users instead of landing as orphans", "So the WSRETRY job is faster", "So SAV roles are created", "So the campaign template is saved"], a: [0], e: "Correlation runs during import; without it accounts have no owner." },
        { t: "mcq", q: "Which step makes an application’s access visible to requesters in ARS?", o: ["Making it requestable and attaching an approval workflow to the security system", "Running the Trust Modelling job", "Creating a Transport package", "Enabling Show Breadcrumbs"], a: [0], e: "Applications become requestable by adding workflows in the security system." },
        { t: "scn", q: "Lab 5 imports AD data. Which job type and execution show reconciliation succeeded?", o: ["A Full Import job (AD_Import) run from the Job Control Panel with status Success", "The Trust Modelling job", "The Provisioning Job (WSRETRYJOB)", "RunAllAnalyticsJob"], a: [0], e: "The lab creates AD_Import with Job Type Full Import, runs it and verifies status Success." }
      ]
    },
    {
      n: 26,
      title: "Manually Onboarding a Disconnected Application from Scratch & Provisioning Options",
      tags: ["disconnected", "custom application", "Amigopod", "CSV", "Manual mode", "Saviynt tasks", "ServiceNow", "REST SOAP database"],
      src: "manual",
      def: "<p>Onboard as <b>disconnected</b> when no automated integration or OOTB connection exists and manual intervention is required. Data comes from files such as CSV, and fulfillment is through tasks, tickets, or a generic connector.</p>",
      how: "<ol><li>Create a <b>custom application</b> and enter application details.</li><li>Complete enrollment: Features → <b>Basic Configuration, Account Management</b> (and Access Management).</li><li>Import Data: select <b>Manual</b> mode.</li><li>Upload Accounts and Entitlements files (lab: Amigopod), <b>Upload &amp; Preview</b>, then import.</li><li>Validate accounts and entitlements.</li></ol><p><b>Provisioning options</b>: (1) automated using standard REST, SOAP or database connectors; (2) manual using <b>Saviynt tasks</b> that an admin completes; (3) manual through <b>service desk</b> systems such as ServiceNow tickets.</p>",
      trap: "<p>“Disconnected” describes provisioning without a direct connector. You can still import data with standard REST, SOAP or DB integrations. Manual tasks are completed in Saviynt by the fulfiller (Lab 6 UC11: Access Fulfillment for Disconnected Application).</p>",
      ref: "Lecture: Disconnected Application Onboarding. Lab 5 UC3 (Amigopod), Lab 6 UC11.",
      qs: [
        { t: "multi", q: "Which are provisioning options for a disconnected application? (Select 3)", o: ["Automated provisioning through REST, SOAP or database connectors", "Manual provisioning through Saviynt tasks", "Manual provisioning through a service desk such as ServiceNow", "Provisioning through the Trust Modelling job"], a: [0, 1, 2], e: "The lecture lists those three; Trust Modelling scores access, it does not provision." },
        { t: "mcq", q: "When completing a disconnected enrollment, which Import Data mode do you choose?", o: ["Manual", "Incremental", "Instant", "Preview"], a: [0], e: "For Import Data, select Manual mode, then upload account and entitlement files." },
        { t: "scn", q: "Amigopod access was approved. There is no connector. How is the access fulfilled?", o: ["A provisioning task is created and a fulfiller completes it manually, then marks it complete in Saviynt", "WSRETRY pushes it to Amigopod automatically", "The Recommendations job grants it", "The access appears after the next certification"], a: [0], e: "Disconnected fulfillment is manual through Saviynt tasks (or tickets)." }
      ]
    },
    {
      n: 27,
      title: "Base DN & Base Container",
      tags: ["Base DN", "Base Container", "LDAP", "Active Directory", "OU", "DC", "Provisioning Base Container DN", "object filter"],
      src: "manual",
      def: "<p>In LDAP/Active Directory, a <b>Distinguished Name (DN)</b> is an object’s full path, built from components such as <code>CN</code> (common name), <code>OU</code> (organizational unit) and <code>DC</code> (domain component). The <b>Base DN / Base Container</b> is the starting point in the directory tree that Saviynt searches during import, and the <b>Provisioning Base Container DN</b> is where new accounts are created.</p>",
      how: "<p>Lab 5 AD connection values:</p><ul><li>LDAP port <b>389</b>, protocol LDAP (not LDAPS).</li><li>Bind user: <code>CN=OU Admin,OU=Users,OU=Training,DC=aspire,DC=Saviynt,DC=com</code></li><li>Domain: <code>DC=aspire,DC=Saviynt,DC=com</code></li><li><b>Base Container</b>: <code>OU=Users,OU=Training,DC=aspire,DC=Saviynt,DC=com</code></li><li><b>Provisioning Base Container DN</b> (Account section): same OU.</li><li>Object filter (full import): <code>(&amp;(objectCategory=person)(objectClass=user))</code>; incremental adds <code>(sAMAccountName=*)</code>.</li></ul>",
      trap: "<p>Objects outside the Base Container are <b>not imported</b>, which makes accounts look missing. New accounts land in the <b>provisioning</b> base container, which can differ from the import base. DNs read right-to-left from domain to object.</p>",
      ref: "Lab 5 UC1 Task 1 (Set Up Connection) and Task 2 (Advanced Configuration: object filters, Provisioning Base Container DN).",
      qs: [
        { t: "mcq", q: "What does the Base Container in an AD connection control?", o: ["The directory location from which Saviynt searches and imports objects", "The approval workflow for AD", "The SAV role for AD admins", "The email server"], a: [0], e: "The base container scopes the LDAP search; objects outside it are not imported." },
        { t: "scn", q: "Users in OU=Contractors are missing after an AD import, while OU=Users imported fine. The Base Container is OU=Users,OU=Training,DC=aspire,DC=Saviynt,DC=com. What is the cause?", o: ["OU=Contractors is outside the configured base container", "The correlation rule is wrong", "WSRETRY has not run", "The users lack SAV roles"], a: [0], e: "Only objects under the base container are searched." },
        { t: "tf", q: "True or False: In the L100 lab, the provisioning base container DN sets where new AD accounts are created.", a: [0], e: "True. The lab confirms the Provisioning Base Container DN in the Account section." }
      ]
    },
    {
      n: 28,
      title: "Reconciliation (Inbound Aggregation)",
      tags: ["reconciliation", "recon", "import", "account import", "access import", "full", "incremental", "whenChanged", "read-back"],
      src: "mixed",
      def: "<p><b>Reconciliation (recon/import)</b> is the <b>inbound</b> process in which Saviynt imports existing accounts and entitlements from the target to keep the identity repository accurate. <b>Provisioning</b> and <b>deprovisioning</b> are the <b>outbound</b> counterparts.</p>",
      how: "<ul><li><b>Account import</b> brings accounts and attributes; <b>access/entitlement import</b> brings entitlement values and account-to-entitlement mappings.</li><li><b>Full</b> import reads everything (lab job type: Full Import). <b>Incremental</b> import reads changes only, using a time field (AD: <code>incrementalTimeField: whenChanged</code>) and an incremental object filter.</li><li>Mapping uses a <code>RECONCILATION_FIELD</code> (for AD accounts, for example customproperty26 / ACCOUNTID = distinguishedName) to match target records to existing ones.</li><li>After provisioning, a later import <b>reads back</b> the target state to confirm the change landed and to detect out-of-band changes.</li></ul>",
      trap: "<p>Recon is <b>inbound</b>; provisioning is <b>outbound</b>. Out-of-band access granted directly in the target is detected at the next recon (the Trust Model’s <b>In Band Access</b> signal scores this).</p>",
      ref: "Lecture: Provisioning and Reconciliation; Trust Modelling signals. Lab 5 UC1 Task 2 (import mappings), Task 4 (Full Import). Read-back wording is general practice.",
      qs: [
        { t: "mcq", q: "Which statement about reconciliation is correct?", o: ["It is the inbound import of accounts and entitlements from the target into Saviynt", "It is the outbound creation of accounts in the target", "It is the approval of an access request", "It is the export of configurations to another environment"], a: [0], e: "Reconciliation (recon/import) is inbound; provisioning is outbound." },
        { t: "mcq", q: "In the AD lab configuration, which attribute drives incremental imports?", o: ["whenChanged", "whenCreated", "objectSid", "memberOf"], a: [0], e: "The lab’s import JSON sets incrementalTimeField to whenChanged." },
        { t: "scn", q: "An admin adds a user to an AD group directly in AD, bypassing Saviynt. How does Saviynt learn about it?", o: ["The next reconciliation imports the new membership, flagging it as out-of-band", "The WSRETRY job detects it", "It never learns about it", "The user must request it in ARS"], a: [0], e: "Recon brings in the target state; access not granted through Saviynt is out-of-band." }
      ]
    }
  ]
});
