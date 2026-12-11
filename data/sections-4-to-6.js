/* SCIP L100 — Sections 4 to 6: topic dictionary entries and exam questions.
   Grounded in the Saviynt IGA L100 Lecture Manual and Lab Manual.
   src: "manual" = stated in the manuals; "mixed" = manual core plus a verify note; "verify" = beyond the manuals. */
window.SCIP = window.SCIP || { sections: [] };

window.SCIP.sections.push({
  id: 4,
  short: "JML & rules",
  title: "Identity Lifecycle Management (JML) & Rules Engine",
  blurb: "Joiner, mover and leaver automation with technical rules, user update rules, one-click disable, provisioning mechanics, tasks and the WSRETRY job.",
  topics: [
    {
      n: 29,
      title: "End-to-End JML (Joiner-Mover-Leaver) Process",
      tags: ["JML", "joiner", "mover", "leaver", "HR import", "birthright", "User Update Rule", "Technical Rule"],
      src: "manual",
      def: "<p><b>Joiner-Mover-Leaver (JML)</b> covers the identity lifecycle events: a person joins (new hire, rehire), moves (department change, promotion, transfer, leave of absence) or leaves (termination, emergency termination). Saviynt automates each with <b>policies (rules)</b> that assign or revoke accounts, access and roles when identity attributes change.</p>",
      how: "<ol><li><b>HR import</b> creates or updates the identity (Workday, CSV, API).</li><li><b>Joiner</b>: a <b>Technical Rule</b> matches attributes and grants <b>birthright</b> access (often an Enterprise Role); tasks are created; <b>WSRETRY</b> provisions them.</li><li><b>Mover</b>: an attribute changes; a <b>User Update Rule</b> fires (for example <i>Re-run All Provisioning Rules</i>, launch a manager certification); technical rules with <i>Remove Birthright Access if the condition fails</i> revoke old access and grant new.</li><li><b>Leaver</b>: status becomes inactive (termination flag mapped to status) or HR uses <b>One Click Disable</b>; a User Update Rule disables accounts, deprovisions access and transfers ownership to the manager.</li></ol>",
      trap: "<p>Joiner = <b>Technical Rule</b>. Mover and Leaver = <b>User Update Rule</b>. The lecture also lists Entitlement Update Rules (entitlement value changes) and Request Rules (ARS, with the Organization object).</p>",
      ref: "Lecture: Identity Life Cycle Policies › Introduction to Policies, Technical Rules, User Update Rules, Common Use Cases. Lab 7.",
      qs: [
        { t: "mcq", q: "Which rule type does Saviynt primarily use for joiner (birthright) access?", o: ["Technical Rule", "User Update Rule", "Request Rule", "Entitlement Update Rule"], a: [0], e: "Technical Rules provision birthright (zero-day) access to joiners." },
        { t: "scn", q: "An employee moves from Finance to Marketing. Finance birthright access should be removed and Marketing access granted automatically. What is the best configuration?", o: ["A User Update Rule on department change with the action Re-run All Provisioning Rules, and technical rules with Remove Birthright Access if the condition fails", "A new certification campaign for every move", "A Request Rule tied to the Organization", "Manual removal by the helpdesk"], a: [0], e: "The lecture calls Re-run All Provisioning Rules the most common mover action; it re-evaluates technical rules, revoking old and granting new birthright access." },
        { t: "multi", q: "Which events does the lecture list as identity lifecycle events? (Select 3)", o: ["New Hire", "Departmental Change", "Emergency Termination", "Password reset at login"], a: [0, 1, 2], e: "Lifecycle events include New Hire, Rehire, Leave of Absence, Departmental Change, User Termination and Emergency Termination." }
      ]
    },
    {
      n: 30,
      title: "Birthright Access & Zero-Day Provisioning",
      tags: ["birthright", "zero-day", "pre-start", "startdate", "zeroDayLimit", "Enterprise Role", "lead days"],
      src: "mixed",
      def: "<p><b>Birthright access</b> is the baseline access every user with given attributes should have. <b>Zero-day provisioning</b> grants it on (or before) day one so a new hire is productive immediately. The lab glossary: the zero-day provisioning flag is defined in user imports and enables minimal basic endpoint access the day an employee joins.</p>",
      how: "<ul><li>Configure a <b>Technical Rule</b> (Admin › Policies › Technical Rule) with conditions (department, location, jobCode…) and the <b>Birthright</b> action, typically assigning an Enterprise Role.</li><li><b>Pre-start day provisioning</b> (lecture use case): create AD accounts <b>7 days before the start date</b> and add a global AD group, using a condition on the user’s <code>startdate</code>. Lead-day behaviour can also be tuned in Global Configuration. <span class='badge verify'>Verify</span></li><li>Rules evaluate on user import/creation or via the <b>DetectiveProvisioningRulesJob</b>; resulting tasks are fulfilled by <b>WSRETRY</b>.</li><li>Guardrail: if too many zero-day users arrive in one import, the log shows <i>total zeroday users are greater than the limit, hence zeroday rules will not run</i>; raise <code>userImport.zeroDayLimit</code> (and <code>userImport.termUserLimit</code>) in externalconfig.</li></ul>",
      trap: "<p>When birthright rules silently don’t fire after a <b>large</b> import, the cause is the <b>zeroDayLimit</b> threshold, not the rule. Zero-day ≠ day zero only: pre-start provisioning uses the start date to act days earlier.</p>",
      ref: "Lecture: Technical Rules; Common Use Cases (Zero-Day Provisioning – Enterprise Roles, Pre-Start Day Provisioning); Troubleshoot Use Case 1. Lab glossary.",
      qs: [
        { t: "scn", q: "After importing 2,000 new hires at once, no birthright accounts were created. The log shows “total zeroday users are greater than the limit”. What do you change?", o: ["Increase userImport.zeroDayLimit in the externalconfig file", "Delete and recreate the technical rules", "Enable the Show Breadcrumbs option", "Lower the Trust Score threshold"], a: [0], e: "The lecture’s troubleshooting case: raise userImport.zeroDayLimit (and termUserLimit) to the needed threshold." },
        { t: "mcq", q: "Which use case does the lecture give for pre-start day provisioning?", o: ["Provision AD accounts 7 days before the start date and add a global AD group", "Disable accounts 7 days after termination", "Launch a campaign 7 days before quarter end", "Rotate passwords every 7 days"], a: [0], e: "The pre-start day use case provisions AD accounts 7 days before the start date for a seamless first day." },
        { t: "tf", q: "True or False: Zero-day provisioning means granting birthright access to new joiners from their first day based on conditions.", a: [0], e: "True. Technical rules provision birthright (zero-day) access to joiners based on specified conditions." }
      ]
    },
    {
      n: 31,
      title: "Technical Rules",
      tags: ["Technical Rule", "birthright", "ABAC", "DetectiveProvisioningRulesJob", "Remove Birthright", "Advanced Config", "Rule Retrofit", "Primary Account Type"],
      src: "manual",
      def: "<p>A <b>Technical Rule</b> provisions birthright access to users based on specified conditions (attribute-based access control). If <b>Remove Birthright Access if the condition fails</b> is selected, access granted <i>by that rule only</i> is removed when the user no longer matches.</p>",
      how: "<p><b>Create</b>: Admin › Policies › Technical Rule › Actions › Create Technical Rules. <b>Preview</b> impacted users, then <b>Send for Approval</b> (if a Rule Add Workflow is set in Global Config › Identity Access Rules, a request ID is created).</p><p><b>Triggered when</b>: users are created by bulk/DB import; a user is registered/created in the UI; an existing user is updated and the condition matches (or fails, with remove birthright); via User Update Rules (re-run all or selected provisioning rules); or by the <b>DetectiveProvisioningRulesJob</b> (Job Control Panel › Utility › Run Detective Rules and Take Action).</p><p><b>Example</b>: IF <code>departmentname = Sales</code> THEN assign the Sales Enterprise Role and notify by email. Dynamic variant: grant <code>Group-${user.department}</code> using a custom query.</p><p>Features: advanced query (AND/OR; attributes are <b>case-sensitive</b>), rule ownership and approval, delegated administration, retry failed rules, <b>Rule Retrofit</b> to repair rule-to-user mappings, Primary Account Type to limit add-access tasks.</p>",
      trap: "<p>Technical rules <b>create tasks</b>; they don’t touch the target directly. Tasks sit in pending until <b>WSRETRY</b> runs (unless instant provisioning). Advanced Config query attributes are case-sensitive.</p>",
      ref: "Lecture: Technical Rules, Setting Up Technical Rules, Technical Rule Features, Repair Rule-User Mappings, Attribute-Based Provisioning Scenarios. Lab 7 UC1.",
      qs: [
        { t: "mcq", q: "Which job evaluates technical rules for existing users on a schedule?", o: ["DetectiveProvisioningRulesJob (Run Detective Rules and Take Action)", "Trust Modelling Job", "RunAllAnalyticsJob", "Recommendations job"], a: [0], e: "Run DetectiveProvisioningRulesJob from Admin › Job Control Panel › Utility." },
        { t: "multi", q: "Which actions trigger a technical rule? (Select 3)", o: ["Users are created through bulk or DB import", "A new user is created in the Saviynt UI", "A User Update Rule re-runs provisioning rules", "An admin opens the Log Viewer"], a: [0, 1, 2], e: "Imports, UI creation/updates, user update rule re-runs and the detective job trigger technical rules." },
        { t: "scn", q: "A technical rule granted Finance access. The user moved to Marketing but kept Finance access. Which option was most likely not selected?", o: ["Remove Birthright Access if the condition fails", "Send for Approval", "Preview", "Primary Account Type"], a: [0], e: "Without that option, access isn’t removed when the condition stops matching. A broken rule-user mapping (fixed by Rule Retrofit) is another cause." },
        { t: "tf", q: "True or False: User attributes in a technical rule’s Advanced Config query are case-sensitive.", a: [0], e: "True. The lecture notes attributes in an Advanced Config query are case-sensitive." }
      ]
    },
    {
      n: 32,
      title: "User Update Rules",
      tags: ["User Update Rule", "mover", "leaver", "EVENTSOURCE", "launch certification", "Re-run provisioning rules", "Execute On", "future-dated"],
      src: "manual",
      def: "<p>A <b>User Update Rule</b> fires when an existing user’s attributes change (or a user is created), and runs actions in response. It is Saviynt’s primary tool for <b>Mover</b> (transfer, promotion) and <b>Leaver</b> (termination) events, and for event-based certification.</p>",
      how: "<ul><li><b>Condition (IF)</b>: department changed; status changed to terminated; jobCode changed; employee type changed.</li><li><b>Actions (THEN)</b>: Create Update Account Task, Create Update User Task, Delete User Account Mapping From MC_Risk_Account, <b>Launch certification</b>, <b>Deprovision access</b>, Deprovision Endpoint(s), <b>Disable User</b>, Disable User Account Task, Enable User, Enable User Accounts, Generate User Email, <b>Rerun provisioning rules</b>, send notification emails; Transfer Ownerships to manager.</li><li><b>Triggers</b> (stored in <code>EVENTSOURCE</code>): 1 created from UI, 2 created from import, 3 created from API, 4 updated from UI, 5 updated from import, 6 updated from API, <b>7 removed from UI (One Click Disable)</b>.</li><li>Multiple actions run in the order saved. <b>Future-dated tasks</b>: each action’s <i>Execute On</i> can be 0–365 days (for example remove access day 0, disable day 30, delete day 60).</li></ul>",
      trap: "<p>“Reassign campaign ownership” and “approve requests” are <b>not</b> user update rule actions; “Launch certification” and “Transfer Ownerships” are. Future-dated tasks still need <b>WSRETRY</b> to execute.</p>",
      ref: "Lecture: User Update Rules, Ways to Trigger User Update Rules, Setting Up User Update Rules, User Update Rule Features. Lab 7 UC2–UC4.",
      qs: [
        { t: "mcq", q: "Which EVENTSOURCE value records a user removed with One Click Disable?", o: ["7", "1", "4", "5"], a: [0], e: "Trigger when the user is removed from UI (One Click Disable) stores 7." },
        { t: "scn", q: "Policy: remove a leaver’s access on day 0, disable accounts on day 30, delete them on day 60. How do you implement it?", o: ["One User Update Rule with three actions using Execute On 0, 30 and 60 days", "Three separate technical rules", "A certification campaign every 30 days", "Manual tasks for the helpdesk"], a: [0], e: "User update rules support future-dated tasks per action (0–365 days) in a single rule." },
        { t: "mcq", q: "Which of these is NOT a user update rule action listed in the lecture?", o: ["Approve pending access requests", "Launch certification", "Disable User", "Rerun provisioning rules"], a: [0], e: "Approving requests is an ARS approver action, not a rule action." },
        { t: "tf", q: "True or False: When a user update rule has several actions, they run in the sequence they were saved in the UI.", a: [0], e: "True. For example, notify by email first, then disable accounts." }
      ]
    },
    {
      n: 33,
      title: "Termination Rules (One-Click Disable / Immediate Offboarding)",
      tags: ["termination", "One Click Disable", "offboarding", "leaver", "EVENTSOURCE 7", "immediate revocation", "transfer ownership"],
      src: "mixed",
      def: "<p>Immediate offboarding in Saviynt is built with <b>User Update Rules</b> for termination events. HR or admins can terminate a user instantly with <b>One Click Disable</b> from ARS, which fires user update rules with <code>EVENTSOURCE = 7</code> to revoke access right away.</p>",
      how: "<ul><li>Lecture “Offboard User” use case: when a user is offboarded, deprovision all accounts and transfer their ownerships (for example role ownership) to the manager; revoke all application access when the employment end date is reached; HR can terminate any employee with One Click Disable and access is revoked immediately per the offboarding rules.</li><li>Typical actions: Disable User, Disable User Account Task / Deprovision access, Transfer Ownerships, notify manager.</li><li>For involuntary terminations, set actions to execute on <b>day 0</b> and consider <b>instant provisioning</b> on critical endpoints so tasks run without waiting for WSRETRY.</li><li>Lab 7 UC3 handles access past employment end date; UC4 handles employee termination.</li></ul>",
      trap: "<p>There isn’t a separate “Termination Rule” object in the L100 manuals: termination is a <b>User Update Rule</b> condition or <b>One Click Disable</b> trigger. If a terminated user stays active, check the HR termination flag → status mapping and <code>userImport.termUserLimit</code>. <span class='badge verify'>Verify</span> naming in your release.</p>",
      ref: "Lecture: Ways to Trigger User Update Rules (One Click Disable); Common Use Cases › Offboard User; Troubleshoot Use Case 1 (termUserLimit). Lab 7 UC3–UC4.",
      qs: [
        { t: "mcq", q: "Which feature lets HR terminate an employee in Saviynt so access is revoked immediately per offboarding rules?", o: ["One Click Disable", "Dry Run", "Transport", "Application Discovery"], a: [0], e: "The offboarding use case: HR terminates any employee using One Click Disable." },
        { t: "multi", q: "Per the lecture’s offboard use case, what should happen when a user is offboarded? (Select 2)", o: ["All their accounts are deprovisioned", "Their ownerships (for example role ownership) transfer to their manager", "Their SAV role becomes ROLE_ADMIN", "Their entitlements are added to a new Enterprise Role"], a: [0, 1], e: "Accounts are deprovisioned and ownership transfers to the manager." },
        { t: "scn", q: "A contractor’s end date passed yesterday but their accounts are still active. Which control both detects and helps remediate this?", o: ["A User Update Rule on end date plus an analytics control that finds active users past their end date", "A Trust Modelling job", "A new Discovery Source", "A SAV role change"], a: [0], e: "Lab 7 UC3 revokes access past end date; the lecture’s analytics use case finds active users past ENDDATE when automation fails." }
      ]
    },
    {
      n: 34,
      title: "Provisioning & Deprovisioning Mechanics",
      tags: ["provisioning", "deprovisioning", "disable vs delete", "manual", "automated", "instant provisioning", "outbound"],
      src: "manual",
      def: "<p><b>Provisioning</b> (create/update) is the outbound process that creates accounts and grants entitlements in the target. <b>Deprovisioning</b> (delete/inactivate) removes access or disables/deletes accounts when a user leaves or no longer needs access.</p>",
      how: "<ul><li><b>Three ways to provision tasks</b>: <b>Manual</b> (users complete tasks themselves), <b>Automated</b> (the provisioning job executes pending tasks), <b>Instant</b> (tasks complete immediately; no need to run WSRETRY or provision manually).</li><li>Instant provisioning is an option in the connection/endpoint provisioning settings (the AD lab notes it but uses automated provisioning).</li><li><b>Disable vs. delete</b>: disabling keeps the account (audit trail, rehire) but blocks use; deleting removes it. Policies often disable first and delete later (future-dated tasks).</li><li>Lab AD option: <i>Reuse existing inactive accounts during rehire</i> (set FALSE in the lab).</li></ul>",
      trap: "<p>With <b>instant provisioning</b> enabled, WSRETRY is not needed for those tasks. Without it, approved access sits as <b>pending tasks</b> until WSRETRY runs, which is the most common “approved but not provisioned” cause.</p>",
      ref: "Lecture: Provisioning and Reconciliation; Access Provisioning Using Saviynt Tasks (Different Ways of Provisioning Tasks; Auto and Instant Provisioning). Lab 5 UC1 Task 2 note.",
      qs: [
        { t: "multi", q: "Which are the three ways to provision tasks in Saviynt? (Select 3)", o: ["Manual", "Automated", "Instant", "Delegated"], a: [0, 1, 2], e: "The lecture lists manual, automated and instant provisioning." },
        { t: "mcq", q: "With instant provisioning enabled, what changes?", o: ["Tasks complete immediately without running WSRETRY", "Requests skip approval", "Accounts are never created", "Certifications launch automatically"], a: [0], e: "If instant provisioning is enabled, it isn’t required to run the WSRETRY job to complete the tasks." },
        { t: "tf", q: "True or False: Disabling an account and deleting an account have the same effect on audit history.", a: [1], e: "False. Disabling keeps the account record (useful for audit and rehire); deletion removes it." }
      ]
    },
    {
      n: 35,
      title: "Provisioning Tasks & Provisioning Jobs",
      tags: ["tasks", "pending tasks", "New Account", "Add Access", "Remove Access", "Disable Account", "Enable Account", "Modify Account", "Update User", "WSRETRY", "WSRETRYJOB", "Provisioning Job"],
      src: "mixed",
      def: "<p>Saviynt creates <b>tasks</b> for requests and rule actions: creating or deleting accounts, adding or removing entitlements, and similar changes. It tracks each task until it is complete. The <b>Provisioning Job</b> (<code>WSRETRY</code> / <code>WSRETRYJOB</code>) executes pending tasks for connected applications.</p>",
      how: "<p><b>Task types</b>: <code>New Account</code>, <code>Add Access</code>, <code>Remove Access</code>, <code>Disable Account</code>, <code>Enable Account</code>, <code>Modify/Update Account</code>, <code>Update User</code> (and Delete Account). <span class='badge verify'>Verify</span> full list in your tenant.</p><p><b>Lab 6 UC10</b>: Admin › Job Control Panel › Add New Job → Job Name <code>Provisioning_Job</code>, Job Type <b>Provisioning Job (WSRETRYJOB)</b>, System <code>Active Directory_Pre-created</code> → run (Play icon). Pending tasks change to <b>Completed</b>.</p><ul><li>For disconnected apps, tasks are completed manually; WSRETRY doesn’t provision them.</li><li>For hybrid apps, WSRETRY schedules the ServiceNow ticket integration and polls status.</li><li>Troubleshoot with task <b>provisioning comments</b> and Log Viewer keywords (WSRETRY, target host, account/user id, request number).</li></ul>",
      trap: "<p>WSRETRY is <b>scheduled per security system/connection</b>. If one app’s tasks stay pending, check that a provisioning job exists for that system. Always read provisioning comments before escalating.</p>",
      ref: "Lecture: Access Provisioning Using Saviynt Tasks; Types of Applications; Log Viewer (Importance of Task Provisioning Comments). Lab 6 UC10–UC12.",
      qs: [
        { t: "mcq", q: "Which job type executes pending provisioning tasks for connected applications?", o: ["Provisioning Job (WSRETRYJOB)", "DetectiveProvisioningRulesJob", "Trust Modelling Job", "Recommendations job"], a: [0], e: "Lab 6 creates a Provisioning Job (WSRETRYJOB) to complete pending tasks." },
        { t: "scn", q: "A request for an AD group was approved, but the user doesn’t have the group and the task shows Pending. Instant provisioning is off. What should you check first?", o: ["Whether the WSRETRY provisioning job for that security system has run", "Whether the user has ROLE_ADMIN", "Whether a campaign is active", "Whether the email template exists"], a: [0], e: "Without instant provisioning, approved access stays pending until WSRETRY runs." },
        { t: "multi", q: "Which are valid provisioning task types? (Select 3)", o: ["New Account", "Add Access", "Disable Account", "Approve Request"], a: [0, 1, 2], e: "Approving is a workflow action, not a provisioning task." }
      ]
    }
  ]
});

