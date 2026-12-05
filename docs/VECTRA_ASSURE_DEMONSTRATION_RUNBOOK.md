# Vectra Assure demonstration runbook

Monday, 7 December 2026 · Readiness cutoff Sunday, 6 December, 21:00 SAST (19:00 UTC)

## Presentation mode

The interactive acceptance endpoint is returning HTTP 404. Until the live checklist below passes, use the offline presentation sequence. Present browser screenshots as synthetic or mocked test evidence, and label the sample verification summary as a draft generated from an offline synthetic snapshot. Vectra Assure does not grant final submission approval under the current provisional rules.

### Five-minute executive sequence

| Time | Show |
| --- | --- |
| 0:00–0:45 | Vectra Assure sign-in and the Mhlabeni fictional project. Explain the project boundary and separate officer, assessor and reviewer roles. |
| 0:45–1:45 | Show the application draft and its dashboard status. Explain that a saved draft can be incomplete. |
| 1:45–2:45 | Show a marked synthetic evidence document, the scanner outcome and the ID proposal review. Explain that extracted fields require confirmation and that a clean malware scan does not verify document content. |
| 2:45–4:00 | Show the missing-evidence exception and the separate document and departmental review steps. Explain that a form edit makes earlier decisions stale. |
| 4:00–5:00 | Show the draft verification summary and dashboard. Describe final business approval, project-level reporting and live deployment as open gates. |

### Fifteen-minute functional sequence

1. **0–3 minutes.** In a clean browser session, sign in as the project officer. Confirm the project card and dashboard, then create a new synthetic reference. Enter fictional names and save a deliberately incomplete draft. Reload and reopen it.
2. **3–6 minutes.** Choose **Save and open evidence**. Add the marked specimen under the applicable document purpose. Show the recorded malware result. If scanning is unavailable, show the recorded failure or quarantine state and stop the live upload narrative.
3. **6–9 minutes.** On clean applicant evidence choose **Read applicant ID**. Compare the source against the proposed values and correct or confirm individual fields before saving. Point out blank or rejected proposals and show the saved-form consistency result where available. A filename, scan verdict or OCR result cannot replace human review. Use screenshots from the browser tests only with a visible explanation that their service responses are mocked.
4. **9–12 minutes.** Open the readiness issues. Add the missing synthetic evidence and rerun readiness. As assessor, verify or reject a clean document and record the reason. As DoHS reviewer, record a supported section decision. Explain the application-level return, final approval and sign-off gap if those controls are unavailable. Do not imply that a section or document decision changes the application’s final outcome.
5. **12–15 minutes.** Reload the recorded reviews, show the version that they apply to, and reconcile the dashboard with the saved case. Export a draft verification summary or eligible draft evidence pack. Use the offline specimen and report if the live service fails. Describe stored audit events and the gap in the user-facing audit timeline. Use the exception and project assurance handouts as labelled examples.

## Synthetic project and rehearsal cases

Use **Mhlabeni Beneficiary Verification and Assurance Programme — Demonstration Project** with project code `SYN-MHLABENI` or equivalent in the isolated acceptance tenant. This is a rehearsal inventory, pending live setup. Use ordinary supported application operations for writes. Avoid seeding statuses that users cannot reach in the application.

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
