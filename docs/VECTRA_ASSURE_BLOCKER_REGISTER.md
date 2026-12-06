# Vectra Assure blocker register

6 December 2026 SAST · Presentation on 7 December · Freeze cutoff 21:00 SAST

**8/16 PASS, 2 FAIL, 6 BLOCKED.** Live presentation, controlled pilot, production and real beneficiary processing are NO-GO. The offline presentation is GO. The last application evidence commit is `bdc4e8ddc4986c50228edfa00d7d517b299f59bf`. The draft PR preserves the existing runtime packages and incorporates the verified development-tool patch. [Draft PR #15](https://github.com/langaludidi/-Emalahleni/pull/15)

| Gate | Blocker and evidence | Owner / next action |
| --- | --- | --- |
| 8 | Public root, health, storage-health, storage probe and protected API all returned HTTP 404 with Cloudflare 1042. No deployed version can be verified. The local guarded dry-run uses the dedicated workers.dev target, private R2 binding, scanner binding and all three rate-limit namespaces. | Cloudflare owner to verify the exact Worker and active route, then provide scoped deployment access. |
| 9 | Neon acceptance branch reports three Auth identities, zero verified emails, zero Mhlabeni projects and zero applications or evidence rows. Email/password signup requires OTP. | Acceptance operator to supply controlled synthetic inbox aliases through the vault, then complete normal verification and assign application project roles. |
| 10 | Hosted private R2 and malware scanner round trip blocked by the unreachable Worker and unavailable authenticated session. | Acceptance operator to validate the isolated bucket and scanner, interruption recovery, SHA validation and rejected direct downloads once access is available. |
| 11 | Local scanner/OCR passes. Hosted Smart Capture, actual camera behavior and physical Safari remain unverified. | Rehearse source-linked ID suggestions, confirmation and persistence. Run the physical-device checklist with the owner. |
| 12 | Hosted lifecycle and permission acceptance blocked. Final application-level return and approve/reject require an approved workflow. | Rehearse the existing supported roles and statuses, then obtain product approval for the remaining workflow before a pilot. |
| 13 | Direct evidence downloads have no access event and the operator audit timeline is absent. Existing events are attributed and evidence hashes and review versions are checked. | Implement and accept audit access and mutation controls under the agreed scope. |
| 14 | Local dashboard and per-case PDF exist. Live reconciliation is blocked. In-app project assurance, exception, completeness and CSV outputs are not verified. | Reconcile synthetic hosted aggregates with the database and accept only existing supported exports. |
| 16 | Candidate is frozen for the offline presentation. Hosted clean-session rehearsal, deployment rollback and paired database/evidence restore are unverified. | Capture the actual Worker version and commit, rehearse and verify the recovery plan in isolation. |

## Minimum owner intervention

1. Open the [Worker settings](https://dash.cloudflare.com/f887a522ca852a80491c2485853d4363/workers/services/view/vectra-assure-r1-acceptance/production/settings) in Cloudflare account `f887a522ca852a80491c2485853d4363`. Confirm the dedicated Worker `vectra-assure-r1-acceptance` exists and has an active deployment and an enabled route under `ludidil.workers.dev`. The Cloudflare platform response places the observed failure before the application route can be tested. An absent Worker and an inactive route remain separate control-plane possibilities. The console's `production` path identifies the default environment of this dedicated acceptance Worker. [Cloudflare error reference](https://developers.cloudflare.com/workers/observability/errors/)
2. If absent, have the account owner create the dedicated Worker. Grant Worker Editor scoped to that Worker and Workers Containers Write for initial `vectra-assure-r1-scanner` provisioning. The existing workers.dev route requires no custom-domain or zone-route grant. Store the token in the approved execution vault and inject it as `CLOUDFLARE_API_TOKEN`. Verify target account, scope and token validity without echoing token values. First publish only via the [guarded R1 procedure](../emalahleni-app/R1_ACCEPTANCE.md) with the case and document capabilities disabled. Verify the returned version, bindings and health. Keep database, form and scanner secrets server-side and follow the isolated procedure before enabling protected services. [Cloudflare permissions](https://developers.cloudflare.com/workers/authorization/workers/)
3. Supply controlled synthetic inbox aliases through the existing approved vault for Neon project `summer-cell-31554288`, branch `br-curly-snow-zal4ef7o`. Mailbox handover needs no project-wide Neon grant. After HTTPS acceptance is reachable, use the normal signup and OTP flow. Assign the existing roles to the verified synthetic subjects with the designated branch operator, then check separate-project denial, revocation and session recovery. Keep passwords and OTP codes out of chat, PRs and evidence recordings.
4. Obtain Neon confirmation of the managed Auth server’s advisory disposition and OAuth Proxy posture. The application package finding is fixed. The hosted managed service is verified separately. [Security remediation record](VECTRA_ASSURE_SECURITY_REMEDIATION.md)

## Remaining engineering effort

| Work package | Estimate after access and rules are available |
| --- | --- |
| Dedicated deployment, synthetic accounts, hosted smoke tests and repeat rehearsal of the supported subset | 8–16 engineering hours |
| Agreed application workflow, audit timeline/access logging, scoped reporting and pilot acceptance | 64–120 engineering hours |
| Restore/rollback rehearsal, device checks, security retesting and operational controls | 24–48 engineering hours |

Estimates exclude external approval, provisioning and vendor lead times. Re-estimate after hosted smoke tests. [Acceptance matrix](VECTRA_ASSURE_PRESENTATION_READINESS_2026-12-07.md)
