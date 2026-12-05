# Vectra Assure presentation readiness

The presentation is on **7 December 2026**. The readiness cutoff is **6 December 2026 at 20:00 SAST (18:00 UTC)**.

The acceptance environment returned **HTTP 404** at root, health and both storage probes as checked on 5 December UTC. The health response included Cloudflare error 1042. No deployed commit or Worker deployment ID was verified. [Cloudflare error reference](https://developers.cloudflare.com/workers/observability/errors/)

## Release decision

| Decision | Status | Reason |
| --- | --- | --- |
| Presentation | **NO-GO for live integrated demonstration** | No reachable acceptance Worker or verified synthetic account handover. The offline walkthrough is available with mock and specimen labels. |
| Offline presentation | **GO** | The offline presenter pack includes fictional case scenarios, labelled browser recordings, application-generated preview PDF and illustrative management handouts. |
| Controlled pilot | **NO-GO** | Requires hosted authenticated assessment, provider security confirmation, verified isolation and operational acceptance. |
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
- Preserved the earlier Next.js and direct Zod fixes. Replaced the retired `@neondatabase/auth@0.5.0-beta` import with the supported Neon SDK `@neon/auth@0.8.2`. The lockfile now resolves Better Auth 1.7.29. The two reported account-takeover advisories list 1.7.7 as the fix. The production-only audit returned zero findings. The all-dependency audit still reports three high and one moderate finding in the Wrangler development chain. [OAuth Proxy advisory](https://github.com/advisories/GHSA-r4xp-prcw-77qf) · [Magic Link advisory](https://github.com/advisories/GHSA-965c-763c-88jm)
- Read the isolated branch's managed Auth configuration and verified its JWKS returned HTTP 200 with Ed25519 keys. The sole explicit trusted origin is the acceptance Worker. I disabled localhost origins on that isolated branch and confirmed the change through a fresh read. The application invokes password, OTP verification and account recovery through the vendor SDK. Magic Link and the OAuth server plugin were disabled at inspection. Google shared social login is configured. Neon’s managed server version and OAuth Proxy configuration remain unverified. The SDK fix and local scan do not certify the managed Auth server. [Neon Auth](https://neon.com/docs/auth)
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
| Browser | Chromium desktop/mobile and WebKit desktop/iPhone 13 emulation passed local capture, navigation, validation, ID review, mock service failures, hard refresh and preview PDF checks. The same fixture suite intercepts Auth and application service requests. Physical devices and live Auth remain open. |
| Scanner | Local runtime suite passed five tests, including Tesseract and Poppler PDF/image extraction, bounded inputs, endpoint/auth contract and scanner-unavailable rejection. The built image passed the ClamAV clean and standard harmless antivirus test-file checks, authenticated readiness, SHA matching, PDF rasterisation and OCR. Local native workerd admitted requests through the rate limiter but could not start its scanner on this host’s Docker network. The equivalent GitHub scanner workflow passed. |
| Dependency and secret security | Runtime-only npm audit found zero advisories after the supported SDK upgrade. Full lockfile audit found three high and one moderate tooling advisory in the Wrangler → Miniflare → Undici/ws chain. The recovery candidate range was scanned with Gitleaks 8.30.1. |
| Live acceptance | Root, `/healthz`, `/storage-healthz` and `/storage-probe` all returned HTTP 404. Cloudflare control-plane access and verified synthetic sign-in accounts were unavailable. Cloudflare error 1042 from the public health route is consistent with no Worker serving that workers.dev hostname. The control plane is needed to distinguish a missing deployment from an inactive workers.dev route. The local acceptance dry-run listed all three rate limit bindings. Their hosted presence remains unverified. |
| Rollback and recovery | Repository procedures identify isolated resource boundaries and additive migrations. Neon/R2 backup verification, paired restoration, key recovery and a deployed Worker rollback remain untested. |

- Source-equivalent remediation commits are local `d3c729a9bdb61f2aef82ba3c97a7fd3f434b5926` and GitHub `1b1f628ffc7b188d4e7104abb2583a7fb442c8f7`. The draft release branch targets the R1 branch so its change set can be reviewed without altering PR #14. [Draft PR #15](https://github.com/langaludidi/-Emalahleni/pull/15)
- GitHub verified the earlier rate-limit remediation with [aggregate checks](https://github.com/langaludidi/-Emalahleni/actions/runs/47571351321), [private scanner integration](https://github.com/langaludidi/-Emalahleni/actions/runs/47571384954) and [isolated configuration dry-run](https://github.com/langaludidi/-Emalahleni/actions/runs/47571351300). See [PR #15 checks](https://github.com/langaludidi/-Emalahleni/pull/15/checks) for the recovery commit.
- Documented acceptance target [vectra-assure-r1-acceptance.ludidil.workers.dev](https://vectra-assure-r1-acceptance.ludidil.workers.dev/). It is currently unavailable. No live release was deployed. The branch is preserved as a draft candidate. No production changes or production migrations were made.
- Live demonstration accounts must be provisioned and verified by the acceptance Auth operator, then handed over through the organisation’s password vault or approved one-time sharing. See the [demo runbook](VECTRA_ASSURE_DEMONSTRATION_RUNBOOK.md).

## Acceptance matrix and engineering estimate

**8 of 16 acceptance gates verified (50%).** The gate for the reported critical application dependency was closed by the supported SDK update and the clean runtime audit. Hosted acceptance gates remain open.

| # | Acceptance gate | Status | Evidence or closure condition |
| --- | --- | --- | --- |
| 1 | Baseline and candidate | Verified | Existing draft PR #15 and the release branch comparison. |
| 2 | Install, build, unit and type checks | Verified | Clean lockfile install, static build, typecheck and 59 application tests. |
| 3 | PostgreSQL permissions and concurrency | Verified | Existing disposable synthetic PostgreSQL and CI suites. |
| 4 | Browser fixture rehearsals | Verified | Chromium desktop/mobile and WebKit desktop/iPhone 13 emulation passed capture, validation, mock uploads/reviews, refresh and draft PDF. |
| 5 | Local scanner runtime and OCR | Verified | Private scanner CI and isolated ClamAV, PDF and OCR tests. |
| 6 | Protected endpoint session denials | Verified locally | Actual verifier used for anonymous and expired Worker tests. Hosted session denials remain part of gate 12. |
| 7 | Offline presentation | Verified | Presenter index, deterministic fixture catalog, reports, screenshots and rehearsal media. |
| 8 | Reachable hosted acceptance with version ID | Open | Root and health return 404. Verify workers.dev registration, Worker and container versions and rate-limit bindings. |
| 9 | Verified synthetic accounts and populated project | Open | Obtain controlled mailbox aliases, complete OTP sign-in and assign project roles. |
| 10 | Authenticated storage and malware scanning | Open | Prove private R2 upload, scan and retrieval, hash verification and failed unauthorised reads. |
| 11 | Live camera and Smart Capture | Open | Exercise supported device capture, correction, source binding and persistence after reauthentication. |
| 12 | Hosted workflow and permission acceptance | Open | Rehearse sign-in/out, expiry/recovery, outsider and role denials, and application-level final decisions once approved. |
| 13 | Audit access and operator history | Open | Deliver access logging and operator history, then verify attribution and immutability. |
| 14 | Live dashboard reconciliation and project exports | Open | Compare live totals to synthetic records and verify supported report downloads. Project exception and CSV exports are open. |
| 15 | Critical application dependency advisory | Verified | Lockfile uses Better Auth 1.7.29 and runtime audit reports zero. Managed Auth service assurance and build-tool advisories are tracked separately. |
| 16 | Recovery, live rehearsal and release freeze | Open | Prove isolated recovery, rollback, repeat rehearsal and capture the deployed identifier. |

### Owner handover

1. Provide scoped access from the approved deployment host through its secret store. If the Worker does not exist, the Cloudflare owner can create the dedicated service and grant Worker Editor for it. Grant Workers Containers Write for initial scanner provisioning; validate the token against the identified target before deployment. The configured workers.dev endpoint needs no custom-domain or zone route grants. Existing R2 binding access for deployment uses Worker Editor. Separate operator access is needed only for direct bucket inspection or management. [Cloudflare Worker permissions](https://developers.cloudflare.com/workers/authorization/workers/) · [Cloudflare Containers deployment](https://developers.cloudflare.com/containers/guides/deploy/)
2. Provide operator-controlled synthetic mailbox aliases via the approved vault for the supported project roles. Complete normal OTP verification and bind only those identities to the isolated project. Ask Neon to confirm the managed server’s advisory disposition and OAuth Proxy posture. Keep credentials and verification codes out of GitHub and chat.
3. Once live acceptance is reachable, use the single physical iPhone Safari checklist in the runbook and report the result.

Estimate after access and vendor decisions are available:

- **1–2 engineering days** for isolated deployment, verified test accounts, synthetic seeding, real service smoke checks and rehearsal of the supported subset.
- **8–15 engineering days** for agreed application lifecycle, audit views and access logging, scoped reporting, browser/device coverage and pilot validation. Validate scope and rules before committing to this estimate.
- **3–6 additional engineering days** for recovery rehearsal, security retesting and operating controls. Vendor fixes, infrastructure provisioning, legal review and business sign-off have separate lead times.

## POPIA and release ownership

The responsible party must identify the applicable lawful grounds and purposes, ensure notice and data minimisation, define retention and secure disposal, provide access/correction processes, and assign responsibility for safeguards and incidents. Where relevant, confirm the legal basis for children’s information and special personal information, including disability-related information. Verify hosting locations and cross-border transfer conditions, operator agreements and controls over subprocessors. Assign an Information Officer and establish the section 22 incident assessment and notification process. Record legal and organisational approvals before onboarding any real beneficiary data. [Protection of Personal Information Act 4 of 2013](https://www.gov.za/documents/protection-personal-information-act)

The operator must verify a clean acceptance tenant, configure the scoped deploy host and publish the existing fail-closed candidate before enabling protected features. Capture the Cloudflare deployment ID and commit, run the synthetic checks from the runbook, review the unresolved dependencies with security, then make a fresh GO/NO-GO decision. Keep a verified preceding release or the rehearsal pack available as the fallback.