window.SCIP.sections.push({
  id: 5,
  short: "ARS & workflows",
  title: "Access Request System (ARS) & Workflows",
  blurb: "Making access requestable, who acts on requests and how, add versus remove routing, where workflows attach, and the routing patterns.",
  topics: [
    {
      n: 36,
      title: "Access Request System (ARS) & Requestable Access",
      tags: ["ARS", "requestable", "catalog", "request for self", "request for others", "bulk request", "request types"],
      src: "manual",
      def: "<p>The <b>Access Request System (ARS)</b> lets users request access through a shopping-cart catalog, routes each request to the right approvers through workflows, and fulfills approved access by tasks, all with a full audit trail.</p>",
      how: "<ul><li><b>Requestable</b>: applications become requestable by adding <b>workflows in the security system</b>; request forms are customized at the endpoint.</li><li><b>Self vs. others</b>: users request for themselves, others or multiple users. Who can request for whom is set in the <b>SAV role</b> (“Who can request access for whom based on SAV roles”): self; self and direct reports; self, direct reports and their reports; or all.</li><li><b>Request types</b>: Application access, Enterprise Role, <b>Bulk</b> request, Emergency Role, Emergency ID, AD group creation, service account, role modification, user creation.</li><li>Global settings: mandatory comments, start/end dates; <i>Allow adding account name from request form</i>; Show Inactive Accounts; request guardrails (max applications, max enterprise roles, max items, comment size) at Admin › Global Configuration › Advanced Settings.</li><li>Recommendations appear in Request Access for Self and for Others.</li></ul>",
      trap: "<p>Users can only request <b>for others</b> if their <b>SAV role</b> allows it. An app with no workflow on its security system is not requestable.</p>",
      ref: "Lecture: Access Request System – Overview, Access Request Types, Access Request and Assignment Flow, Setting up Access Request for Applications. Lab 6 UC7–UC8.",
      qs: [
        { t: "mcq", q: "Where is it controlled whether a user can request access for others?", o: ["In the user’s SAV role", "In the endpoint’s account name rule", "In the Trust Model configuration", "In the Log Viewer"], a: [0], e: "Who can request for whom is set under SAV Role Detail." },
        { t: "mcq", q: "What makes an application requestable in ARS?", o: ["Adding a workflow in its security system", "Running a certification", "Creating a SAV role named after it", "Running RunAllAnalyticsJob"], a: [0], e: "Applications can be made requestable by adding workflows in the security system." },
        { t: "multi", q: "Which are access request types in Saviynt? (Select 3)", o: ["Bulk request", "Emergency ID request", "Role modification request", "Analytics dry run request"], a: [0, 1, 2], e: "Bulk, Emergency ID and role modification are listed request types." }
      ]
    },
    {
      n: 37,
      title: "ARS Actors & Request Actions",
      tags: ["requester", "approver", "fulfiller", "approve", "reject", "modify", "reroute", "consult", "discontinue"],
      src: "manual",
      def: "<p>The three ARS actors are the <b>Requester</b> (submits the request), the <b>Approver</b> (reviews and acts) and the <b>Fulfiller/System</b> (provisions through tasks: automatically for connected apps or manually for disconnected). The approver’s actions are <b>Approve, Reject, Modify, Reroute, Consult</b> and <b>Discontinue</b>.</p>",
      how: "<div class='tbl'><table><tr><th>Action</th><th>Meaning</th></tr><tr><td>Approve</td><td>Approve all accounts and their entitlements in the request.</td></tr><tr><td>Reject</td><td>Reject the accounts and enterprise roles requested.</td></tr><tr><td>Modify</td><td>Change the request details or the requested access.</td></tr><tr><td>Reroute</td><td>Reassign a request assigned to you to another approver.</td></tr><tr><td>Consult</td><td>Start a consultation and collaborate with another user before deciding.</td></tr><tr><td>Discontinue</td><td>Stop an invalid or unwanted request; only possible when the request is <b>Open</b>.</td></tr></table></div><p>Approvers can act in the web UI (mobile-browser compatible), the mobile app, or actionable email. The flow: submit → approve → fulfill → notify.</p>",
      trap: "<p><b>Discontinue</b> works only on an <b>Open</b> request. <b>Reroute</b> hands the decision to someone else; <b>Consult</b> keeps it with you and asks for input.</p>",
      ref: "Lecture: Access Request and Assignment Flow (approver actions). Lab 6 UC9.",
      qs: [
        { t: "mcq", q: "Which approver action is only allowed while a request is in Open status?", o: ["Discontinue", "Approve", "Consult", "Reroute"], a: [0], e: "You can only discontinue a request that is in the Open status." },
        { t: "scn", q: "An approver is unsure whether a database role is appropriate and wants the DBA lead’s input but will decide themselves. Which action fits?", o: ["Consult", "Reroute", "Discontinue", "Modify"], a: [0], e: "Consult collaborates with another user; Reroute would hand over the decision." },
        { t: "multi", q: "Which are the three core ARS actors? (Select 3)", o: ["Requester", "Approver", "Fulfiller/System", "Campaign Owner"], a: [0, 1, 2], e: "Campaign Owner is a certification role, not an ARS actor." }
      ]
    },
    {
      n: 38,
      title: "Add Access Workflow vs. Remove Access Workflow",
      tags: ["add access", "remove access", "revocation", "workflow", "elevation", "routing"],
      src: "mixed",
      def: "<p>An <b>Add Access</b> workflow governs requests that grant or elevate access (new account, new entitlement, role), so it usually needs business approval and risk checks. A <b>Remove Access</b> workflow governs revocation requests, which lower risk and are often lightly approved or auto-approved.</p>",
      how: "<ul><li>Workflows are assigned per <b>security system</b> for each request kind, so add and remove requests can route differently. <span class='badge verify'>Verify</span> exact field labels.</li><li>Add access: manager approval, then owner approval if risky (Lab 6 UC5 two-level risk-based), with SoD preventive checks.</li><li>Remove access: auto-approval or a single manager confirmation so revocations aren’t delayed.</li><li>Both end in tasks: Add Access / New Account vs. Remove Access / Disable Account.</li></ul>",
      trap: "<p>Revocation reduces risk, so heavy approval on removal is an anti-pattern: it leaves access in place longer. Exams favour <b>fast, light approval for remove</b> and <b>risk-based approval for add</b>.</p>",
      ref: "Lecture: Workflow (Approval Logic); Setting up Access Request. Lab 6 UC3–UC5. Separate add/remove workflow assignment: verify in docs.",
      qs: [
        { t: "mcq", q: "Which routing is generally best practice for remove-access requests?", o: ["Light or auto-approval so revocation isn’t delayed", "Three-level approval including the CISO", "No workflow, making them impossible", "The same SoD-heavy path as privileged add requests"], a: [0], e: "Removing access lowers risk; delays leave access in place." },
        { t: "tf", q: "True or False: Add-access requests are where preventive SoD checks matter most.", a: [0], e: "True. Preventive SoD stops toxic combinations before access is granted." },
        { t: "scn", q: "A manager requests removal of an AD group from a report who changed teams. What task does approval create?", o: ["A Remove Access task", "A New Account task", "An Enable Account task", "A certification"], a: [0], e: "Revoking an entitlement creates a Remove Access task." }
      ]
    },
    {
      n: 39,
      title: "Workflow Architecture & Attachment",
      tags: ["workflow", "approval logic", "security system", "drag and drop", "Send for Approval", "Workflow Approval", "SOXCRITICALCOUNT", "override"],
      src: "mixed",
      def: "<p>A <b>workflow</b> is the sequence of processing steps a request follows after submission: approval or rejection based on application, role, account and user attribute conditions. Saviynt builds workflows in a drag-and-drop graphical UI, supports conditions, SoD cases and SOX logic, and attaches them to the <b>security system</b>.</p>",
      how: "<ol><li><b>Create</b>: Admin › Workflows › Workflow List › Actions › Create New Workflow; name, type (Serial or Parallel); add approval and condition (if-else) blocks.</li><li><b>Approve</b>: Save → Send for Approval → Admin › Workflows › Workflow Approval → Accept with comment. Status becomes <b>Active</b>.</li><li><b>Assign</b>: attach the active workflow to the resource, typically the <b>security system</b> (Lab 6: Auto_Approval to Amigopod, Single_Level_Manager_Approval to Active Directory).</li></ol><p>Why security system level: it groups endpoints sharing the same connection and <i>business process workflows</i>, so one workflow governs all its endpoints. Role- or entitlement-specific approvers (owners) can be pulled in by workflow blocks or set as overrides. <span class='badge verify'>Verify</span> override options.</p><p>SOX: the <code>SOXCRITICALCOUNT</code> variable evaluates potential SOX violations in conditions.</p>",
      trap: "<p>A new workflow is not usable until it is <b>approved</b> (Workflow Approval → Accept) and <b>Active</b>. Workflows attach at the <b>security system</b>, not the endpoint (endpoints carry request forms).</p>",
      ref: "Lecture: Workflow (Approval Logic), Workflow for SOX, Approval Logic Process, Setting up Access Requests. Lab 6 UC3–UC5.",
      qs: [
        { t: "mcq", q: "After building a workflow and clicking Send for Approval, what must happen before it can be assigned?", o: ["It is accepted under Admin › Workflows › Workflow Approval and becomes Active", "It must be transported to production", "It must pass a Dry Run", "The WSRETRY job must run"], a: [0], e: "Lab 6 accepts the workflow in Workflow Approval and confirms the status is Active." },
        { t: "mcq", q: "Which variable does Saviynt use in workflows to evaluate potential SOX violations?", o: ["SOXCRITICALCOUNT", "EVENTSOURCE", "ANALYTICSDATA", "RECONCILATION_FIELD"], a: [0], e: "The lecture: Saviynt uses the SOXCRITICALCOUNT variable to evaluate and track potential violations." },
        { t: "tf", q: "True or False: Request forms are customized at the endpoint while approval workflows are defined in the security system.", a: [0], e: "True. That is the lecture’s split of application-level settings." }
      ]
    },
    {
      n: 40,
      title: "Workflow Patterns: Auto-Approval, Risk-Based, Single-Level, Two-Level, Serial & Parallel",
      tags: ["auto-approval", "risk-based", "single-level", "two-level", "serial", "parallel", "entitlement.risk"],
      src: "manual",
      def: "<p>Routing patterns: <b>Auto-approval</b> (no human approver), <b>Single-level</b> (one approver, usually the manager), <b>Two-level</b> (two approvers in sequence), <b>Risk-based</b> (extra approval only when risk conditions are met), <b>Serial</b> (each level starts only after the previous completes) and <b>Parallel</b> (several approvals happen at the same time).</p>",
      how: "<ul><li>Lab 6 UC3 <b>Auto_Approval</b> (type Serial) on Amigopod.</li><li>Lab 6 UC4 <b>Single_Level_Manager_Approval</b> (Serial) on Active Directory.</li><li>Lab 6 UC5 <b>Risk_Based_Workflow</b> (Serial): every request goes to the manager; if risk is present it then goes to the <b>Entitlement Owner</b>. Condition: <code>(entitlement.risk ne null) and (entitlement.risk gt 3)</code>.</li><li><b>Parallel</b>: split account and access tasks to different approvers who act at the same time.</li><li><b>Serial</b>: the second-level activity is created and assigned only after the first level completes.</li></ul>",
      trap: "<p>In Lab 6 even the auto-approval and single-level workflows are created with type <b>Serial</b>. Risk-based routing is a <b>condition (if-else)</b> block inside a serial workflow, not a separate type.</p>",
      ref: "Lecture: Workflow (Approval Logic) — parallel and serial. Lab 6 UC3–UC5.",
      qs: [
        { t: "mcq", q: "In a serial workflow, when is the second-level approval activity created?", o: ["Only after the first level of approval completes", "At the same time as the first level", "Before the request is submitted", "After provisioning finishes"], a: [0], e: "Serial: the next step starts only after the previous one completes." },
        { t: "scn", q: "Every request must go to the manager, and if the entitlement risk is greater than 3 it must also go to the entitlement owner. Which design matches the lab?", o: ["A serial workflow with manager approval, then an if-else condition on entitlement.risk gt 3 routing to the entitlement owner", "A parallel workflow sending to manager and owner at once for every request", "An auto-approval workflow", "A technical rule"], a: [0], e: "Lab 6 UC5 builds this exact two-level risk-based serial workflow." },
        { t: "mcq", q: "What is the main use of a parallel workflow?", o: ["Different approvers act on separate parts (for example account vs. access tasks) at the same time", "Approvals happen strictly one after another", "Requests are approved without any approver", "Requests are rejected automatically"], a: [0], e: "Parallel workflows let multiple tasks be completed at the same time." }
      ]
    }
  ]
});

