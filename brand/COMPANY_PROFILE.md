# AirSend — Company & Product Reference (December 2026 Profile)

> Comprehensive product, operational, security, and commercial knowledge base extracted from the official 15-page **AirSend Company Profile (December 2026)**.

---

## 1. Executive Summary
- **Category**: Hosted Business Email
- **Headline**: *Business email for your team*
- **Core Proposition**: AirSend hosts business email on a domain your organisation controls (`www.airsend.org`). AirSend runs the mail infrastructure while your organisation decides which customer-facing addresses to offer, who can receive and reply from them, and how much mailbox capacity each employee needs.
- **Official Domain & Contacts**:
  - Website: `https://www.airsend.org` (`airsend.org/contact`)
  - Public Brand Emails: `info@airsend.org`, `support@airsend.org`
  - Profile Department Emails: `sales@airsend.org`, `privacy@airsend.org`
  - Facebook: `https://www.facebook.com/airsend.org`
  - LinkedIn: `https://www.linkedin.com/company/airsend-india/`

---

## 2. Flagship Differentiators
1. **Packages by Employee**: Buy and assign different mailbox plans inside a single workspace on one billing interval. Give a designer or power user more storage and larger attachment limits while office staff stay on standard plans.
2. **Group Mail**: Give customers one shared team address (e.g., `orders@example.com`, `sales@example.com`). Administrators choose which members receive incoming enquiries and which members are authorised to reply *as* the group (`From: Orders <orders@example.com>`). Available on eligible plans.
3. **Decoupled Mailboxes, Seats & Administrative Roles**: An employee's mailbox, their paid seat, and their administrative role are three separate decisions that can be adjusted independently as people join, change roles, take leave, or depart.

---

## 3. Complete Feature Catalogue (12 Areas)
1. **Workspace Controls**: Manage mailboxes, roles, groups, quotas, and invoices. View seats in use and adjust renewal quantities.
2. **Email Scheduler**: Pick a local send time; edit, cancel, or send immediately from **Outbox** before delivery starts; set a separate **follow-up reminder** linked back to the thread.
3. **Contact Manager**: Store company, role, notes, and alternate addresses. Organise with tags, favourites, and personal contact groups. Merge duplicates and import/export **CSV** and **vCard**.
4. **Domains & Branding**: Connect multiple domains, verify senders, add aliases, and brand the Webmail sign-in (e.g., `webmail.example.com` with custom HTTPS & company branding). Guided DNS & authentication setup (**SPF, DKIM, DMARC**).
5. **Inbox & Search**: Threaded reading, labels, stars, bulk actions, saved searches, incoming mail filters, sender blocking, and attachment previews.
6. **Writing & Cover**: Rich-text drafts, signatures, reusable reply snippets, away/out-of-office replies, and rule-based forwarding to verified addresses.
7. **Delivery & Integrations**: Delivery and bounce trend analytics, single-recipient SMTP event tracing, versioned email templates, and (on eligible plans) **scoped API keys**, **webhooks**, and **dedicated sending IPs**.
8. **Security & Privacy**: Authenticator MFA requirement, active device/session management, individually revocable **app passwords**, incoming attachment scanning, isolated HTML message rendering, remote image blocking, and **audited read-only mailbox access grants (up to 4 hours)**.
9. **Apps & Offline Mail**: Full Webmail plus standard **IMAP/SMTP** support (Outlook, Apple Mail, Thunderbird, mobile clients). Supported **AirSend Desktop** installations provide an encrypted native offline database to search synced mail, save drafts, and queue replies offline, plus remote wipe for enrolled clients.
10. **AI Writing Assistant**: Summarise threads, draft replies, and rewrite text for employee review before sending (human-in-the-loop). Requires an enabled AI provider and a seat with AI allowance.
11. **Support & Partners**: Built-in support tickets in both Webmail and Workspace. Approved IT partners and agencies can provision, manage, and optionally bill separate client workspaces via the **Partner Console**.

