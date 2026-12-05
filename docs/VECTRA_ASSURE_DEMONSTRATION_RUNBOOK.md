# Vectra Assure demonstration runbook

Monday, 7 December 2026 · Recovery cutoff Sunday, 6 December, 21:00 SAST (19:00 UTC)

## Presentation mode

The interactive acceptance endpoint returns HTTP 404 with Cloudflare error 1042. Keep the live demonstration at NO-GO until the hosted checklist passes. Until the live checklist below passes, use the offline presentation sequence. Present browser screenshots as synthetic or mocked test evidence, and label the sample verification summary as a draft generated from an offline synthetic snapshot. Vectra Assure does not grant final submission approval under the current provisional rules.

### Five-minute executive sequence

| Time | Show |
| --- | --- |
| 0:00–0:45 | Vectra Assure sign-in and the Mhlabeni fictional project. Explain the project boundary and separate officer, assessor and reviewer roles. |
| 0:45–1:45 | Show the application draft and its dashboard status. Explain that a saved draft can be incomplete. |
| 1:45–2:45 | Show a marked synthetic evidence document, the scanner outcome and the ID proposal review. Explain that extracted fields require confirmation and that a clean malware scan does not verify document content. |
| 2:45–4:00 | Show the missing-evidence exception and the separate document and departmental review steps. Explain that a form edit makes earlier decisions stale. |
| 4:00–5:00 | Show the draft verification summary and dashboard. Describe final business approval, project-level reporting and live deployment as open gates. |

### Fifteen-minute functional sequence

| Time | Presenter action | What to say |
| --- | --- | --- |
| 0:00–2:00 | Open the Mhlabeni fictional project and dashboard. | Municipal teams need to track incomplete or conflicting applications, link decisions to evidence and see the status across a project. Vectra Assure connects registration, evidence capture, assessment and reporting. |
| 2:00–5:00 | Use the officer role to start a fresh case. Save the incomplete draft, refresh and reopen it. | A draft preserves entered information and exposes outstanding work. Reference uniqueness prevents an exact duplicate reference. It does not establish whether two applicants are the same person. |
| 5:00–8:00 | Choose **Save and open evidence**. Upload the marked specimen. On clean evidence use **Read ID details** and review the surname discrepancy and invalid specimen ID. | Malware screening, suggestions and human verification are separate steps. The reviewer can correct or confirm selected fields. An invalid ID stays outstanding. |
| 8:00–11:00 | Open readiness issues. Have the assessor record a document decision and the DoHS reviewer record a section exception. Show that a form edit makes the earlier review stale. | Authorised roles record separate outcomes and reasons against the reviewed form version. Final application-level return, approval and sign-off remain open delivery items. |
| 11:00–13:00 | Reopen the case and current decisions. Reconcile the dashboard with the case and export a draft verification PDF. | The draft report carries the rule version and open actions. Use the offline project assurance and exception handouts to discuss future management reports. A user-facing audit timeline and document-access log are still delivery gaps. |
| 13:00–15:00 | Summarise the controlled pilot proposal and invite questions. | Start with an isolated synthetic project and a small group of officers, assessors and municipal reviewers. Advance only when Auth security, live acceptance, audit access and recovery gates pass. Real beneficiary processing requires separate approvals. |

Open the offline pack’s `START_HERE.html` if the hosted service is unavailable. In offline mode, read the same sequence using the screenshots, specimen and reports. The browser recordings use mocked Auth and application service responses. Show application decisions or dashboard counts only as fixture examples.

## Synthetic project and rehearsal cases

Use **Mhlabeni Beneficiary Verification and Assurance Programme — Demonstration Project** with project code `SYN-MHLABENI` or equivalent in the isolated acceptance tenant. The [fixture catalog](VECTRA_ASSURE_MHLABENI_FIXTURES.json) provides deterministic forms checked against the application schema. Live setup is pending. Use ordinary supported application operations for writes. Avoid seeding statuses that users cannot reach in the application.

| Reference | Scenario |
| --- | --- |
| `SYN-MHL-001` | Incomplete draft with no supporting document. |
| `SYN-MHL-002` | Attempt to save the same reference twice and confirm rejection. |
| `SYN-MHL-003` | Clean synthetic document awaiting assessor review. |
| `SYN-MHL-004` | Source surname differs from saved surname. Review the advisory finding. |
| `SYN-MHL-005` | Evidence verified against the saved version, then form edited. Show that review becomes stale. |
| `SYN-MHL-006` | Document rejection or departmental exception with a recorded reason. |
| `SYN-MHL-LIVE-<RUN>` | Fresh case for the live run. Use a unique uppercase run suffix. |

