# Vectra Assure presentation readiness

The presentation is on **7 December 2026**. The readiness cutoff is **6 December 2026 at 21:00 SAST (19:00 UTC)**.

The acceptance environment returned **HTTP 404** at root, health and both storage probes as checked on 5 December UTC. No deployed commit or Worker deployment ID was verified.

## Release decision

| Decision | Status | Reason |
| --- | --- | --- |
| Presentation | **NO-GO for live integrated demonstration** | No reachable acceptance Worker or verified synthetic account handover. The offline walkthrough is available with mock and specimen labels. |
| Controlled pilot | **NO-GO** | Requires live authenticated assessment and security acceptance, verified isolation and resolution of blocking dependencies. |
| Production | **NO-GO** | Requires pilot acceptance, final rules and sign-off workflow, security clearance, backup recovery and operating ownership. |
| Real beneficiary processing | **NO-GO** | Synthetic-only operation remains mandatory. Technical, legal and organisational clearance is outstanding. |

## Starting baseline

- Canonical application is the Worker, private scanner and Next.js static frontend under `emalahleni-app/`. The root build ZIP is a separate artifact. Default `main` was `92401aa736aa39c9b181356f26cc7c1947dc6211` (PR #13 merge). No GitHub release was listed.
- The latest verifiable R1 candidate was draft [PR #14](https://github.com/langaludidi/-Emalahleni/pull/14) at `10d31d1374a1b8f6ef626f11f0893f5f7330e99e`, 28 commits ahead of main. Also open were [PR #11](https://github.com/langaludidi/-Emalahleni/pull/11) for draft Smart Capture integration and [PR #1](https://github.com/langaludidi/-Emalahleni/pull/1) for the read-only dashboard. Their open state grants no release acceptance.
- GitHub reported success on the R1 head for [app/build/browser](https://github.com/langaludidi/-Emalahleni/actions/runs/41444814120), [private scanner](https://github.com/langaludidi/-Emalahleni/actions/runs/41444821527) and [R1 deployment configuration](https://github.com/langaludidi/-Emalahleni/actions/runs/41444814266). The R1 workflow performs a dry-run. Neither a green workflow nor a built scanner image verifies Cloudflare runtime health.
- Historical PR text describes the original inherited records. Later [repository handoff](../emalahleni-app/R1_ACCEPTANCE.md) records authorised cleanup and synthetic reseeding in November. Current acceptance branch contents, Auth login and bucket contents require operator verification before enabling case APIs. No beneficiary records were accessed in this review.

## Work completed

- Fixed three missing Cloudflare Rate Limit bindings that would fail closed with HTTP 503 on acceptance API routes. Kept all initial case, upload and OCR flags disabled and added preflight checks for namespace separation and configured limits. This fixes a configuration defect distinct from the still-observed HTTP 404.
- Added direct Worker tests for anonymous and expired signed sessions against case reads/writes, department reviews, exports and document operations. Tested the actual token verifier using ephemeral keys.
- Updated Next.js to locked 16.5.0 and direct Zod to locked 4.6.7. The production dependency audit changed from seven findings (two critical) to six (one critical). Remaining findings are in the Neon Auth dependency chain, including nested Zod and Better Auth. The current Neon Auth release still advertises affected dependency versions. Assess hosted and client feature exposure and secure a vendor-supported dependency path before live rollout. [Next.js and dependency advisories](https://github.com/advisories)
- Prepared the executive and detailed runbook, synthetic scenario inventory, specimen PDF, verification preview, labelled offline assurance and exception handouts, and dashboard/scanner/ID review screenshots and screen recordings from the Chromium browser suite.

## Lifecycle status

| Capability | Evidence and open work |
| --- | --- |
| Project administration | Organisation-scoped project creation, creator-admin grant, active membership and dashboard exist. Team allocation uses operator setup. Dedicated configuration and template-management controls require product and delivery work. |
| Registration | Draft save, reopening, version checks, conditional field validation and duplicate reference handling exist. Duplicate person matching across references needs approval and implementation. |
| Documents and scanner | Upload intent, media/size/hash checks, quarantine, private malware scanning, retry and authenticated verified-hash download exist. Local OCR reads synthetic PDF and image. Device camera, framing, cropping, rotation, enhancement, multipage capture and capture-to-PDF remain unverified or absent from the acceptance evidence. |
| Smart Capture | The private scanner can read labelled applicant ID data. The app presents suggestions for selective operator confirmation and R1 supports advisory comparisons bound to stored evidence SHA and form version. Site photo metadata uses a separate source-bound proposal. Broad classification, arbitrary document mapping and a live confidence/verification walkthrough remain open. No simulated production provider has been added. |
| Assessment | Readiness checks, current-form evidence verification and DoHS section decisions exist. Final application-level submission, return, approval/rejection and sign-off require authorised workflow and rules. Document or section outcomes cannot be presented as final application decisions. |
| Audit | Draft, project, evidence and review commands emit attributed events. Current-form version and SHA checks link assessed results to evidence. The download path verifies SHA but emits no access event. A complete operator audit history and comprehensive audit immutability acceptance are open. |
| Reports | Per-case draft verification PDF and evidence pack exist. Dashboard queries and counts are exercised by PostgreSQL and browser fixtures. Live reconciliation, CSV, and in-app project assurance and exception exports are open. Offline examples are presentation handouts. |
| Demo | Offline rehearsal inventory and materials are ready. Live synthetic project population, role handover, full clean-session rehearsal and deployment freeze require a reachable isolated environment. |

## Permission matrix

Backend case access requires an authenticated identity with active project membership. Project creation is granted separately at organisation scope. Project-specific roles confer no access in another project.

| Role or account | Read assigned project/cases and eligible evidence | Create/edit eligible drafts and upload/scan | Verify or reject evidence | Record DoHS section decision |
| --- | --- | --- | --- | --- |
| ADMIN, ASSESSOR | Yes | Yes | Yes | No |
| OFFICER, FIELD_OFFICER, MANAGER | Yes | Yes | No | No |
| DOHS_REVIEWER | Yes | No | No | Yes |
| Other read-only member where provisioned | Yes, subject to RLS | No | No | No |
| Anonymous, expired, unassigned, revoked, or outsider for that project | Denied | Denied | Denied | Denied |

Matrix reflects source paths and local role checks. Rehearse direct requests in an isolated live tenant with two projects, same-project role boundaries, revocation and a private evidence object. Confirm download access logs and protected audit update/delete restrictions after implementation.

## Evidence and release references

| Check | Result |
| --- | --- |
| Clean lockfile install, application unit and type checks | Install passed with existing auth peer warnings. 59 unit tests and type checks passed, including cryptographic and stale-evidence checks and the new direct Worker denials. The app declares no lint script. |
| PostgreSQL 17 | Disposable synthetic fixtures for upload and review concurrency, project permissions, revocation, migration replay and findings RLS. |
| Build | Static export and Worker dry-run. Dedicated R1 preflight checks compiled Auth issuer isolation, private resource names, feature flags and bindings. |
| Browser | Chromium desktop/mobile viewport journeys exercise capture, navigation, ID confirmation, review, mock failures and preview PDF against a local Worker with mocked Auth and service responses. Hard refresh passed in fixture journeys. WebKit could not launch because the host lacks required libraries. Physical devices and live Auth remain open. |
| Scanner | Local runtime suite passed five tests, including Tesseract and Poppler PDF/image extraction, bounded inputs, endpoint/auth contract and scanner-unavailable rejection. The built image passed the ClamAV clean and standard harmless antivirus test-file checks, authenticated readiness, SHA matching, PDF rasterisation and OCR. Local native workerd admitted requests through the rate limiter but could not start its scanner on this host’s Docker network. The equivalent GitHub scanner workflow passed. |
| Dependency security | Production npm audit still fails its security gate with one critical, three high and two low findings. |
| Live acceptance | Root, `/healthz`, `/storage-healthz` and `/storage-probe` all returned HTTP 404. Scoped Cloudflare access and verified Neon synthetic accounts were unavailable in the current execution host. |
| Rollback and recovery | Repository procedures identify isolated resource boundaries and additive migrations. Neon/R2 backup verification, paired restoration, key recovery and a deployed Worker rollback remain untested. |

- Source-equivalent remediation commits are local `d3c729a9bdb61f2aef82ba3c97a7fd3f434b5926` and GitHub `1b1f628ffc7b188d4e7104abb2583a7fb442c8f7`. The draft release branch targets the R1 branch so its change set can be reviewed without altering PR #14. [Draft PR #15](https://github.com/langaludidi/-Emalahleni/pull/15)
- GitHub verified the remediation with [aggregate checks](https://github.com/langaludidi/-Emalahleni/actions/runs/47571351321), [private scanner integration](https://github.com/langaludidi/-Emalahleni/actions/runs/47571384954) and [isolated configuration dry-run](https://github.com/langaludidi/-Emalahleni/actions/runs/47571351300).
- Documented acceptance target [vectra-assure-r1-acceptance.ludidil.workers.dev](https://vectra-assure-r1-acceptance.ludidil.workers.dev/). It is currently unavailable. No live release was deployed. The branch is preserved as a draft candidate. No production changes or production migrations were made.
- Live demonstration accounts must be provisioned and verified by the acceptance Auth operator, then handed over through the organisation’s password vault or approved one-time sharing. See the [demo runbook](VECTRA_ASSURE_DEMONSTRATION_RUNBOOK.md).

## Completion and engineering estimate

**7 of 16 acceptance gates verified (44%, rounded).** Each gate counts once. The denominator is the observed acceptance checklist below.

| Verified gates (7) | Open gates (9) |
| --- | --- |
| Baseline and candidate established | Reachable acceptance deployment with version ID |
| Install, build, unit and type checks | Verified accounts, secure handover and synthetic project population |
| Isolated PostgreSQL permissions and concurrency | Live authenticated storage, malware scanning and evidence retrieval |
| Chromium desktop/mobile fixture rehearsal | Live camera and Smart Capture acceptance on supported devices |
| Local scanner runtime and OCR | Approved application workflow and final sign-off |
| Protected endpoint session denials | Audit access logging, operator history and full live permission acceptance |
| Offline runbook and evidence pack | Live dashboard reconciliation and project/exception/CSV exports |
|  | Critical dependency finding resolved or formally dispositioned by security owner |
|  | Paired backup restoration, rollback, live rehearsal and release freeze |

Estimate after access and vendor decisions are available:

- **1–2 engineering days** for isolated deployment, verified test accounts, synthetic seeding, real service smoke checks and rehearsal of the supported subset.
- **8–15 engineering days** for agreed application lifecycle, audit views and access logging, scoped reporting, browser/device coverage and pilot validation. Validate scope and rules before committing to this estimate.
- **3–6 additional engineering days** for recovery rehearsal, security retesting and operating controls. Vendor fixes, infrastructure provisioning, legal review and business sign-off have separate lead times.

## POPIA and release ownership

The responsible party must identify the applicable lawful grounds and purposes, ensure notice and data minimisation, define retention and secure disposal, provide access/correction processes, and assign responsibility for safeguards and incidents. Where relevant, confirm the legal basis for children’s information and special personal information, including disability-related information. Verify hosting locations and cross-border transfer conditions, operator agreements and controls over subprocessors. Assign an Information Officer and establish the section 22 incident assessment and notification process. Record legal and organisational approvals before onboarding any real beneficiary data. [Protection of Personal Information Act 4 of 2013](https://www.gov.za/documents/protection-personal-information-act)

The operator must verify a clean acceptance tenant, configure the scoped deploy host and publish the existing fail-closed candidate before enabling protected features. Capture the Cloudflare deployment ID and commit, run the synthetic checks from the runbook, review the unresolved dependencies with security, then make a fresh GO/NO-GO decision. Keep a verified preceding release or the rehearsal pack available as the fallback.