---

## 4. Product Surfaces & Navigation

### A. Webmail (For People Answering Customers)
- Keeps message threads, buyer contact cards (direct addresses, notes, tags), and follow-up reminders together.
- Shows group delivery context clearly (e.g., `ORDERS · Delivered to you through orders@example.com · 3 members`, `External` sender badge).
- Authorised members select the group address in the `From` dropdown when replying, insert standard snippets/signatures, schedule delivery in local time via Outbox, and attach a follow-up reminder.
- If an employee is away, authorised colleagues in the group already have the thread and can reply seamlessly from the team address.

### B. Workspace (Role-Scoped Admin Console)
Workspace dynamically displays only the sections permitted by the user's administrative role:
- **Sending**:
  - `Domains & DNS` — Domain verification, SPF, DKIM, DMARC, and custom Webmail hostname records
  - `Mail Domains` — Connected mail domains and routing
  - `API Keys & Senders` — Scoped API credentials and verified senders
  - `Webhooks` — Event subscriptions pushed to customer endpoints
  - `Email Templates` — Reusable, versioned email templates
- **Access Control**:
  - `Users & Mailboxes` — Create mailboxes, assign/move seats, inspect storage/attachment limits, suspend or unassign
  - `Group Mail` — Configure team addresses, recipient rosters, and authorised `From` senders
  - `Team & Roles` — Assign administrative roles (e.g., Workspace Owner, daily admin/manager, **Support Engineer** for bounce/delivery diagnostics)
  - `Audit Log` & `Activity` — Tamper-evident hash-chained record of administrative actions
  - `Mailbox Access` — Request, approve, audit, and revoke temporary read-only mailbox grants
- **Operations & Billing**:
  - `Overview & Analytics` — Workspace-wide sending activity and bounce trends
  - `Delivery` — Recipient-level SMTP timelines (`Created` → `Queued` → `Processing` → `Delivered`, timestamps, elapsed seconds, and raw SMTP responses like `SMTP 250 Receiving server accepted the message`) inspectable without opening employee mailboxes
  - `Billing & Plan` — Seat plans, quantities, quotes, proration, and renewal adjustments
  - `Invoices` — Charges and coverage dates for directly billed workspaces

---

## 5. Team Lifecycle & Billing Rules

### Staffing Lifecycle
1. **New hire joins**: Assign an available seat under `Users & Mailboxes`, add to relevant `Group Mail` rosters, set group send permission, and sign in via Webmail or IMAP/SMTP app password.
2. **Role requires larger files**: Check mailbox usage and move only that mailbox to an available higher-capacity seat; colleagues keep their existing plans.
3. **Temporary absence**: Update group cover/reply permissions; optionally **suspend** the absent employee to block sign-in temporarily while keeping their assigned seat.
4. **Permanent departure**: Remove group and admin permissions. **Unassigning** preserves the mailbox address and stored history; once mail-server access closes, the seat becomes free to assign to another hire (or release in `Billing & Plan` so fewer seats renew).

### Plans & Purchasing Mechanics
- **Buy, then assign**: In a directly billed workspace, the Owner activates paid billing. Owner or manager chooses plan quantities in `Billing & Plan`; extra prepaid seats unlock once payment settles, then get assigned in `Users & Mailboxes`.
- **Per-mailbox vs. shared allowances**:
  - *Per-mailbox*: Storage quota, attachment size limit, alias count, and plan-specific features (e.g., AI allowance).
  - *Workspace-shared*: Monthly recipient allowance (1 message to 10 recipients = 10 units), group limits, API keys, and webhooks.
- **Billing interval & proration**: One billing interval per workspace; mid-period seat additions are prorated for the remainder of the cycle. When offered, trials cover the first seat for the stated trial period.

---

## 6. Security, Oversight & Data Privacy