The specimen uses a deliberately invalid identity number. Expect it to remain outstanding when format or checksum validation rejects it. Keep manually entered fields and OCR proposals distinguishable. Use locally controllable test email aliases and avoid names or identity numbers taken from real people.

## Live acceptance checklist

- Confirm the exact candidate SHA, Worker version/deployment ID, project and test Auth issuer. Use only the intended acceptance Worker and private test bucket. Confirm synthetic-only controls with the operator.
- Verify root and health routes, correct app branding and hard refresh, R2 object probe, and signed-in document-service check. Check console errors and session expiry in fresh browser contexts. Validate Chromium desktop/mobile viewports and WebKit or an actual supported device if available.
- Verify capture, encrypted save/reopen, evidence upload, scanner outcome, extraction proposal review, assessor and DoHS writes, current-version readiness, dashboard reconciliation and PDF export. Repeat once with new references.
- Check unauthenticated reads/writes, outsider project access, review/write role boundaries, revocation, quarantined bytes, modified evidence hash rejection and a stale review. Capture response status and fixed error code without tokens or document data.
- Compare committed audit events with the changes made. Verify the dashboard totals against the synthetic records. Capture signed-off results and record any skipped test explicitly.

## Credentials, reset and rollback

Hand over named synthetic accounts through the organisation’s password vault or approved one-time credential sharing. Keep verification codes and passwords out of this runbook, GitHub and presentation media. Use separate officer, assessor, DoHS reviewer and outsider browser contexts.

For repeat rehearsal, keep baseline records and create a new case with a fresh suffix. Sign out and open a new browser profile or context between roles. Restore the baseline by switching to an approved, newly provisioned synthetic test target. Any deletion or teardown of an existing environment requires specific authorization and confirmation of the target. Never reset a production or shared staging database from this runbook.

For service failure, retain the deployment ID and fixed error codes. Freeze writes, use the offline materials, and use Cloudflare’s version rollback on the dedicated Worker only after checking container, binding and secret compatibility. The additive review/project migrations should remain in place across code rollback. Rehearse restoration on a separate synthetic database and bucket and verify the recovered document SHA, encrypted form, role isolation and audit trail before relying on backups. See [operational checks](../emalahleni-app/WORKFLOWS.md) and [isolated acceptance deployment](../emalahleni-app/R1_ACCEPTANCE.md).

## Offline rehearsal pack

| Material | Use |
| --- | --- |
| Dashboard and evidence screenshots | Show the seeded browser-test scenarios, upload acknowledgement, pending reviewer state and human confirmation. |
| Chromium desktop and mobile-viewport recordings | Backup footage of the browser fixture runs with simulated Auth and service calls. Introduce the footage as a synthetic rehearsal before playing it. |
| Synthetic beneficiary verification preview PDF | Preview exported by the application from an unsaved synthetic form. |
| Fictional identity specimen PDF | Use to explain document handling. Its identity number is deliberately invalid. |
| Sample project assurance and exception PDFs | Offline handouts based on the runbook scenarios. |

## One physical iPhone Safari rehearsal

Run once after the hosted checklist passes. Use a supported iPhone in a new Safari private tab.

1. Open the acceptance Worker and sign in as the synthetic officer. Confirm the dashboard, then create and reopen a fresh synthetic draft after a hard refresh.
2. Upload the supplied fictional specimen from Files and exercise camera capture only if the application offers it. Confirm reviewer handoff, evidence preview and PDF download into Files.
3. Sign out, refresh and confirm protected data is inaccessible. Report the iOS version, which steps passed, and any visible error code. Keep passwords, OTPs and beneficiary data out of screenshots and messages.

## Final-day checkpoints

| SAST | Control point | Recorded evidence or disposition |
| --- | --- | --- |
| 03:00 | Cloudflare and Neon access | No scoped Cloudflare identity in this runtime. Isolated Neon Auth had zero verified synthetic identities. |
| 07:00 | Endpoint decision | Four public routes returned 404/1042 on the last probe. Escalate Worker and route ownership. |
| 10:00 | Auth and critical dependency | Patched application SDK and zero production audit findings. Hosted sign-in and managed Auth version unverified. |
| 13:00 | Assurance lifecycle | Local fixture evidence available. Live lifecycle blocked. Final application approval remains out of the demonstrated scope. |
| 16:00 | Scanner, reporting and security | Scanner CI and Chromium/WebKit fixtures passed. Physical camera, hosted R2 and live reconciliation remain open. |
| 19:00 | Rehearsal | Use the offline presenter and local files. Play the labelled recording and open the preview PDF before presenting. |
| 21:00 | Acceptance and freeze | Retain the validated application tree on draft PR #15. Use the offline GO decision if the hosted gates are still open. |

This is the checkpoint evidence snapshot. The listed times are deadlines, rather than assertions that a check ran at that time.
