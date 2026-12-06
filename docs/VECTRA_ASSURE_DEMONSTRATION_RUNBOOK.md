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

Use the offline pack as the primary presentation until hosted acceptance passes. Extract the ZIP, open `START_HERE.html` from the extracted folder, and rehearse with internet disconnected. Use the same sequence with the supplied screenshots, specimen and reports. Browser recordings use mocked Auth and application services. Present dashboard counts and reviewer decisions as fictional fixture examples.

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

## Scanner, Smart Capture and reporting boundaries

| Capability | What the presenter can show | What remains open |
| --- | --- | --- |
| Scanner and evidence | The application accepts a single PDF, JPEG or PNG up to 5 MB per upload. The backend validates the file, links it to the case and quarantines it pending a clean malware verdict. The clean evidence register offers an authenticated download. | The current upload control is a native file picker. Camera options depend on the device. In-app framing, crop, rotation, multipage capture and scanner-to-PDF creation are outside the current workflow. Open downloaded evidence in the device viewer. Hosted storage and physical-device checks are pending. |
| Upload recovery | If upload completion is uncertain, refresh the evidence register first. Retry a scan only for an existing eligible pending record. The interface guides the operator to check the register before submitting again. | Byte-level resumption and interrupted-upload recovery on a hosted physical device have not been verified. |
| Smart Capture | A private Tesseract scanner reads labelled applicant ID evidence. The server can rasterise a source PDF of up to two pages. It maps applicant name and ID fields and returns validation warnings. The operator corrects or selects fields and confirms before applying. The source evidence ID, SHA and observed time link the proposal to its file. A successful read records an attributed event without putting extracted identity values in audit metadata. | The operator chooses document purpose. Generic classification and scored confidence are outside the current extraction workflow. The presentation recording uses a deterministic mock proposal. |
| Reports and audit | Show the application-generated synthetic preview PDF. The app supports a draft verification summary and case evidence pack. The evidence register and stored case version explain which document or departmental decision applies. | Sample project assurance and exception PDFs are illustrative. Project-wide PDF/CSV exports and an operator audit timeline are delivery gaps. Verify live totals and database audit rows before showing any hosted results. |

## Owner-assisted physical iPhone Safari scanner check

Run after the Worker, private scanner and synthetic sign-in are available. Use a supported iPhone with Safari. Save the marked synthetic PDF in Files and save a JPEG of the same printed specimen if you plan to test a camera image.

1. Open a new Safari private tab. Sign in as the synthetic officer, create a unique `SYN-MHL-LIVE-<RUN>` draft and reopen it after a hard refresh. Open the evidence workspace and run **Check document service**.
2. In **Upload evidence**, choose applicant ID as document purpose, select the PDF from Files, and tap **Upload and scan**. Confirm that the evidence register changes to a clean result and still requires assessor review. Download it into Files and open it in the device viewer.
3. Use a separate draft for the camera-image check. If Safari offers a camera option in the file picker, photograph the printed specimen and submit only a supported format. Otherwise use the prepared JPEG and record that direct picker camera capture was unavailable. Do not claim an in-app camera, crop, rotation or multipage capture capability.
4. Use **Read ID details** on a clean specimen. Review warnings and source-linked suggestions. Confirm only the intended fields, save, and verify the case and evidence after refresh. Leave the deliberately invalid identity number outstanding.
5. On a separate synthetic draft, interrupt the connection during a second upload and reconnect. Refresh the register before repeating a submission. Record whether a pending entry exists, whether **Retry scan** is offered and how recovery ends. Confirm the uncertain upload is not presented as a completed clean scan.
6. Sign out and refresh. Confirm that a bookmarked protected case and evidence URL do not reveal content in a new private tab. Record iPhone model, iOS version, pass/fail/blocked per step, and any fixed error code. Omit OTPs, passwords, signed URLs and all personal data.

## Final-day checkpoints

| SAST | Control point | Recorded evidence or disposition |
| --- | --- | --- |
| 09:00 | Cloudflare and Neon access | Confirm the scoped owner handover and verified synthetic identity status. |
| 10:00 | Hosted recovery decision | Resolve Worker ownership and route registration before enabling case service. Keep the hosted gate failed while the acceptance URL returns 404/1042. |
| 11:00 | Critical advisory | Confirm the application dependency fix and record the managed Auth and development-tool residual findings. |
| 12:00 | Authenticated workflow | Run a clean-session synthetic lifecycle, or record the live blocker. Scope reviewer decisions to supported evidence and departmental outcomes. |
| 14:00 | Scanner and Smart Capture | Confirm scanner CI, run the physical-device checklist if possible, and identify which media is mocked. |
| 15:00 | Reporting and evidence | Reconcile hosted totals only when synthetic records are available. Label the fixture preview and illustrative report handouts. |
| 16:00 | Security and browser checks | Review security evidence, Chromium/WebKit fixture results and the outstanding physical-device/hosted checks. |
| 17:00 | Presentation decision | Retain separate live, offline, pilot, production and real-data decisions. |
| 19:00 | Final rehearsal | Open the extracted offline presenter, play the labelled recording, open the preview and sample PDFs, and rehearse transitions. |
| 21:00 | Release freeze | Record the validated commit. Retain the offline package and final decisions if hosted gates remain open. |

The times are checkpoint deadlines. Record completion separately as evidence becomes available.