### Who Controls Access to Company Mail? (`Mailbox Access`)
Administrative roles do **not** automatically allow reading employee emails. Console read access requires a dedicated, audited grant:
- **Workspace Owner**: Can open a read-only grant directly (records ticket, reason, requester, and time window).
- **Another Authorised Administrator**: Submits a request for a specific mailbox; the **Workspace Owner** approves or declines.
- **AirSend Staff or Reseller**: Dual-gate approval — an **authorised AirSend reviewer** must approve the request *before* the **Workspace Owner** decides.
- **Strict Limits**: Every grant is **read-only**, scoped to **one requester and one mailbox**, capped at **up to 4 hours**, logged on every use, expires automatically, and **can be revoked early**.

### Technical Safeguards & Privacy
- **Transport & Storage**: TLS for Webmail and IMAP/SMTP connections; incoming attachments wait for a pipeline **scan verdict**; application-managed attachments are **encrypted before object storage**.
- **Webmail Isolation**: Message HTML is sanitised, rendered inside an **isolated frame**, and supports blocking remote tracking images.
- **Data Integrity**: Database access policies isolate tenant records; **linked hashes** in audit history make tampering detectable.
- **AI Privacy**: Prompts and selected thread context are sent only when invoked to the configured provider, and the employee always reviews output before sending.
- **Retention & Portability**: Deleted mail in Trash is restorable within the retention window. Full exit portability via IMAP mail copy and CSV/vCard contact export.
- **No Data Selling**: AirSend's privacy policy explicitly rules out selling personal data or using it for targeted advertising.

---

## 7. Migration, Pilot & Partner Models

### 4-Step Migration to AirSend
1. **Assign roles**: Workspace Owner, DNS manager, historical mail copier, and cutover approver (keep legacy provider active during transition).
2. **Prepare destination**: Verify domain, buy/assign seats, create mailboxes & groups, and publish **SPF, DKIM, and DMARC** from `Domains & DNS`.
3. **Migrate data**: Copy historical messages via a compatible **IMAP client** while both mailboxes remain open; import contacts via **CSV/vCard**; recreate active signatures, rules, and verified forwarding.
4. **Cut over MX**: Update **MX records**, test external inbound/outbound mail, and keep old provider readable until history and delivery are verified.

### 5-Check Team Pilot
1. **Employee answers**: External test email to shared group address → authorised reply as group → verify external `From` header & internal distribution.
2. **Team follow-up**: Save contact + order note, schedule reply, edit queued message in Outbox, and test follow-up reminder notification link.
3. **Admin sizes mailbox**: Compare two seat tiers in `Billing & Plan` (storage, attachments, seat count, coverage dates, renewal quote).
4. **Support traces delivery**: Inspect external recipient in `Delivery` timeline and match `SMTP 250` acceptance with external receipt.
5. **Owner checks access**: Run a test `Mailbox Access` request, verifying requester, reason, 4-hour expiry, audit trail, and early revocation.

### Direct vs. IT Partner Models
- **Direct Service**: Organisation owns and bills the workspace directly.
- **Through an Approved Partner**: Partner provisions the workspace, invites the client Owner, and handles seat billing where applicable—while the **client retains its own workspace and Owner control**.
- **Partner Programme**: Agencies and IT providers manage client workspaces and track commission/payout statements in the **Partner Console**.

---

## 8. Key Clarifications (Buyer FAQ)
- **Alias vs. Group vs. Contact Group**:
  - **Alias**: An extra address routed to *one* individual mailbox.
  - **Workspace Group (`Group Mail`)**: A shared team address delivering to *multiple* members with granular permission to reply as the group.
  - **Personal Contact Group**: An employee's address-book list used to populate `To`, `Cc`, or `Bcc`.
- **Lost Device Handling**: Revoke active Webmail sessions and per-device app passwords immediately; enrolled AirSend Desktop clients execute remote wipe upon connection (separately downloaded local files remain on disk).