window.SCIP.sections.push({
  id: 6,
  short: "SoD",
  title: "Segregation of Duties (SoD) & Mitigating Controls",
  blurb: "How Saviynt models toxic access, prevents and detects it, compensates for it, and tracks each violation to closure.",
  topics: [
    {
      n: 41,
      title: "Segregation of Duties (SoD) Core Hierarchy",
      tags: ["SoD", "segregation of duties", "function", "ruleset", "risk", "toxic combination", "SOX"],
      src: "mixed",
      def: "<p><b>Segregation of Duties (SoD)</b> prevents one person from holding conflicting access that could enable fraud or error, for example both <i>create vendor</i> and <i>pay vendor</i>. Saviynt models it as a hierarchy: <b>Rulesets</b> contain <b>Risks</b>; each risk pairs conflicting <b>Functions</b>; each function is a set of entitlements (transactions/permissions) that perform a business activity. A user holding entitlements from all functions of a risk has a <b>toxic combination</b> and an <b>SoD violation</b>.</p>",
      how: "<ul><li><b>Function</b>: a business activity defined by entitlements (for example “Maintain Vendor Master”).</li><li><b>Risk</b>: the conflict between functions, with a risk level/criticality (for example “Create vendor and process payment”).</li><li><b>Ruleset</b>: a collection of risks for an application or regulation (for example SAP SOX ruleset).</li><li>SoD is enforced preventively in ARS and detectively by scheduled analysis; violations feed certifications and the Trust Model (<b>SOD Compliant</b> signal: more violations, lower score).</li><li>The AAG pillar extends SoD deep into ERP and HR apps.</li></ul>",
      trap: "<p>A <b>risk is the conflict</b>, a <b>function is one side</b> of it. Holding one function is fine; the violation exists only when a user holds the conflicting functions together. <span class='badge verify'>Verify</span> Saviynt’s exact object names in the SoD module docs.</p>",
      ref: "Lecture: About Saviynt (AAG), ARS overview (toxic combinations), Trust Modelling (SOD Compliant signal). Hierarchy detail is beyond the L100 manuals: verify.",
      qs: [
        { t: "mcq", q: "In Saviynt’s SoD model, what does a risk represent?", o: ["A conflict between functions that together allow fraud or error", "A single entitlement", "A SAV role", "An approval workflow"], a: [0], e: "A risk pairs conflicting functions; a function is a set of entitlements for one activity." },
        { t: "mcq", q: "Order the SoD objects from broadest to most granular.", o: ["Ruleset → Risk → Function → Entitlement", "Function → Ruleset → Risk → Entitlement", "Entitlement → Function → Risk → Ruleset", "Risk → Ruleset → Entitlement → Function"], a: [0], e: "Rulesets hold risks, risks pair functions, functions are made of entitlements." },
        { t: "tf", q: "True or False: A user holding only the “Create Vendor” function, with no payment access, has an SoD violation for the vendor-payment risk.", a: [1], e: "False. A violation needs the conflicting functions held together." }
      ]
    },
    {
      n: 42,
      title: "Preventive SoD vs. Detective SoD",
      tags: ["preventive SoD", "preventative", "detective SoD", "ARS checkout", "real-time", "scheduled scan"],
      src: "mixed",
      def: "<p><b>Preventive SoD</b> checks a request <b>before</b> access is granted: ARS evaluates the cart in real time and shows risks so the request can be blocked, routed for extra approval or justified with a mitigating control. <b>Detective SoD</b> scans <b>existing</b> access in the warehouse on a schedule (after imports) to find violations already present.</p>",
      how: "<ul><li><b>Preventive</b> (lecture): “SOD Preventative Check — an end user will be able to view” risks during the request; Saviynt provides the risks and SoDs associated with the request so approvers see them; workflows support SoD cases.</li><li><b>Detective</b>: scheduled SoD evaluation over imported accounts and entitlements (catches out-of-band grants and legacy access); results go to the violations workbench and certifications. <span class='badge verify'>Verify</span> job name.</li><li>Use both: preventive stops new toxic access; detective cleans up existing and out-of-band access.</li></ul>",
      trap: "<p>Preventive happens at <b>request time (checkout)</b>; detective happens <b>after the fact</b> (import/scheduled scan). Access granted directly in the target never passes ARS, so only detective SoD catches it.</p>",
      ref: "Lecture: ARS Big Picture (preventative SoD checks), Application Access Request Features (SOD Preventative Check), Workflow (supports SOD cases). Detective details: verify.",
      qs: [
        { t: "mcq", q: "When does a preventive SoD check run?", o: ["During the access request, before access is granted", "Only during quarterly certifications", "After the account is deleted", "When the Log Viewer is opened"], a: [0], e: "Preventive SoD evaluates the request in ARS before approval and provisioning." },
        { t: "scn", q: "An admin granted a toxic SAP role directly in SAP, bypassing Saviynt. Which control will catch it?", o: ["Detective SoD after the next SAP import", "Preventive SoD in ARS", "The email template", "The Assisted Configuration"], a: [0], e: "Out-of-band access never passes ARS, so only detective scanning of imported access finds it." },
        { t: "tf", q: "True or False: Organizations should use preventive and detective SoD together.", a: [0], e: "True. Preventive blocks new violations; detective finds existing and out-of-band ones." }
      ]
    },
    {
      n: 43,
      title: "Mitigating Controls",
      tags: ["mitigating control", "compensating control", "risk accepted", "business justification", "SOD"],
      src: "mixed",
      def: "<p>A <b>mitigating control</b> is a compensating business or audit control applied when a user must keep conflicting (toxic) access for operational reasons. Lab glossary: <i>controls that can be implemented to mitigate the risk posed by a user violating a SOD or critical access rule.</i></p>",
      how: "<ul><li>During a request, if SoD violations appear, the requester provides <b>business justification</b> and can select <b>mitigating controls</b> (lecture, ARS flow).</li><li>Examples: monthly review of vendor payments by finance management, dual sign-off above a threshold, log monitoring of sensitive transactions.</li><li>Attaching a mitigating control lets the violation be accepted for a period with a named owner and evidence; certifiers can also mitigate during access review.</li><li>Accepted risks should be time-bound and re-reviewed. <span class='badge verify'>Verify</span> expiry settings.</li></ul>",
      trap: "<p>A mitigating control does <b>not remove</b> the conflicting access; it <b>compensates</b> for it. Removing the access is <b>remediation</b>.</p>",
      ref: "Lab glossary: Mitigating Control. Lecture: Access Request flow (justification and mitigating controls); Why Certification (removing and mitigating access).",
      qs: [
        { t: "mcq", q: "What is a mitigating control?", o: ["A compensating control applied when a user must keep access that violates an SoD or critical access rule", "A workflow that removes all conflicting access", "A SAV role for auditors", "A job that imports entitlements"], a: [0], e: "This matches the lab glossary definition." },
        { t: "scn", q: "A small branch has one finance clerk who must both create vendors and post payments. What is the right governance response?", o: ["Accept the risk with a mitigating control, such as monthly manager review of payments", "Ignore the violation", "Grant ROLE_ADMIN to the clerk", "Delete the vendor master"], a: [0], e: "When toxic access is operationally required, apply a compensating mitigating control." },
        { t: "tf", q: "True or False: Applying a mitigating control removes the conflicting entitlements.", a: [1], e: "False. Mitigation compensates; remediation removes access." }
      ]
    },
    {
      n: 44,
      title: "SoD Violation Statuses & Lifecycle Transitions",
      tags: ["violation status", "Open", "In-Progress", "Risk Accepted", "Remediated", "Closed", "workbench"],
      src: "verify",
      def: "<p>Each SoD violation moves through statuses in the SoD/violations workbench so compliance teams can prove what happened to it: <b>Open</b>, <b>In-Progress</b>, <b>Risk Accepted</b>, <b>Remediated</b>, <b>Closed</b>.</p>",
      how: "<div class='tbl'><table><tr><th>Status</th><th>Trigger that moves it there</th></tr><tr><td>Open</td><td>Detected by a preventive or detective SoD evaluation; no action yet.</td></tr><tr><td>In-Progress</td><td>Someone starts acting on it (review, remediation request or mitigation submitted and pending).</td></tr><tr><td>Risk Accepted</td><td>A mitigating control is assigned and the risk acceptance is approved (often time-bound).</td></tr><tr><td>Remediated</td><td>The conflicting access is removed (revoke task completed), so the combination no longer exists.</td></tr><tr><td>Closed</td><td>Final state after remediation is confirmed by re-evaluation/import, or after a risk acceptance expires or is closed out.</td></tr></table></div><p>If a risk acceptance expires without renewal, the violation returns to <b>Open</b> for review. <span class='badge verify'>Verify</span> exact labels and transitions in your Saviynt release; the L100 manuals do not cover the SoD workbench.</p>",
      trap: "<p><b>Risk Accepted</b> ≠ <b>Remediated</b>. Risk Accepted means the access stays with a mitigating control; Remediated means the access is gone. A remediated violation is confirmed by the next import/evaluation before closing.</p>",
      ref: "Beyond the L100 manuals. Status names follow the syllabus; confirm in Saviynt SoD documentation.",
      qs: [
        { t: "mcq", q: "A violation’s conflicting entitlement has been revoked and the revoke task completed. Which status reflects this?", o: ["Remediated", "Risk Accepted", "Open", "In-Progress"], a: [0], e: "Remediated means the conflicting access was removed." },
        { t: "mcq", q: "What moves a violation to Risk Accepted?", o: ["Assigning a mitigating control and approving the risk acceptance", "Running the WSRETRY job", "Deleting the user", "Exporting the violation report"], a: [0], e: "Risk acceptance keeps access with a compensating control." },
        { t: "tf", q: "True or False: Risk Accepted and Remediated both mean the toxic access has been removed.", a: [1], e: "False. Only Remediated means removal; Risk Accepted keeps access with a mitigating control." }
      ]
    }
  ]
});
