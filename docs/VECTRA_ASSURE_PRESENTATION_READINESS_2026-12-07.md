# Vectra Assure presentation readiness

The presentation is on **7 December 2026**. The readiness cutoff is **6 December 2026 at 21:00 SAST (19:00 UTC)**.

The acceptance environment returned **HTTP 404** at root, health and both storage probes at the 6 December SAST readiness review. All four responses and the separate protected projects API probe returned Cloudflare error 1042. No deployed commit or Worker deployment ID was verified. [Cloudflare error reference](https://developers.cloudflare.com/workers/observability/errors/)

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
- Preserved the earlier Next.js and direct Zod fixes. Replaced the retired `@neondatabase/auth@0.5.0-beta` import with the supported Neon SDK `@neon/auth@0.8.2`. The lockfile now resolves Better Auth 1.7.29. The affected path was `@neondatabase/auth@0.5.0-beta → better-auth@1.6.23`. CVE-2026-114607 requires Magic Link plus social or Generic OAuth. The separate OAuth Proxy advisory requires that plugin. The app uses the Neon browser SDK and validates tokens at the Worker. Neon hosts the Auth server, so reachability of its OAuth Proxy code is unverified. Both advisories identify 1.7.7 as patched. The production-only audit returned zero findings. The earlier full audit reported four separate Wrangler tooling findings. Wrangler 4.171.0 resolves the patched Miniflare chain, and the fresh full audit reports zero findings. [OAuth Proxy advisory](https://github.com/advisories/GHSA-r4xp-prcw-77qf) · [Magic Link advisory](https://github.com/advisories/GHSA-965c-763c-88jm)
- Read the isolated branch's managed Auth configuration and verified its JWKS returned HTTP 200 with Ed25519 keys. The sole explicit trusted origin is the acceptance Worker. I disabled localhost origins on that isolated branch and confirmed the change through a fresh read. The application invokes password, OTP verification and account recovery through the vendor SDK. Magic Link and the OAuth server plugin were disabled at inspection. Google shared social login is configured. Neon’s managed server version and OAuth Proxy configuration remain unverified. The SDK fix and local scan do not certify the managed Auth server. [Neon Auth](https://neon.com/docs/auth)
- Prepared the executive and detailed runbook, synthetic scenario inventory, specimen PDF, verification preview, labelled offline assurance and exception handouts, and dashboard/scanner/ID review screenshots and screen recordings from the Chromium browser suite.

## Lifecycle status

| Capability | Evidence and open work |
| --- | --- |
| Project administration | Organisation-scoped project creation, creator-admin grant, active membership and dashboard exist. Team allocation uses operator setup. Dedicated configuration and template-management controls require product and delivery work. |
| Registration | Draft save, reopening, version checks, conditional field validation and duplicate reference handling exist. Duplicate person matching across references needs approval and implementation. |
| Documents and scanner | Upload intent, media/size/hash checks, quarantine, private malware scanning, retry and authenticated verified-hash download exist. Local OCR reads synthetic PDF and image. The UI accepts one PDF/JPEG/PNG file up to 5 MB per upload. Integrated crop, rotate and multipage camera capture are absent. Physical-device camera behavior and hosted interrupted-upload recovery remain unverified. |
| Smart Capture | The private scanner can read labelled applicant ID data. The app presents suggestions for selective operator confirmation and R1 supports advisory comparisons bound to stored evidence SHA and form version. Site photo metadata uses a separate source-bound proposal. The implementation uses labelled applicant-ID extraction and confirmation warnings. Generic classification, arbitrary field mapping and numeric confidence scores are absent. Live extraction remains unverified. No simulated production provider has been added. |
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
| PostgreSQL 17 | All four disposable fixture suites passed again on native PostgreSQL 17.12 using three private socket-only databases. Checks cover upload and review concurrency, project permissions, revocation, migration replay and findings RLS. The Docker alternative hit its storage limit before creating a container. |
| Build | Static export and Worker dry-run. Dedicated R1 preflight checks compiled Auth issuer isolation, private resource names, feature flags and bindings. |
| Browser | Chromium desktop/mobile and WebKit desktop/iPhone 13 emulation passed local capture, navigation, validation, ID review, mock service failures, hard refresh and preview PDF checks. The same fixture suite intercepts Auth and application service requests. Physical devices and live Auth remain open. |
| Scanner | The fresh local runtime suite passed all five tests, including Tesseract and Poppler PDF/image extraction, bounded inputs, endpoint/auth contract and scanner-unavailable rejection. The built image passed the ClamAV clean and standard harmless antivirus test-file checks, authenticated readiness, SHA matching, PDF rasterisation and OCR. Local native workerd admitted requests through the rate limiter but could not start its scanner on this host’s Docker network. The equivalent GitHub scanner workflow passed. |
| Dependency and secret security | Runtime-only npm audit found zero advisories after the supported SDK upgrade. A compatible Wrangler upgrade also cleared the four historical tooling advisories. The full npm audit on the patched lockfile returned zero findings. Gitleaks 8.30.1 scanned the candidate range. |
| Live acceptance | Root, `/healthz`, `/storage-healthz` and `/storage-probe` all returned HTTP 404. Cloudflare control-plane access and verified synthetic sign-in accounts were unavailable. Cloudflare error 1042 from the public health route is consistent with no Worker serving that workers.dev hostname. The control plane is needed to distinguish a missing deployment from an inactive workers.dev route. The local acceptance dry-run listed all three rate limit bindings. Their hosted presence remains unverified. |
| Rollback and recovery | Repository procedures identify isolated resource boundaries and additive migrations. Neon/R2 backup verification, paired restoration, key recovery and a deployed Worker rollback remain untested. |

- Source-equivalent remediation commits are local `d3c729a9bdb61f2aef82ba3c97a7fd3f434b5926` and GitHub `1b1f628ffc7b188d4e7104abb2583a7fb442c8f7`. The draft release branch targets the R1 branch so its change set can be reviewed without altering PR #14. [Draft PR #15](https://github.com/langaludidi/-Emalahleni/pull/15)
- GitHub verified the earlier rate-limit remediation with [aggregate checks](https://github.com/langaludidi/-Emalahleni/actions/runs/47571351321), [private scanner integration](https://github.com/langaludidi/-Emalahleni/actions/runs/47571384954) and [isolated configuration dry-run](https://github.com/langaludidi/-Emalahleni/actions/runs/47571351300). The patched candidate passed [aggregate CI](https://github.com/langaludidi/-Emalahleni/actions/runs/47619278315), [native scanner integration](https://github.com/langaludidi/-Emalahleni/actions/runs/47619282390) and [isolated dry-run](https://github.com/langaludidi/-Emalahleni/actions/runs/47619278267).
- Documented acceptance target [vectra-assure-r1-acceptance.ludidil.workers.dev](https://vectra-assure-r1-acceptance.ludidil.workers.dev/). It is currently unavailable. No live release was deployed. The branch is preserved as a draft candidate. No production changes or production migrations were made.
- Live demonstration accounts must be provisioned and verified by the acceptance Auth operator, then handed over through the organisation’s password vault or approved one-time sharing. See the [demo runbook](VECTRA_ASSURE_DEMONSTRATION_RUNBOOK.md).

## Acceptance matrix and engineering estimate

**8 of 16 acceptance gates passed (50%).** The gate for the reported critical application dependency was closed by the supported SDK update and the clean runtime audit. Hosted acceptance gates remain open.

The evidence commit for every row is [`bdc4e8ddc4986c50228edfa00d7d517b299f59bf`](https://github.com/langaludidi/-Emalahleni/commit/bdc4e8ddc4986c50228edfa00d7d517b299f59bf). The final handover changes documentation only. No hosted deployment identifier exists in the evidence. Previous status refers to the checked-in 6 December matrix, which already superseded the earlier 7/16 snapshot. This pass reverified the evidence without upgrading a hosted gate.

| # | Existing acceptance gate | Previous | Current | Method and environment | Evidence and required intervention |
| --- | --- | --- | --- | --- | --- |
| 1 | Baseline and candidate | PASS | PASS | GitHub PR head and local Git tree comparison | Draft PR #15, matching validated application tree. Preserve this tree for deployment. |
| 2 | Install, build, unit and type checks | PASS | PASS | Clean install, typecheck, unit tests and build in GitHub CI | [Aggregate CI](https://github.com/langaludidi/-Emalahleni/actions/runs/47619278315), 59 unit tests. |
| 3 | PostgreSQL permissions and concurrency | PASS | PASS | Fresh PostgreSQL 17.12 private socket-only fixtures and exact-commit CI | [PostgreSQL and RLS jobs](https://github.com/langaludidi/-Emalahleni/actions/runs/47619278315). Hosted identity-to-role checks remain in gate 12. |
| 4 | Browser fixture rehearsals | PASS | PASS | Local Chromium desktop/mobile and WebKit desktop/iPhone 13 emulation | Capture, validation, mock uploads/reviews, hard refresh and draft PDF passed. Physical iPhone and hosted services remain open. |
| 5 | Local scanner runtime and OCR | PASS | PASS | Private scanner CI and isolated ClamAV, PDF and OCR tests | [Scanner CI](https://github.com/langaludidi/-Emalahleni/actions/runs/47619282390). Hosted camera, scanner and storage remain in gates 10–11. |
| 6 | Protected endpoint session denials | PASS | PASS | Real token verifier against the local Worker with anonymous and expired sessions | Application suite rejects case, review, export and document operations. Repeat with hosted endpoints under gate 12. |
| 7 | Offline presentation | PASS | PASS | Open the local presenter in Chromium with external browser requests denied, verify chapter navigation and bundled assets, and test archive checksums | Presenter index, fixture forms, labelled recordings and verified local links. Use the runbook for the 15-minute walkthrough. |
| 8 | Reachable hosted acceptance with version ID | FAIL | FAIL | Public HTTPS probes against four dedicated Worker routes | HTTP 404 with Cloudflare 1042 on all four plus the protected projects API probe. [Dry-run](https://github.com/langaludidi/-Emalahleni/actions/runs/47619278267) proves local configuration. Verify hosted routing, deployment version and bindings in the control plane. |
| 9 | Verified synthetic accounts and populated project | BLOCKED | BLOCKED | Scoped Neon aggregate queries and Auth configuration check | Three Auth identities, zero verified, no Mhlabeni project, zero application/evidence rows. Obtain controlled inbox aliases, verify identities, assign roles and seed fixtures. |
| 10 | Authenticated storage and malware scanning | BLOCKED | BLOCKED | Hosted storage probes; signed-in round trip pending | Storage routes return 404. Prove private R2 upload, recovery, scan, SHA validation and unauthorised download denial. |
| 11 | Live camera and Smart Capture | BLOCKED | BLOCKED | Local OCR and browser fixtures only; hosted physical-device workflow pending | Run iPhone checklist, evidence-linked extraction and confirmation after restoring hosted access. |
| 12 | Hosted workflow and permission acceptance | BLOCKED | BLOCKED | Attempted hosted entry point; authenticated sessions unavailable | Require sign-in/out, expiry/recovery, RLS, revocation, role denials and persistence. Final application return/sign-off also needs an approved workflow. |
| 13 | Audit access and operator history | FAIL | FAIL | Source review of audit events and evidence download | Attributed events and SHA/form-version verification exist. Download access logging and an operator timeline are missing. Validate audit protection after implementation. |
| 14 | Live dashboard reconciliation and project exports | BLOCKED | BLOCKED | Local dashboard/preview PDF tests; hosted comparison pending | Compare hosted figures with synthetic PostgreSQL records and test genuine exports. Project assurance/exception and CSV outputs remain delivery gaps. |
| 15 | Critical application dependency advisory | PASS | PASS | Lockfile review and production npm audit of the unchanged application tree | Better Auth 1.7.29 and zero runtime audit findings. The full audit also passed after the tooling upgrade. Managed server posture remains open. |
| 16 | Recovery, live rehearsal and release freeze | BLOCKED | BLOCKED | Frozen application tree and offline rehearsal; hosted release exercise pending | Prove isolated restore/rollback, repeat from a clean hosted session and record the deployed version. |

### Consolidated owner handover

1. In Cloudflare account `f887a522ca852a80491c2485853d4363`, inspect the dedicated Worker `vectra-assure-r1-acceptance` and account subdomain `ludidil.workers.dev`. Confirm the Worker exists, the workers.dev route is enabled and the deployment history shows an active version. Inspect the Worker logs and bindings after it responds. A 1042 response cannot distinguish an absent Worker from a disabled route without control-plane access. If absent, have the account owner create the dedicated Worker before granting scoped Worker Editor. Grant Workers Containers Write for the initial `vectra-assure-r1-scanner` rollout. No custom-domain or zone-route write scope is required. [Cloudflare Worker permissions](https://developers.cloudflare.com/workers/authorization/workers/) · [Cloudflare Containers deployment](https://developers.cloudflare.com/containers/guides/deploy/)
2. Store the scoped token as `CLOUDFLARE_API_TOKEN` in the approved deployment host’s secret store. Verify the token and account mapping without printing its value. Confirm the active version against the evidence commit. Check the private bucket `vectra-assure-r1-evidence-test`, scanner binding, all three isolated rate limits, and the HTTPS origin and JWKS. Keep protected capabilities disabled until the guarded deployment prerequisites are met. Use the existing [guarded R1 deployment procedure](../emalahleni-app/R1_ACCEPTANCE.md).
3. Provide owner-controlled synthetic mailbox aliases via the approved vault. Complete normal OTP verification, assign existing project roles and validate access and revocation from a separate synthetic project. Ask Neon to confirm managed server advisory disposition and OAuth Proxy posture. Use the runbook’s single physical iPhone checklist after the hosted tests pass.

Estimate after access and vendor decisions are available:

- **1–2 engineering days** for isolated deployment, verified test accounts, synthetic seeding, real service smoke checks and rehearsal of the supported subset.
- **8–15 engineering days** for agreed application lifecycle, audit views and access logging, scoped reporting, browser/device coverage and pilot validation. Validate scope and rules before committing to this estimate.
- **3–6 additional engineering days** for recovery rehearsal, security retesting and operating controls. Vendor fixes, infrastructure provisioning, legal review and business sign-off have separate lead times.

See the [blocker register](VECTRA_ASSURE_BLOCKER_REGISTER.md) for engineering hours by work package and the [security remediation record](VECTRA_ASSURE_SECURITY_REMEDIATION.md) for advisory closure evidence and residual exposure.

## POPIA and release ownership

The responsible party must identify the applicable lawful grounds and purposes, ensure notice and data minimisation, define retention and secure disposal, provide access/correction processes, and assign responsibility for safeguards and incidents. Where relevant, confirm the legal basis for children’s information and special personal information, including disability-related information. Verify hosting locations and cross-border transfer conditions, operator agreements and controls over subprocessors. Assign an Information Officer and establish the section 22 incident assessment and notification process. Record legal and organisational approvals before onboarding any real beneficiary data. [Protection of Personal Information Act 4 of 2013](https://www.gov.za/documents/protection-personal-information-act)

The operator must verify a clean acceptance tenant, configure the scoped deploy host and publish the existing fail-closed candidate before enabling protected features. Capture the Cloudflare deployment ID and commit, run the synthetic checks from the runbook, review the unresolved dependencies with security, then make a fresh GO/NO-GO decision. Keep a verified preceding release or the rehearsal pack available as the fallback.
